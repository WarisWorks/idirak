import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import os from "node:os";
import { pathToFileURL } from "node:url";
import ts from "typescript";

// lib/news.ts imports ./news-meta, which a data: URL module cannot resolve, so
// both are transpiled into a temporary folder side by side. lib/news.ts
// resolves content/news from the working directory, as the build does.
async function loadNews() {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "idirak-news-"));
  for (const name of ["news-meta", "news"]) {
    const source = fs.readFileSync(new URL(`../lib/${name}.ts`, import.meta.url), "utf8");
    const { outputText } = ts.transpileModule(source, {
      compilerOptions: { module: ts.ModuleKind.ES2022, target: ts.ScriptTarget.ES2022 },
    });
    fs.writeFileSync(
      path.join(dir, `${name}.mjs`),
      outputText.replace(/from "\.\/news-meta"/g, 'from "./news-meta.mjs"'),
    );
  }
  return import(pathToFileURL(path.join(dir, "news.mjs")).href);
}

const news = await loadNews();
const NEWS_DIR = path.join(process.cwd(), "content", "news");

test("every news file is named YYYY-MM-DD-slug.md and parses", () => {
  const files = fs
    .readdirSync(NEWS_DIR)
    .filter((file) => file !== "README.md");
  for (const file of files) {
    assert.match(file, /^\d{4}-\d{2}-\d{2}-[a-z0-9]+(?:-[a-z0-9]+)*\.md$/, file);
  }
  // Throws with the file name and the problem when a post is malformed.
  const posts = news.getNewsPosts();
  assert.equal(posts.length, files.length);
  assert.equal(new Set(posts.map((post) => post.slug)).size, posts.length);
});

test("posts are newest first and fully described", () => {
  const posts = news.getNewsPosts();
  assert.ok(posts.length > 0, "at least one post");
  for (let i = 1; i < posts.length; i += 1) {
    assert.ok(posts[i - 1].date >= posts[i].date, "sorted newest first");
  }
  for (const post of posts) {
    assert.ok(post.category in news.NEWS_CATEGORIES, `${post.slug}: category`);
    assert.ok(post.title.trim() && post.summary.trim(), `${post.slug}: title and summary`);
    assert.ok(post.sources.length > 0, `${post.slug}: sources`);
    for (const source of post.sources) assert.doesNotThrow(() => new URL(source));
    assert.ok(news.parseNewsBody(post.body).length > 0, `${post.slug}: body`);
  }
});

test("the body parser handles the documented Markdown subset", () => {
  const blocks = news.parseNewsBody(
    "First **bold** and `code` and [link](https://example.com).\n\n## Heading\nUnder it.\n\n- one\n- two\n\n1. a\n2. b",
  );
  assert.deepEqual(
    blocks.map((block) => block.type),
    ["paragraph", "heading", "paragraph", "list", "list"],
  );
  assert.deepEqual(
    blocks[0].inline.map((part) => part.type),
    ["text", "strong", "text", "code", "text", "link", "text"],
  );
  assert.equal(blocks[3].ordered, false);
  assert.equal(blocks[4].ordered, true);
  assert.equal(news.formatUyghurDate("2026-10-22"), "2026-يىلى 10-ئاينىڭ 22-كۈنى");
  assert.deepEqual(
    news.newsHeadings("Intro.\n\n## One\n\nText\n\n### Two").map((h) => h.id),
    ["section-1", "section-2"],
  );
});

test("index cards carry a preview and a reading time", () => {
  for (const post of news.getNewsPosts()) {
    const card = news.toNewsCard(post);
    assert.ok(card.preview.length > 40, `${post.slug}: preview`);
    assert.ok(card.minutes >= 1);
    assert.equal("body" in card, false);
  }
});
