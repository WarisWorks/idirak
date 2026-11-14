import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import test from "node:test";
import { loadTypeScript } from "./lib/load-typescript.mjs";
import { loadAdmin } from "./lib/load-admin.mjs";

const { parseNewsFile, serializeNews, validateNews, validateNewsStorage, NEWS_CATEGORY_KEYS } = await loadAdmin("news-file");
const { NEWS_CATEGORIES } = await loadTypeScript(new URL("../lib/news-meta.ts", import.meta.url));
const NEWS_DIR = path.join(process.cwd(), "content", "news");

test("every published news file is rewritten byte for byte by the admin", () => {
  const files = fs.readdirSync(NEWS_DIR).filter((file) => file.endsWith(".md") && file !== "README.md");
  assert.ok(files.length > 0);
  for (const file of files) {
    const raw = fs.readFileSync(path.join(NEWS_DIR, file), "utf8");
    const post = parseNewsFile(file, raw);
    assert.deepEqual(validateNews(post), [], file);
    assert.equal(serializeNews(post), raw, file);
  }
});

test("admin categories are the site's news categories", () => {
  assert.deepEqual([...NEWS_CATEGORY_KEYS].sort(), Object.keys(NEWS_CATEGORIES).sort());
});

test("a new post is written in the README format", () => {
  const post = {
    slug: "test-post",
    title: "سىناق ماۋزۇ",
    date: "2026-11-13",
    category: "ai",
    summary: "قىسقىچە Claude",
    sources: ["https://example.com/a"],
    body: "ئابزاس\r\n\r\n## ماۋزۇ\r\n",
  };
  assert.equal(
    serializeNews(post),
    '---\ntitle: "سىناق ماۋزۇ"\ndate: 2026-11-13\ncategory: ai\nsummary: "قىسقىچە Claude"\nsources:\n  - https://example.com/a\n---\n\nئابزاس\n\n## ماۋزۇ\n',
  );
  assert.deepEqual(parseNewsFile("2026-11-13-test-post.md", serializeNews(post)), { ...post, titleEn: undefined, summaryEn: undefined, body: "ئابزاس\n\n## ماۋزۇ" });
});

test("fields the site parser cannot read are refused", () => {
  const base = { slug: "ok", title: "t", date: "2026-11-13", category: "ai", summary: "s", sources: ["https://a.example"], body: "b" };
  assert.deepEqual(validateNews(base), []);
  assert.ok(validateNews({ ...base, title: 'has "quote"' }).some((p) => p.includes("double quote")));
  assert.ok(validateNews({ ...base, slug: "Bad Slug" }).some((p) => p.startsWith("slug")));
  assert.ok(validateNews({ ...base, category: "sports" }).some((p) => p.startsWith("category")));
  assert.ok(validateNews({ ...base, sources: ["http://a.example"] }).some((p) => p.startsWith("source")));
  assert.ok(validateNews({ ...base, body: "a\n---\nb" }).some((p) => p.includes("---")));
  assert.ok(validateNews({ ...base, summary: "two\nlines" }).some((p) => p.includes("one line")));
});

test("draft storage constraints allow missing content but reject unsafe supplied fields", () => {
  const draft = { slug: "unfinished", date: "2026-11-14", category: "", title: "", summary: "", sources: [], body: "" };
  assert.deepEqual(validateNewsStorage(draft), []);
  assert.equal(validateNews(draft).length, 5);
  assert.deepEqual(parseNewsFile("2026-11-14-unfinished.md", serializeNews(draft)), {
    ...draft, titleEn: undefined, summaryEn: undefined,
  });
  assert.deepEqual(validateNewsStorage({ ...draft, title: "A ‘quoted’ title", sources: ["https://example.com/it's-valid?q=%22encoded%22"] }), []);
});
