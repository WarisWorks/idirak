import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const config = readFileSync(new URL("../next.config.ts", import.meta.url), "utf8");
const block = config.slice(config.indexOf("const legacyToolSlugs"), config.indexOf("const canonicalToolRedirects"));

test("tools that moved to an idirak.com subdomain keep their former directory slugs as redirects", () => {
  // Their slug used to come from the English name; the subdomain label replaced it.
  for (const [id, slug] of [
    [2, "greeting-cards"],
    [9, "world-clock"],
    [21, "budget-manager"],
    [23, "stay-healthy"],
    [29, "hashtag-generator"],
    [33, "characters"],
    [57, "dunyarim"],
  ]) {
    assert.match(block, new RegExp(`\\n  ${id}: \\[[^\\]]*"${slug}"`), `tool ${id} keeps /tools/${slug}`);
  }
});

test("removed tools redirect to a live category and are gone from the catalogue", async () => {
  const { readProjectCatalogue } = await import("./lib/project-data.mjs");
  const catalogue = readProjectCatalogue();
  const live = new Set(catalogue.map((project) => project.categoryKey));
  const start = config.indexOf("= [", config.indexOf("const removedTools"));
  const list = config.slice(start, config.indexOf("];", start));
  const entries = [...list.matchAll(/\{ id: (\d+), slugs: \[[^\]]*\], category: "([a-z-]+)" \}/g)];
  assert.ok(entries.length >= 1, "found the removed tools");
  // Bookmarked forms: the English address and the .html variants of each slug.
  const redirects = config.slice(config.indexOf("const removedToolRedirects"), config.indexOf("const retiredCategoryRedirects"));
  assert.match(redirects, /`\/en\/tools\/\$\{id\}`/, "the English tool address redirects");
  assert.match(redirects, /`\$\{path\}\.html`/, "the .html form of each slug redirects");
  for (const [, id, category] of entries) {
    assert.ok(!catalogue.some((project) => project.id === Number(id)), `tool ${id} is no longer listed`);
    assert.ok(live.has(category), `tool ${id} redirects to ${category}, which must exist`);
  }
});

test("every retired category redirects to a category that still exists", async () => {
  const { readProjectCatalogue } = await import("./lib/project-data.mjs");
  const live = new Set(readProjectCatalogue().map((project) => project.categoryKey));
  const start = config.indexOf("const retiredCategories");
  const map = config.slice(start, config.indexOf("};", start));
  const pairs = [...map.matchAll(/\n  (\w+): "([a-z-]+)",/g)];
  assert.ok(pairs.length >= 12, "found the retired categories");
  for (const [, from, to] of pairs) {
    assert.ok(!live.has(from), `${from} is retired, so no tool may still use it`);
    assert.ok(live.has(to), `${from} redirects to ${to}, which must exist`);
  }
});
