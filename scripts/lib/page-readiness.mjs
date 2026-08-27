/**
 * Decides when a page has settled enough to be worth photographing.
 *
 * `load` only says the network went quiet; a client-rendered app mounts after
 * it and may sit on a splash or progress screen for seconds longer. A fixed
 * delay either photographs that splash or slows down all 88 projects to suit
 * the few that need it, so the runner polls this instead and stops as soon as
 * the page looks done.
 *
 * The decision is kept free of Playwright so it can be tested directly.
 */

/** Poll gap, and the total extra budget beyond the normal settle. */
export const READINESS_DEFAULTS = Object.freeze({
  interval: 400,
  timeout: 6_000,
});

/**
 * Runs inside the page. Reports whether a loading indicator is visible, plus
 * two cheap size signals used to tell "still rendering" from "done".
 */
export const READINESS_PROBE = `(() => {
  const isVisible = (el) => {
    const rect = el.getBoundingClientRect();
    if (rect.width < 2 || rect.height < 2) return false;
    const style = getComputedStyle(el);
    return (
      style.visibility !== "hidden" &&
      style.display !== "none" &&
      Number(style.opacity || "1") > 0.05
    );
  };

  const INDICATOR_SELECTOR = [
    '[role="progressbar"]',
    "progress",
    '[aria-busy="true"]',
    '[data-loading="true"]',
    '[class*="spinner" i]',
    '[class*="loader" i]',
    '[class*="loading" i]',
    '[id*="splash" i]',
    '[class*="splash" i]',
  ].join(",");

  let indicator = false;
  for (const el of document.querySelectorAll(INDICATOR_SELECTOR)) {
    if (isVisible(el)) { indicator = true; break; }
  }

  const body = document.body;
  const fullText = body ? (body.innerText || "") : "";

  return {
    indicator,
    text: fullText.slice(0, 300),
    textLength: fullText.trim().length,
    elementCount: document.querySelectorAll("*").length,
  };
})()`;

const LOADING_WORDS =
  /(loading|please wait|initialising|initializing|يۈكلىنىۋاتىدۇ|ساقلاڭ)/i;

/** A bare percentage, e.g. "83%" — the shape of a progress splash. */
const PROGRESS_NUMBER = /\b\d{1,3}\s*%/;

/**
 * Only treat a percentage as progress on a nearly empty page. A real page can
 * legitimately say "50% off"; a splash screen has almost no other text.
 */
const SPLASH_TEXT_LIMIT = 200;

export function looksLoading(probe) {
  if (!probe) return true;
  if (probe.indicator) return true;
  if (LOADING_WORDS.test(probe.text)) return true;
  return probe.textLength < SPLASH_TEXT_LIMIT && PROGRESS_NUMBER.test(probe.text);
}

/** Same size two polls running: the page has stopped building itself. */
export function isStable(probe, previous) {
  if (!probe || !previous) return false;
  return (
    probe.elementCount === previous.elementCount &&
    probe.textLength === previous.textLength
  );
}

/**
 * Ready means nothing looks like it is loading and the page stopped changing.
 * Both are required: a splash with no spinner markup is caught by stability,
 * and a spinner over already-rendered content is caught by the indicator.
 */
export function isReady(probe, previous) {
  return !looksLoading(probe) && isStable(probe, previous);
}
