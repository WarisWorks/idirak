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
    [16, "ulan-ai"],
    [21, "budget-manager"],
    [23, "stay-healthy"],
    [29, "hashtag-generator"],
    [33, "characters"],
  ]) {
    assert.match(block, new RegExp(`\\n  ${id}: \\[[^\\]]*"${slug}"`), `tool ${id} keeps /tools/${slug}`);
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
