import test from "node:test";
import assert from "node:assert/strict";
import {
  isReady,
  isStable,
  looksLoading,
  READINESS_DEFAULTS,
} from "./lib/page-readiness.mjs";

function probe(overrides = {}) {
  return {
    indicator: false,
    text: "Uyghur location map and exploration platform. Search places, save favourites.",
    textLength: 420,
    elementCount: 310,
    ...overrides,
  };
}

test("a rendered page with no indicator is not loading", () => {
  assert.equal(looksLoading(probe()), false);
});

test("a visible spinner or progressbar means loading", () => {
  assert.equal(looksLoading(probe({ indicator: true })), true);
});

test("the word loading means loading", () => {
  assert.equal(
    looksLoading(probe({ text: "Loading your workspace...", textLength: 24 })),
    true,
  );
});

test("a Uyghur loading label means loading", () => {
  assert.equal(
    looksLoading(probe({ text: "يۈكلىنىۋاتىدۇ", textLength: 13 })),
    true,
  );
});

test("a bare percentage on an otherwise empty page is a progress splash", () => {
  assert.equal(looksLoading(probe({ text: "83%", textLength: 3 })), true);
  assert.equal(looksLoading(probe({ text: "99 %", textLength: 4 })), true);
});

test("a percentage inside real copy is not a progress splash", () => {
  const marketing = probe({
    text: "Save 50% on every order this week. Browse the full catalogue below.",
    textLength: 640,
  });
  assert.equal(looksLoading(marketing), false);
});

test("a missing probe counts as loading rather than ready", () => {
  assert.equal(looksLoading(undefined), true);
});

test("two identical samples are stable", () => {
  assert.equal(isStable(probe(), probe()), true);
});

test("a growing DOM is not stable", () => {
  assert.equal(isStable(probe({ elementCount: 400 }), probe()), false);
});

test("growing text is not stable", () => {
  assert.equal(isStable(probe({ textLength: 900 }), probe()), false);
});

test("the first sample is never stable, so capture never happens blind", () => {
  assert.equal(isStable(probe(), null), false);
});

test("ready requires both quiet and stable", () => {
  assert.equal(isReady(probe(), probe()), true);
  assert.equal(isReady(probe({ indicator: true }), probe()), false);
  assert.equal(isReady(probe({ elementCount: 500 }), probe()), false);
});

test("a spinner over finished content still blocks the capture", () => {
  const withOverlay = probe({ indicator: true });
  assert.equal(isReady(withOverlay, withOverlay), false);
});

test("the extra budget is bounded and short enough to keep a full run fast", () => {
  assert.ok(READINESS_DEFAULTS.timeout > 0);
  assert.ok(READINESS_DEFAULTS.timeout <= 10_000);
  assert.ok(READINESS_DEFAULTS.interval > 0);
  assert.ok(READINESS_DEFAULTS.interval < READINESS_DEFAULTS.timeout);
});
