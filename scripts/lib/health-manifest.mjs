/**
 * Manifest assembly for a capture run, kept separate from the Playwright
 * runner so the merge rules can be tested without a browser — a filtered run
 * silently dropping entries is exactly the kind of bug that hides in a script
 * you only ever run end to end.
 */

/**
 * @param {Record<string, object>} previous entries already in the manifest
 * @param {Record<string, object>} results entries produced by this run
 * @param {{filtered: boolean}} options `filtered` when the run visited only
 *   some projects (`--only`), which must leave the untouched entries alone.
 *   A full run is authoritative and prunes projects that have left the
 *   registry.
 */
export function mergeProjects(previous, results, { filtered }) {
  const merged = filtered ? { ...previous, ...results } : results;

  return Object.fromEntries(
    Object.keys(merged)
      .sort()
      .map((slug) => [slug, merged[slug]]),
  );
}

export function summarize(projects) {
  const slugs = Object.keys(projects);
  return {
    total: slugs.length,
    healthy: slugs.filter((slug) => projects[slug].ok).length,
  };
}
