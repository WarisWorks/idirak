/**
 * Directory pagination helpers.
 *
 * The homepage directory is paginated to keep the number of mounted tool cards
 * bounded: rendering the whole catalogue at once was the memory pressure behind
 * the reported mobile crash. Phones stay at a small page, while desktops — which
 * have the memory headroom and the wider grid — take twice as many cards, so the
 * catalogue reads as a handful of pages instead of a long "Next" chain.
 */

export const MOBILE_PAGE_SIZE = 12;
export const DESKTOP_PAGE_SIZE = 24;
export const DESKTOP_PAGE_QUERY = "(min-width: 1024px)";

/** Beyond this many pages the number list collapses around the current page. */
const MAX_INLINE_PAGES = 7;

export type PageItem = number | "gap";

export function getPageCount(total: number, pageSize: number): number {
  if (pageSize <= 0) return 1;
  return Math.max(1, Math.ceil(total / pageSize));
}

export function clampPage(page: number, pageCount: number): number {
  if (!Number.isFinite(page)) return 1;
  return Math.min(Math.max(Math.trunc(page), 1), Math.max(pageCount, 1));
}

function range(start: number, end: number): number[] {
  return Array.from({ length: end - start + 1 }, (_, index) => start + index);
}

/**
 * Builds the page list shown in the pager: always the first and last page, a
 * window around the current one, and `"gap"` markers for what is left out. The
 * window keeps a constant width at both ends so the control does not resize as
 * the reader moves through the pages.
 */
export function buildPageItems(page: number, pageCount: number): PageItem[] {
  const total = Math.max(1, Math.trunc(pageCount));
  const current = clampPage(page, total);

  if (total <= MAX_INLINE_PAGES) return range(1, total);

  const windowStart = Math.min(Math.max(current - 1, 2), total - 3);
  const numbers = new Set([1, ...range(windowStart, windowStart + 2), total]);
  const sorted = [...numbers].sort((a, b) => a - b);

  return sorted.flatMap((value, index) => {
    const previous = sorted[index - 1];
    return previous !== undefined && value - previous > 1
      ? (["gap", value] as PageItem[])
      : [value];
  });
}
