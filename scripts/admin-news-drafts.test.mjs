import assert from "node:assert/strict";
import test from "node:test";
import { loadAdmin } from "./lib/load-admin.mjs";

const { saveNews, readNews } = await loadAdmin("operations");

function fakeRepo() {
  const files = new Map();
  const commits = [];
  return {
    files,
    commits,
    async readFile(path) {
      return files.get(path) ?? null;
    },
    async commit(message, build) {
      const changes = await build((path) => this.readFile(path), "head");
      for (const { path, content } of changes) {
        if (content === null) files.delete(path);
        else files.set(path, content);
      }
      commits.push({ message, changes });
      return { sha: "draft-commit", url: "https://example.com/commit" };
    },
  };
}

const post = {
  slug: "unfinished",
  date: "2026-11-14",
  category: "ai",
  title: "",
  titleEn: "",
  summary: "",
  summaryEn: "",
  sources: [],
  body: "",
};

test("news drafts: incomplete content can be saved, reopened, corrected and published", async () => {
  const repo = fakeRepo();
  const result = await saveNews(repo, { post, mode: "draft" });
  const loaded = await readNews(repo, result.draftFile, true);
  assert.equal(loaded.post.summary, "");
  assert.equal(loaded.post.title, "");
  assert.deepEqual(loaded.post.sources, []);
  assert.equal(loaded.isPublished, false);

  const completed = {
    ...loaded.post,
    title: "A title with “curly quotes”",
    titleEn: "English title",
    summary: "Two sentences. On one line.",
    summaryEn: "English summary",
    sources: [" https://example.com/report?q=%22quoted%22 "],
    body: "First paragraph.\n\nSecond paragraph.",
  };
  await saveNews(repo, { post: completed, mode: "draft", draftFile: result.draftFile });
  const reopened = await readNews(repo, result.draftFile, true);
  assert.deepEqual(reopened.post, { ...completed, sources: [completed.sources[0].trim()] });
  await saveNews(repo, { post: reopened.post, mode: "publish", draftFile: result.draftFile });
  assert.equal(repo.files.has(`content/drafts/news/${result.draftFile}`), false);
  assert.equal(repo.files.has(`content/news/${result.draftFile}`), true);
});

test("news drafts: quoted frontmatter fields reject newlines and straight double quotes before commit", async () => {
  const repo = fakeRepo();
  for (const key of ["title", "titleEn", "summary", "summaryEn"]) {
    for (const unsafe of ["first\nsecond", "first\rsecond", "first\r\nsecond", 'contains "quotes"']) {
      await assert.rejects(
        saveNews(repo, { post: { ...post, [key]: unsafe }, mode: "draft" }),
        (error) => error.problems.some((problem) => problem.startsWith(key)),
        `${key}: ${JSON.stringify(unsafe)}`,
      );
    }
  }
  assert.equal(repo.commits.length, 0);
  assert.equal(repo.files.size, 0);
});

test("news drafts: category, URL fields, sources and body retain their storage constraints", async () => {
  const repo = fakeRepo();
  const unsafeEdits = [
    { slug: "bad\nslug" },
    { slug: "valid-slug\n" },
    { slug: 'bad"slug' },
    { date: "2026-11-14\ncategory: security" },
    { date: '2026-11-14"' },
    { category: "ai\nsummary: injected" },
    { category: 'a"i' },
    { category: "unknown-category" },
    { sources: ["https://example.com/first\nsummary: injected"] },
    { sources: ["https://example.com/first\rsecond"] },
    { sources: ["https://example.com/first\n"] },
    { sources: ["\rhttps://example.com/first"] },
    { sources: ['https://example.com/"quoted"'] },
    { sources: ["https://example.com/has space"] },
    { sources: ["http://example.com/insecure"] },
    { body: "before\n---\nafter" },
  ];
  for (const edit of unsafeEdits) {
    await assert.rejects(saveNews(repo, { post: { ...post, ...edit }, mode: "draft" }), /fix these fields/, JSON.stringify(edit));
  }
  assert.equal(repo.commits.length, 0);
  assert.equal(repo.files.size, 0);
});

test("news drafts: an unsafe replacement leaves the existing readable draft untouched", async () => {
  const repo = fakeRepo();
  const result = await saveNews(repo, { post: { ...post, summary: "Readable summary" }, mode: "draft" });
  const path = `content/drafts/news/${result.draftFile}`;
  const before = repo.files.get(path);
  await assert.rejects(saveNews(repo, { post: { ...post, summary: "broken\nsummary" }, mode: "draft", draftFile: result.draftFile }), /fix these fields/);
  assert.equal(repo.files.get(path), before);
  assert.equal(repo.commits.length, 1);
});
