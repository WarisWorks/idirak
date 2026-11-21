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
