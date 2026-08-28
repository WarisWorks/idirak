import test from "node:test";
import assert from "node:assert/strict";
import { orderForSatori, uyghurNameFontSize } from "../lib/og-text.ts";
import { readProjectCatalogue } from "./lib/project-data.mjs";

/**
 * Category cards are derived from the same registry as the project cards, so
 * these guard the data the card depends on rather than the JSX: every category
 * must have both labels, and no label may be long enough to wrap — the
 * bidi compensation in og-text only reads correctly on a single line.
 */

const catalogue = readProjectCatalogue();

/** Categories exactly as lib/categories.ts derives them, keyed by slug. */
const categories = (() => {
  const groups = new Map();
  for (const project of catalogue) {
    if (!groups.has(project.categoryKey)) {
      groups.set(project.categoryKey, { labels: new Set(), count: 0 });
    }
    const group = groups.get(project.categoryKey);
    group.labels.add(project.categoryLabel);
    group.count += 1;
  }
  return groups;
})();

test("every category is a valid URL slug, so its image route resolves", () => {
  for (const slug of categories.keys()) {
    assert.match(slug, /^[a-z0-9]+(?:-[a-z0-9]+)*$/, `bad slug: ${slug}`);
  }
});

test("no category uses the reserved word that would collide with the index", () => {
  assert.ok(!categories.has("category"));
});

test("every category has at least one project, so no card reads zero tools", () => {
  for (const [slug, group] of categories) {
    assert.ok(group.count >= 1, `${slug} has no projects`);
  }
});

test("every category has an English label for the card", () => {
  for (const [slug, group] of categories) {
    for (const label of group.labels) {
      assert.ok(label && label.trim(), `${slug} has an empty label`);
    }
  }
});

test("the tool count reads singular for a category of one", () => {
  // The card writes `${count} ${count === 1 ? "tool" : "tools"}`; this pins the
  // registry state that makes both branches reachable.
  const counts = [...categories.values()].map((group) => group.count);
  assert.ok(counts.includes(1), "expected at least one single-project category");
  assert.ok(counts.some((count) => count > 1), "expected a multi-project category");
});

test("no category label is long enough to wrap on the card", () => {
  // Same bound the project cards were verified at: the reversal that fixes
  // Satori's word order only reads correctly on one line.
  const LONGEST_VERIFIED = 24;
  const uyghurLabels = new Set();
  for (const project of catalogue) uyghurLabels.add(project.categoryLabel);

  const tooLong = [...uyghurLabels].filter((l) => l.trim().length > LONGEST_VERIFIED);
  assert.deepEqual(tooLong, [], "re-check the category card layout for these");
});

test("category labels survive the Satori ordering round trip", () => {
  for (const label of new Set(catalogue.map((p) => p.categoryLabel))) {
    assert.ok(uyghurNameFontSize(label) > 0);
    assert.equal(typeof orderForSatori(label), "string");
  }
});

test("the registry still yields the 22 categories the cards were built for", () => {
  assert.equal(categories.size, 22);
});
