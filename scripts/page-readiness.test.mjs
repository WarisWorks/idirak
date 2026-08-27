import test from "node:test";
import assert from "node:assert/strict";
import {
  collectReadinessProbe,
  isReady,
  isStable,
  looksLoading,
  READINESS_DEFAULTS,
  READINESS_PREDICATE,
  READINESS_STATE_KEY,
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

// The predicate is serialised into the page, so these unit tests are only
// meaningful if the browser runs this exact source. Guard against drift.

test("the predicate embeds the real probe, not a copy", () => {
  assert.ok(READINESS_PREDICATE.includes(collectReadinessProbe.toString()));
});

test("the predicate embeds the real looksLoading, not a copy", () => {
  assert.ok(READINESS_PREDICATE.includes(looksLoading.toString()));
});

test("the predicate embeds the real isStable, not a copy", () => {
  assert.ok(READINESS_PREDICATE.includes(isStable.toString()));
});

test("the predicate carries its previous sample on the page, not in Node", () => {
  assert.ok(READINESS_PREDICATE.includes(JSON.stringify(READINESS_STATE_KEY)));
});

test("the predicate evaluates to a boolean, never to a function object", () => {
  // Playwright evaluates a string predicate as an expression. A bare
  // `() => {...}` would yield a function, and a function is truthy, so
  // waitForFunction would resolve on the very first poll regardless of the
  // page. Confirmed against Playwright: "() => false" resolves in ~30ms while
  // "(() => false)()" polls and times out. This is the guard for that.
  const value = new Function(`return (${READINESS_PREDICATE})`)();
  assert.equal(
    typeof value,
    "boolean",
    `predicate produced a ${typeof value}; it must be immediately invoked`,
  );
});

test("the predicate reports not-ready when it cannot run at all", () => {
  // Evaluated here there is no document, which is the same shape as a probe
  // that throws in the page: it must say "not ready" so the Playwright
  // deadline ends the wait, rather than claiming the page settled.
  assert.equal(new Function(`return (${READINESS_PREDICATE})`)(), false);
});
