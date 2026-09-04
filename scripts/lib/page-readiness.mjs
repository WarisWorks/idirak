/**
 * Decides when a page has settled enough to be worth photographing.
 *
 * `load` only says the network went quiet; a client-rendered app mounts after
 * it and may sit on a splash or progress screen for seconds longer.
 *
 * The whole decision runs inside the page, driven by a single Playwright
 * `waitForFunction`, because Playwright enforces that call's deadline on the
 * Node side and tears the polling loop down when it expires. Polling from Node
 * with `page.evaluate` cannot be bounded: a page whose main thread is busy
 * queues the evaluate behind it, and a `while (Date.now() < deadline)` loop
 * only re-checks the clock once the call returns — so one 30s stall blows
 * straight through a 5s budget. Racing a timer against `page.evaluate` does not
 * help either, since losing the race does not cancel the outstanding call.
 *
 * The helpers below are the single source of truth: they are serialised into
 * the page with `Function.prototype.toString`, so the code that runs in the
 * browser is character-for-character the code these tests exercise.
 */

/** Poll gap, and the total extra budget beyond the normal settle. */
export const READINESS_DEFAULTS = Object.freeze({
  interval: 400,
  timeout: 6_000,
});

/** Where the previous sample is parked between polls, inside the page. */
export const READINESS_STATE_KEY = "__idirakReadinessSample";

/**
 * Collects the readiness signals. Self-contained so it can be serialised into
 * the page: it may not close over anything from this module.
 *
 * Scanning stops at the first visible indicator, and at a hard cap either way,
 * so a page using "loading" in hundreds of utility classes cannot turn this
 * into a long layout-reading loop.
 */
export function collectReadinessProbe() {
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
  const MAX_SCANNED = 40;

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

  let indicator = false;
  const candidates = document.querySelectorAll(INDICATOR_SELECTOR);
  const scanned = Math.min(candidates.length, MAX_SCANNED);
  for (let i = 0; i < scanned; i += 1) {
    if (isVisible(candidates[i])) {
      indicator = true;
      break;
    }
  }

  const body = document.body;
  const fullText = body ? body.innerText || "" : "";

  return {
    indicator,
    text: fullText.slice(0, 300),
    textLength: fullText.trim().length,
    elementCount: document.querySelectorAll("*").length,
  };
}

/**
 * Self-contained by design — see `collectReadinessProbe`. A bare percentage
 * only counts as progress on a nearly empty page: real copy can say "50% off",
 * a splash screen has almost no other text.
 */
export function looksLoading(probe) {
  if (!probe) return true;
  if (probe.indicator) return true;
  if (
    /(loading|please wait|initialising|initializing|يۈكلىنىۋاتىدۇ|ساقلاڭ)/i.test(
      probe.text,
    )
  ) {
    return true;
  }
  return probe.textLength < 200 && /\b\d{1,3}\s*%/.test(probe.text);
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

/**
 * The predicate handed to `page.waitForFunction`. Truthy means ready, so
 * Playwright resolves as soon as the page settles and rejects with its own
 * TimeoutError at the deadline — no Node-side clock is involved.
 *
 * It MUST be an immediately-invoked expression. Playwright evaluates a string
 * predicate as an expression, so a bare `() => {...}` yields a function object,
 * and a function object is truthy — the wait would resolve on the first poll no
 * matter what the page was doing. Verified against Playwright: `"() => false"`
 * resolves in ~30ms, `"(() => false)()"` polls and times out correctly.
 */
export const READINESS_PREDICATE = `(() => {
  try {
    const collect = ${collectReadinessProbe.toString()};
    const looksLoading = ${looksLoading.toString()};
    const isStable = ${isStable.toString()};

    const probe = collect();
    const previous = window[${JSON.stringify(READINESS_STATE_KEY)}];
    window[${JSON.stringify(READINESS_STATE_KEY)}] = probe;

    return !looksLoading(probe) && isStable(probe, previous);
  } catch (error) {
    // A probe that cannot run is not evidence of readiness; keep polling and
    // let the Playwright deadline end it.
    return false;
  }
})()`;
