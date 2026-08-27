import test from "node:test";
import assert from "node:assert/strict";
import {
  buildManifestEntry,
  CAPTURE_STATUS,
  isSuspiciousCapture,
  isValidJpeg,
  retryIsBetter,
  SUSPICIOUS_BYTES,
} from "./lib/capture-result.mjs";

/** A buffer shaped like a real JPEG: SOI marker, filler, EOI marker. */
function jpeg(bytes = 20_000) {
  const buffer = Buffer.alloc(bytes, 0x20);
  buffer[0] = 0xff; buffer[1] = 0xd8; buffer[2] = 0xff;
  buffer[bytes - 2] = 0xff; buffer[bytes - 1] = 0xd9;
  return buffer;
}

const healthy = { ok: true, failures: [], detail: [] };
const broken = { ok: false, failures: ["host-error-page"], detail: ["gone"] };

test("a well-formed JPEG validates", () => {
  assert.equal(isValidJpeg(jpeg()), true);
});

test("a truncated capture is rejected, so a killed worker cannot install junk", () => {
  const partial = jpeg(20_000).subarray(0, 5_000);
  assert.equal(isValidJpeg(partial), false);
});

test("an empty or tiny buffer is rejected", () => {
  assert.equal(isValidJpeg(Buffer.alloc(0)), false);
  assert.equal(isValidJpeg(Buffer.alloc(100)), false);
  assert.equal(isValidJpeg(null), false);
});

test("a buffer without JPEG markers is rejected", () => {
  assert.equal(isValidJpeg(Buffer.alloc(20_000, 0x41)), false);
});

test("a tiny capture is suspicious", () => {
  assert.equal(
    isSuspiciousCapture({ captureStatus: CAPTURE_STATUS.OK, bytes: 2_400 }),
    true,
  );
});

test("a capture taken mid-load is suspicious even when large", () => {
  assert.equal(
    isSuspiciousCapture({
      captureStatus: CAPTURE_STATUS.OK,
      bytes: 40_000,
      capturedWhileLoading: true,
    }),
    true,
  );
});

test("a normal capture is not suspicious", () => {
  assert.equal(
    isSuspiciousCapture({ captureStatus: CAPTURE_STATUS.OK, bytes: SUSPICIOUS_BYTES + 1 }),
    false,
  );
});

test("a timed-out or failed capture is not retried as a quality problem", () => {
  assert.equal(isSuspiciousCapture({ captureStatus: CAPTURE_STATUS.TIMEOUT, bytes: 0 }), false);
  assert.equal(isSuspiciousCapture({ captureStatus: CAPTURE_STATUS.FAILED, bytes: 0 }), false);
});

test("an unhealthy project is not retried for looks", () => {
  assert.equal(
    isSuspiciousCapture({ captureStatus: CAPTURE_STATUS.OK, bytes: 900, ok: false }),
    false,
  );
});

test("a retry replaces the original only when it is valid and bigger", () => {
  assert.equal(retryIsBetter(jpeg(30_000), 2_400), true);
  assert.equal(retryIsBetter(jpeg(2_000), 2_400), false, "smaller must not replace");
  assert.equal(retryIsBetter(jpeg(20_000).subarray(0, 900), 100), false, "invalid must not replace");
});

test("a healthy entry carries health, availability and refresh result apart", () => {
  const entry = buildManifestEntry({
    verdict: healthy,
    status: 200,
    captureStatus: CAPTURE_STATUS.OK,
    shotUrl: "/shots/batur.jpg",
    shotUpdated: true,
  });
  assert.deepEqual(entry, {
    ok: true,
    status: 200,
    shot: "/shots/batur.jpg",
    captureStatus: "ok",
    shotUpdated: true,
  });
});

test("a capture timeout keeps the project healthy and keeps its thumbnail", () => {
  const entry = buildManifestEntry({
    verdict: healthy,
    status: 200,
    captureStatus: CAPTURE_STATUS.TIMEOUT,
    shotUrl: "/shots/batur.jpg",
    shotUpdated: false,
  });
  assert.equal(entry.ok, true, "a capture problem is not a health problem");
  assert.equal(entry.shot, "/shots/batur.jpg");
  assert.equal(entry.captureStatus, "timeout");
  assert.equal(entry.shotUpdated, false);
});

test("no shot is recorded when the caller found no file", () => {
  const entry = buildManifestEntry({
    verdict: healthy,
    status: 200,
    captureStatus: CAPTURE_STATUS.TIMEOUT,
    shotUrl: null,
  });
  assert.ok(!("shot" in entry), "must never name a thumbnail that is not there");
});

test("an unhealthy entry keeps its failures", () => {
  const entry = buildManifestEntry({
    verdict: broken,
    status: 200,
    captureStatus: CAPTURE_STATUS.OK,
    shotUrl: null,
  });
  assert.equal(entry.ok, false);
  assert.deepEqual(entry.failures, ["host-error-page"]);
});

test("capturedWhileLoading is recorded only when true", () => {
  const flagged = buildManifestEntry({
    verdict: healthy,
    captureStatus: CAPTURE_STATUS.OK,
    capturedWhileLoading: true,
  });
  const clean = buildManifestEntry({
    verdict: healthy,
    captureStatus: CAPTURE_STATUS.OK,
  });
  assert.equal(flagged.capturedWhileLoading, true);
  assert.ok(!("capturedWhileLoading" in clean));
});
