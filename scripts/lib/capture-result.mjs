/**
 * Rules for turning one capture attempt into a thumbnail on disk and an entry
 * in the manifest.
 *
 * Kept free of Playwright and of the filesystem so the invariants that matter
 * — never lose a good thumbnail, never point the manifest at a file that is
 * not there, never let a capture problem read as a health problem — can be
 * tested directly instead of only through a browser.
 */

export const CAPTURE_STATUS = Object.freeze({
  /** A new screenshot was taken and installed. */
  OK: "ok",
  /** The worker was killed for exceeding its hard wall-clock budget. */
  TIMEOUT: "timeout",
  /** The worker finished but could not produce a usable screenshot. */
  FAILED: "failed",
});

/**
 * A JPEG small enough to be suspicious. A splash screen compresses to a couple
 * of kilobytes; a real page lands well above this. Deliberately low: crossing
 * it only buys one extra retry, and a minimalist page that stays below it
 * keeps whatever it already had.
 */
export const SUSPICIOUS_BYTES = 8_000;

/** Smallest buffer that could plausibly be a real JPEG rather than a stub. */
const MIN_JPEG_BYTES = 1_024;

/**
 * Structural check on captured bytes: JPEG start-of-image and end-of-image
 * markers, and enough content between them. Guards against installing a
 * truncated file when a worker is killed mid-write.
 */
export function isValidJpeg(buffer) {
  if (!buffer || buffer.length < MIN_JPEG_BYTES) return false;
  return (
    buffer[0] === 0xff &&
    buffer[1] === 0xd8 &&
    buffer[2] === 0xff &&
    buffer[buffer.length - 2] === 0xff &&
    buffer[buffer.length - 1] === 0xd9
  );
}

/**
 * Whether a capture is worth one more attempt on its own. Concurrency makes a
 * slow page slower, so a capture taken while four others compete for the
 * machine can catch a splash that an isolated retry would clear.
 *
 * Conservative on purpose: this only ever costs one extra capture, and the
 * result is kept only if it beats what we already have.
 */
export function isSuspiciousCapture({
  captureStatus,
  bytes = 0,
  capturedWhileLoading = false,
  ok = true,
} = {}) {
  if (captureStatus !== CAPTURE_STATUS.OK) return false;
  if (!ok) return false;
  return capturedWhileLoading || bytes < SUSPICIOUS_BYTES;
}

/**
 * Whether a retry's bytes should replace the first attempt's. Requires a valid
 * JPEG that is meaningfully bigger, so a retry that lands on the same splash
 * leaves the original alone.
 */
export function retryIsBetter(candidate, previousBytes) {
  if (!isValidJpeg(candidate)) return false;
  return candidate.length > previousBytes;
}

/**
 * Builds one manifest entry.
 *
 * `shotUrl` must be null unless the caller has confirmed a file exists at that
 * path right now — that is what keeps the manifest from referencing a
 * thumbnail that a failed refresh left missing.
 */
export function buildManifestEntry({
  verdict,
  status = null,
  captureStatus,
  shotUrl = null,
  shotUpdated = false,
  capturedWhileLoading = false,
}) {
  const entry = {
    // Application health, decided only by the health classifier.
    ok: verdict.ok,
    status,
  };

  if (!verdict.ok) {
    entry.failures = verdict.failures;
    entry.detail = verdict.detail;
  }

  // Thumbnail availability: present only when the file is really there.
  if (shotUrl) entry.shot = shotUrl;

  // Thumbnail refresh result, separate from both of the above.
  entry.captureStatus = captureStatus;
  entry.shotUpdated = shotUpdated;

  if (capturedWhileLoading) entry.capturedWhileLoading = true;

  return entry;
}
