import assert from "node:assert/strict";
import fs from "node:fs";
import test from "node:test";
import { loadAdmin } from "./lib/load-admin.mjs";

const articles = await loadAdmin("articles");
const indexText = fs.readFileSync(new URL("../public/articles/index.json", import.meta.url), "utf8");
const llms = fs.readFileSync(new URL("../public/llms.txt", import.meta.url), "utf8");
const index = JSON.parse(indexText);

const sample = {
  id: "admin-test-article",
  title: { uy: "سىناق", en: "Test" },
  description: { uy: "چۈشەندۈرۈش", en: "Description" },
  category: { uy: "سۈنئىي ئىدراك", en: "AI" },
  icon: "brain",
  date: "2026-11-13",
  image: "/articles/images/admin-test-article-art.webp",
  keywords: ["a", "b"],
  showEnglishTitle: true,
  updatedAt: "2026-11-13",
};

test("saving an unchanged entry leaves index.json byte for byte the same", () => {
  for (const entry of index) {
    assert.deepEqual(articles.validateArticleMeta(entry), [], entry.id);
    assert.equal(articles.upsertIndex(indexText, entry).text, indexText, entry.id);
  }
});

test("a new article goes first, with the usual key order", () => {
  const { index: next, isNew } = articles.upsertIndex(indexText, sample);
  assert.equal(isNew, true);
  assert.equal(next.length, index.length + 1);
  assert.deepEqual(Object.keys(next[0]), ["id", "title", "description", "category", "icon", "date", "image", "keywords", "showEnglishTitle", "updatedAt"]);
  assert.deepEqual(next.slice(1), index);
});

test("editing keeps the entry's key order and unknown keys, and drops cleared optional fields", () => {
  const existing = { id: "x", title: sample.title, date: "2026-01-01", updatedAt: "2026-01-01", custom: 1, logo: "/icons/a.svg", keywords: ["k"] };
  const merged = articles.mergeMeta(existing, { ...sample, id: "x", logo: "", keywords: [] });
  assert.deepEqual(Object.keys(merged).slice(0, 5), ["id", "title", "date", "updatedAt", "custom"]);
  assert.equal(merged.logo, undefined);
  assert.equal(merged.keywords, undefined);
  assert.equal(merged.custom, 1);
});

test("llms.txt articles section matches the generator", () => {
  assert.equal(articles.spliceLlmsArticles(llms, index), llms);
  const { index: next } = articles.upsertIndex(indexText, sample);
  const updated = articles.spliceLlmsArticles(llms, next);
  assert.match(updated, /## Articles \(68\)\n\n- \[Test\]\(https:\/\/www\.idirak\.com\/articles\/admin-test-article\): Description\n/);
  // Everything outside the section is untouched.
  const outside = (text) => text.replace(/## Articles \(\d+\)[\s\S]*?(?=\n## )/, "");
  assert.equal(outside(updated), outside(llms));
});

test("metadata validation", () => {
  assert.deepEqual(articles.validateArticleMeta(sample), []);
  assert.ok(articles.validateArticleMeta({ ...sample, id: "Bad Id" }).length);
  assert.ok(articles.validateArticleMeta({ ...sample, icon: "rocket" }).length);
  assert.ok(articles.validateArticleMeta({ ...sample, updatedAt: "2026-01-01" }).length);
  assert.ok(articles.validateArticleMeta({ ...sample, image: "" }).length);
  assert.ok(articles.validateArticleMeta({ ...sample, keywords: ["a", "a"] }).length);
});

test("Tokyo date", () => {
  assert.equal(articles.todayInTokyo(new Date("2026-11-12T15:30:00Z")), "2026-11-13");
  assert.equal(articles.todayInTokyo(new Date("2026-11-12T14:30:00Z")), "2026-11-12");
});
