import test from "node:test";
import assert from "node:assert/strict";
import { classifyPage, FAILURE, THRESHOLDS } from "./lib/page-health.mjs";

/** Signals from a page that is serving normally. */
function healthy(overrides = {}) {
  return {
    status: 200,
    title: "Uyghur Calendar — ئۇيغۇرچە كالېندار",
    text: "Manage your schedule with the Uyghur calendar. ".repeat(6),
    elementCount: 320,
    imageBytes: 48_000,
    ...overrides,
  };
}

test("a normally serving page passes", () => {
  const result = classifyPage(healthy());
  assert.equal(result.ok, true);
  assert.deepEqual(result.failures, []);
});

test("a navigation failure is unreachable and stops there", () => {
  const result = classifyPage(
    healthy({ navigationError: "net::ERR_NAME_NOT_RESOLVED" }),
  );
  assert.equal(result.ok, false);
  assert.deepEqual(result.failures, [FAILURE.UNREACHABLE]);
});

test("a 404 status fails", () => {
  const result = classifyPage(healthy({ status: 404 }));
  assert.equal(result.ok, false);
  assert.ok(result.failures.includes(FAILURE.HTTP_ERROR));
});

test("a 500 status fails", () => {
  assert.equal(classifyPage(healthy({ status: 500 })).ok, false);
});

test("a 3xx status is not a failure", () => {
  assert.equal(classifyPage(healthy({ status: 304 })).ok, true);
});

test("a Vercel missing deployment is caught even on a 200", () => {
  const result = classifyPage(
    healthy({
      status: 200,
      title: "404: NOT_FOUND",
      text: "DEPLOYMENT_NOT_FOUND\nID: cle1::abcde-123456789",
    }),
  );
  assert.equal(result.ok, false);
  assert.ok(result.failures.includes(FAILURE.HOST_ERROR_PAGE));
});

test("a Netlify missing site is caught", () => {
  const result = classifyPage(
    healthy({ title: "Site not found · Netlify", text: "Site not found" }),
  );
  assert.ok(result.failures.includes(FAILURE.HOST_ERROR_PAGE));
});

test("a Next.js default 404 body is caught", () => {
  const result = classifyPage(
    healthy({ text: "404 This page could not be found." }),
  );
  assert.ok(result.failures.includes(FAILURE.HOST_ERROR_PAGE));
});

test("a client-side crash page is caught", () => {
  const result = classifyPage(
    healthy({
      text: "Application error: a client-side exception has occurred",
    }),
  );
  assert.ok(result.failures.includes(FAILURE.CLIENT_CRASH));
});

test("an empty document is blank", () => {
  const result = classifyPage(
    healthy({ text: "", elementCount: 4, imageBytes: 2_400 }),
  );
  assert.equal(result.ok, false);
  assert.ok(result.failures.includes(FAILURE.BLANK));
});

test("a canvas game with little text still passes on a painted screenshot", () => {
  const result = classifyPage(
    healthy({ text: "Play", elementCount: 6, imageBytes: 90_000 }),
  );
  assert.equal(result.ok, true, result.detail.join("; "));
});

test("a text-only page with no images still passes on its text", () => {
  const result = classifyPage(
    healthy({
      text: "A".repeat(THRESHOLDS.minTextChars + 1),
      elementCount: 5,
      imageBytes: 1_000,
    }),
  );
  assert.equal(result.ok, true, result.detail.join("; "));
});

test("the word 404 in ordinary copy is not a failure", () => {
  const result = classifyPage(
    healthy({ text: "Our error pages explain what a 404 means for readers." }),
  );
  assert.equal(result.ok, true, result.detail.join("; "));
});

test("several problems are all reported", () => {
  const result = classifyPage(
    healthy({
      status: 404,
      title: "Site not found",
      text: "",
      elementCount: 3,
      imageBytes: 900,
    }),
  );
  assert.deepEqual(result.failures.sort(), [
    FAILURE.BLANK,
    FAILURE.HOST_ERROR_PAGE,
    FAILURE.HTTP_ERROR,
  ].sort());
});
