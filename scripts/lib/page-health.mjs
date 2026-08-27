/**
 * Decides whether a captured project page is actually serving its app.
 *
 * Kept free of Playwright so the rules can be tested directly against fixture
 * signals — a screenshot run needs a browser and a network, which makes it a
 * poor place to find out that a threshold is wrong.
 */

export const FAILURE = Object.freeze({
  UNREACHABLE: "unreachable",
  HTTP_ERROR: "http-error",
  HOST_ERROR_PAGE: "host-error-page",
  CLIENT_CRASH: "client-crash",
  BLANK: "blank",
});

/**
 * A page below every one of these is not showing anything to a visitor.
 * Deliberately low: a sparse landing page is not a failure, an empty document
 * is. All three must trip together before a page is called blank, so a
 * canvas-only game (little text, few nodes, but a real painted screenshot)
 * still passes on image weight alone.
 */
export const THRESHOLDS = Object.freeze({
  minTextChars: 40,
  minElements: 25,
  /**
   * A solid-colour JPEG of the capture size compresses to a few KB; anything
   * with real content lands well above this.
   */
  minImageBytes: 6000,
});

/**
 * Strings that only appear on a host's own failure page. Matched against the
 * title and body text together, lowercased. Kept specific: a project page may
 * legitimately contain "404" somewhere, so bare numbers are never enough.
 */
const HOST_ERROR_SIGNATURES = Object.freeze([
  "deployment_not_found",
  "404: not_found",
  "site not found", // Netlify
  "there's nothing here yet", // Netlify placeholder
  "this page could not be found", // Next.js default 404
  "no such app",
  "the deployment could not be found",
  "domain not found",
  "web server is down",
]);

const CLIENT_CRASH_SIGNATURES = Object.freeze([
  "application error: a client-side exception has occurred",
  "unhandled runtime error",
  "uncaught referenceerror",
  "internal server error",
]);

function matchSignature(haystack, signatures) {
  return signatures.find((signature) => haystack.includes(signature));
}

/**
 * @param {object} signals
 * @param {string|null} [signals.navigationError] message if navigation threw
 * @param {number|null} [signals.status] final HTTP status
 * @param {string} [signals.title] document title
 * @param {string} [signals.text] body innerText
 * @param {number} [signals.elementCount] rendered element count
 * @param {number} [signals.imageBytes] screenshot size in bytes
 * @param {boolean} [signals.measured] whether the page could actually be read.
 *   Defaults to true. When false the blank check is skipped: a page that could
 *   not be read within budget has not been shown to be empty, and a capture
 *   timeout is a thumbnail problem rather than a health verdict. No threshold
 *   changes — the same rule applies to every page that was measured.
 * @returns {{ok: boolean, failures: string[], detail: string[]}}
 */
export function classifyPage(signals) {
  const {
    navigationError = null,
    status = null,
    title = "",
    text = "",
    elementCount = 0,
    imageBytes = 0,
    measured = true,
  } = signals;

  const failures = [];
  const detail = [];

  if (navigationError) {
    return {
      ok: false,
      failures: [FAILURE.UNREACHABLE],
      detail: [navigationError],
    };
  }

  if (typeof status === "number" && status >= 400) {
    failures.push(FAILURE.HTTP_ERROR);
    detail.push(`HTTP ${status}`);
  }

  const haystack = `${title}\n${text}`.toLowerCase();

  const hostError = matchSignature(haystack, HOST_ERROR_SIGNATURES);
  if (hostError) {
    failures.push(FAILURE.HOST_ERROR_PAGE);
    detail.push(`host error page: "${hostError}"`);
  }

  const crash = matchSignature(haystack, CLIENT_CRASH_SIGNATURES);
  if (crash) {
    failures.push(FAILURE.CLIENT_CRASH);
    detail.push(`client crash: "${crash}"`);
  }

  const thinText = text.trim().length < THRESHOLDS.minTextChars;
  const thinDom = elementCount < THRESHOLDS.minElements;
  const thinImage = imageBytes < THRESHOLDS.minImageBytes;

  if (measured && thinText && thinDom && thinImage) {
    failures.push(FAILURE.BLANK);
    detail.push(
      `blank: ${text.trim().length} chars, ${elementCount} elements, ${imageBytes} image bytes`,
    );
  }

  return { ok: failures.length === 0, failures, detail };
}
