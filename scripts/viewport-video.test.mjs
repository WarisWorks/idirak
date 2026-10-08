import test from "node:test";
import assert from "node:assert/strict";
import { loadTypeScript } from "./lib/load-typescript.mjs";

const { bindLazyPoster, bindViewportVideo } = await loadTypeScript(new URL("../lib/viewport-video.ts", import.meta.url));

function withVideoEnvironment(autoplayAllowed, run) {
  const originals = new Map(["window", "document", "IntersectionObserver"].map((key) => [
    key, Object.getOwnPropertyDescriptor(globalThis, key),
  ]));
  const document = new EventTarget();
  document.hidden = false;
  const media = new EventTarget();
  media.matches = autoplayAllowed;
  let intersect;
  let disconnected = false;
  class Observer {
    constructor(callback) { intersect = callback; }
    observe() {}
    disconnect() { disconnected = true; }
  }
  const window = { matchMedia: () => media, IntersectionObserver: Observer };
  for (const [key, value] of Object.entries({ window, document, IntersectionObserver: Observer })) {
    Object.defineProperty(globalThis, key, { configurable: true, value });
  }
  const video = {
    src: undefined,
    paused: true,
    plays: 0,
    releases: 0,
    hasAttribute: () => video.src !== undefined,
    removeAttribute: () => { video.src = undefined; },
    play: () => { video.plays++; video.paused = false; return Promise.resolve(); },
    pause: () => { video.paused = true; },
    load: () => { video.releases++; },
  };
  try {
    run({
      video, document, media,
      visible: (ratio) => intersect([{ isIntersecting: ratio > 0, intersectionRatio: ratio }]),
      batch: (...ratios) => intersect(ratios.map((ratio) => ({ isIntersecting: ratio > 0, intersectionRatio: ratio }))),
      disconnected: () => disconnected,
    });
  } finally {
    for (const [key, original] of originals) {
      if (original) Object.defineProperty(globalThis, key, original);
      else delete globalThis[key];
    }
  }
}

test("mobile/reduced-motion previews wait for user playback and release buffers after scrolling away", () => {
  withVideoEnvironment(false, ({ video, visible }) => {
    const cleanup = bindViewportVideo(video, "/preview.mp4");
    assert.equal(video.src, undefined, "offscreen previews do not download on mount");
    visible(1);
    assert.equal(video.src, "/preview.mp4");
    assert.equal(video.plays, 0, "no automatic play on mobile");
    video.play();
    visible(0.8);
    assert.equal(video.paused, false, "scrolling within the viewport does not interrupt manual play");
    visible(0);
    assert.equal(video.paused, true);
    assert.equal(video.src, undefined);
    assert.equal(video.releases, 1, "pause also clears the decoder and buffer");
    visible(1);
    assert.equal(video.paused, true, "returning does not autoplay on mobile");
    cleanup();
  });
});

test("desktop playback runs only in the foreground viewport and cleans up on unmount", () => {
  withVideoEnvironment(true, ({ video, visible, document, media, disconnected }) => {
    const cleanup = bindViewportVideo(video, "/preview.mp4");
    visible(1);
    assert.equal(video.paused, false);
    document.hidden = true;
    document.dispatchEvent(new Event("visibilitychange"));
    assert.equal(video.src, undefined);
    document.hidden = false;
    document.dispatchEvent(new Event("visibilitychange"));
    assert.equal(video.paused, false);
    media.matches = false;
    media.dispatchEvent(new Event("change"));
    assert.equal(video.paused, true, "switching to reduced motion stops autoplay");
    cleanup();
    assert.equal(disconnected(), true);
    assert.equal(video.src, undefined);
    document.dispatchEvent(new Event("visibilitychange"));
    assert.equal(video.src, undefined, "listeners cannot reload an unmounted video");
    visible(1);
    assert.equal(video.src, undefined, "queued observer callbacks cannot reload an unmounted video");
  });
});

test("fast-scroll batches use the final visibility, so skipped videos retain no source", () => {
  withVideoEnvironment(true, ({ video, visible, batch }) => {
    const cleanup = bindViewportVideo(video, "/preview.mp4");
    batch(0.8, 0);
    assert.equal(video.src, undefined);
    assert.equal(video.plays, 0);
    visible(1);
    batch(0.05, 0.8, 0);
    assert.equal(video.src, undefined);
    assert.equal(video.paused, true);
    cleanup();
  });
});

test("posters wait until the video nears the viewport, then stop observing", () => {
  const originals = new Map(["window", "IntersectionObserver"].map((key) => [
    key, Object.getOwnPropertyDescriptor(globalThis, key),
  ]));
  let intersect;
  let options;
  let disconnects = 0;
  class Observer {
    constructor(callback, init) { intersect = callback; options = init; }
    observe() {}
    disconnect() { disconnects++; }
  }
  Object.defineProperty(globalThis, "IntersectionObserver", { configurable: true, value: Observer });
  Object.defineProperty(globalThis, "window", { configurable: true, value: { IntersectionObserver: Observer } });
  try {
    const video = { poster: "" };
    const cleanup = bindLazyPoster(video, "/preview-poster.jpg");
    assert.equal(video.poster, "", "no poster request while the video is far away");
    assert.match(options.rootMargin, /^\d+px/, "starts loading ahead of the viewport");
    intersect([{ isIntersecting: false }]);
    assert.equal(video.poster, "");
    intersect([{ isIntersecting: true }]);
    assert.equal(video.poster, "/preview-poster.jpg");
    assert.equal(disconnects, 1, "one load is enough");
    cleanup();

    delete globalThis.window.IntersectionObserver;
    const fallback = { poster: "" };
    bindLazyPoster(fallback, "/preview-poster.jpg");
    assert.equal(fallback.poster, "/preview-poster.jpg", "older browsers get the poster at once");
  } finally {
    for (const [key, original] of originals) {
      if (original) Object.defineProperty(globalThis, key, original);
      else delete globalThis[key];
    }
  }
});
