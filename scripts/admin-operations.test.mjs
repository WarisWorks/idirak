import assert from "node:assert/strict";
import fs from "node:fs";
import test from "node:test";
import { loadAdmin } from "./lib/load-admin.mjs";

const ops = await loadAdmin("operations");
const { GitHubClient, GitHubError } = await loadAdmin("github");

const read = (path) => fs.readFileSync(new URL(`../${path}`, import.meta.url), "utf8");
const WEBP = Buffer.concat([Buffer.from("RIFF"), Buffer.alloc(4), Buffer.from("WEBPVP8 "), Buffer.alloc(16)]);

/** An in-memory repository with the GitHubClient methods operations.ts uses. */
function fakeRepo(seed = {}) {
  const files = new Map(Object.entries(seed));
  const commits = [];
  return {
    files,
    commits,
    async readFile(path) {
      const value = files.get(path);
      return value === undefined ? null : Buffer.isBuffer(value) ? value.toString("latin1") : value;
    },
    async listDir(dir) {
      return [...files.keys()]
        .filter((path) => path.startsWith(`${dir}/`) && !path.slice(dir.length + 1).includes("/"))
        .map((path) => ({ name: path.slice(dir.length + 1), sha: "x" }));
    },
    async commit(message, build) {
      const changes = await build((path) => this.readFile(path), "head");
      for (const change of changes) {
        if (change.content === null) files.delete(change.path);
        else files.set(change.path, change.content);
      }
      commits.push({ message, paths: changes.map((change) => change.path) });
      return { sha: `sha${commits.length}`, url: `https://github.com/c/${commits.length}` };
    },
  };
}

function siteRepo() {
  return fakeRepo({
    "public/articles/index.json": read("public/articles/index.json"),
    "public/llms.txt": read("public/llms.txt"),
    "content/articles/ai-agents.json": read("content/articles/ai-agents.json"),
    "content/news/2026-11-13-nvidia-jensen-huang-resigns.md": read("content/news/2026-11-13-nvidia-jensen-huang-resigns.md"),
  });
}

const news = {
  slug: "admin-test",
  title: "سىناق خەۋەر",
  titleEn: "Test news",
  date: "2026-11-14",
  category: "ai",
  summary: "قىسقىچە",
  summaryEn: "",
  sources: [" https://example.com/source "],
  body: "ئابزاس",
};

test("news: draft, then publish moves it into content/news and removes the draft", async () => {
  const repo = siteRepo();
  const draft = await ops.saveNews(repo, { post: news, mode: "draft" });
  assert.equal(draft.draftFile, "2026-11-14-admin-test.md");
  assert.ok(repo.files.has("content/drafts/news/2026-11-14-admin-test.md"));
  assert.equal(repo.files.has("content/news/2026-11-14-admin-test.md"), false);

  const published = await ops.saveNews(repo, { post: news, mode: "publish", draftFile: draft.draftFile });
  assert.equal(published.liveUrl, "https://www.idirak.com/news/2026-11-14-admin-test");
  assert.deepEqual(published.indexNowUrls, [published.liveUrl, "https://www.idirak.com/news"]);
  assert.equal(repo.files.has("content/drafts/news/2026-11-14-admin-test.md"), false);
  assert.match(repo.files.get("content/news/2026-11-14-admin-test.md"), /^---\ntitle: "سىناق خەۋەر"\ntitleEn: "Test news"\n/);
  assert.match(repo.files.get("content/news/2026-11-14-admin-test.md"), /\n {2}- https:\/\/example\.com\/source\n/);
  assert.match(repo.commits.at(-1).message, /^News: Test news/);
});

test("news: drafts may be incomplete, published posts may not", async () => {
  const repo = siteRepo();
  await ops.saveNews(repo, { post: { ...news, title: "", sources: [] }, mode: "draft" });
  await assert.rejects(ops.saveNews(repo, { post: { ...news, title: "", sources: [] }, mode: "publish" }), (error) => error.problems.length === 2);
});

test("news: a published URL can neither be taken twice nor renamed", async () => {
  const repo = siteRepo();
  const existing = { ...news, slug: "nvidia-jensen-huang-resigns", date: "2026-11-13" };
  await assert.rejects(ops.saveNews(repo, { post: existing, mode: "publish" }), /already published/);
  await assert.rejects(
    ops.saveNews(repo, { post: { ...existing, slug: "renamed" }, mode: "publish", publishedFile: "2026-11-13-nvidia-jensen-huang-resigns.md" }),
    /cannot change/,
  );
});

test("news: editing a published post round-trips it and detects a clash", async () => {
  const repo = siteRepo();
  const file = "2026-11-13-nvidia-jensen-huang-resigns.md";
  const { post, raw } = await ops.readNews(repo, file, false);
  await ops.saveNews(repo, { post, mode: "publish", publishedFile: file, baseRaw: raw });
  assert.equal(repo.files.get(`content/news/${file}`), raw);
  await assert.rejects(
    ops.saveNews(repo, { post, mode: "publish", publishedFile: file, baseRaw: `${raw}x` }),
    /changed this post/,
  );
});

const article = {
  meta: {
    id: "admin-test-article",
    title: { uy: "سىناق ماقالە", en: "Admin test article" },
    description: { uy: "چۈشەندۈرۈش", en: "Admin test description" },
    category: { uy: "سۈنئىي ئىدراك", en: "AI" },
    icon: "brain",
    date: "2026-11-14",
    image: "",
    keywords: ["سىناق", " test "],
    showEnglishTitle: true,
    updatedAt: "2026-11-14",
  },
  body: "## بۆلەك\nئابزاس\n- تۈر\n[OpenAI](https://openai.com/)",
  faq: [{ question: "سوئال؟", answer: "جاۋاب." }, { question: "", answer: "" }],
};

test("article: publishing a new one writes index, content, image and llms.txt in one commit", async () => {
  const repo = siteRepo();
  const draft = await ops.saveArticle(repo, { ...article, mode: "draft", isPublished: false, imageBase64: WEBP.toString("base64") });
  assert.equal(draft.draftFile, "admin-test-article.json");
  assert.equal(repo.files.has("public/articles/images/admin-test-article-art.webp"), false);
  assert.deepEqual(repo.commits.at(-1).paths, ["content/drafts/articles/admin-test-article.json"]);
  const loaded = await ops.readArticle(repo, article.meta.id, true);
  assert.equal(loaded.isPublished, false);
  assert.equal(loaded.imageBase64, WEBP.toString("base64"));
  const before = JSON.parse(read("public/articles/index.json")).length;

  const result = await ops.saveArticle(repo, { ...loaded, mode: "publish" });
  assert.equal(result.liveUrl, "https://www.idirak.com/articles/admin-test-article");
  assert.deepEqual(repo.commits.at(-1).paths.sort(), [
    "content/articles/admin-test-article.json",
    "content/drafts/articles/admin-test-article.json",
    "public/articles/images/admin-test-article-art.webp",
    "public/articles/index.json",
    "public/llms.txt",
  ]);
  const index = JSON.parse(repo.files.get("public/articles/index.json"));
  assert.equal(index.length, before + 1);
  assert.equal(index[0].id, "admin-test-article");
  assert.deepEqual(repo.files.get("public/articles/images/admin-test-article-art.webp"), WEBP);
  assert.deepEqual(index[0].keywords, ["سىناق", "test"]);
  const content = JSON.parse(repo.files.get("content/articles/admin-test-article.json"));
  assert.deepEqual(content.blocks, [
    { type: "heading", text: "بۆلەك", level: 2 },
    { type: "paragraph", text: "ئابزاس" },
    { type: "list-item", text: "تۈر" },
    { type: "link", text: "OpenAI", href: "https://openai.com/" },
  ]);
  assert.deepEqual(content.faq, [{ question: "سوئال؟", answer: "جاۋاب." }]);
  assert.match(repo.files.get("public/llms.txt"), new RegExp(`## Articles \\(${before + 1}\\)\\n\\n- \\[Admin test article\\]`));

  await assert.rejects(ops.saveArticle(repo, { ...article, meta: { ...article.meta, image: "/articles/images/x.webp" }, mode: "publish", isPublished: false }), /already exists/);
});

test("article: re-saving a published article unchanged changes no file", async () => {
  const repo = siteRepo();
  const loaded = await ops.readArticle(repo, "ai-agents", false);
  await ops.saveArticle(repo, { ...loaded, mode: "publish" });
  assert.equal(repo.files.get("content/articles/ai-agents.json"), read("content/articles/ai-agents.json"));
  assert.equal(repo.files.get("public/articles/index.json"), read("public/articles/index.json"));
  assert.equal(repo.files.get("public/llms.txt"), read("public/llms.txt"));
});

test("article: replacement draft cover never changes published files, survives reopening, and is deleted with the draft", async () => {
  const repo = siteRepo();
  const loaded = await ops.readArticle(repo, "ai-agents", false);
  const coverPath = `public${loaded.meta.image}`;
  repo.files.set(coverPath, Buffer.from("published cover"));
  const published = new Map(repo.files);
  await ops.saveArticle(repo, { ...loaded, mode: "draft", imageBase64: WEBP.toString("base64") });
  for (const [path, value] of published) assert.deepEqual(repo.files.get(path), value, path);
  const reopened = await ops.readArticle(repo, "ai-agents", true);
  assert.equal(reopened.imageBase64, WEBP.toString("base64"));
  assert.equal(reopened.baseRaw, loaded.baseRaw);
  assert.deepEqual(reopened.baseMeta, loaded.baseMeta);
  // A body-only draft save must retain its previously uploaded cover.
  const resaved = await ops.saveArticle(repo, { ...reopened, imageBase64: undefined, mode: "draft" });
  assert.equal(resaved.imageBase64, reopened.imageBase64);
  assert.equal((await ops.readArticle(repo, "ai-agents", true)).imageBase64, reopened.imageBase64);
  await ops.deleteDraft(repo, "article", "ai-agents.json");
  assert.deepEqual(repo.files, published);
});

test("article: a reopened published draft promotes its cover atomically with publication", async () => {
  const repo = siteRepo();
  const loaded = await ops.readArticle(repo, "ai-agents", false);
  repo.files.set(`public${loaded.meta.image}`, Buffer.from("old cover"));
  await ops.saveArticle(repo, { ...loaded, mode: "draft", imageBase64: WEBP.toString("base64") });
  await ops.saveArticle(repo, { ...await ops.readArticle(repo, "ai-agents", true), mode: "publish" });
  assert.deepEqual(repo.files.get(`public${loaded.meta.image}`), WEBP);
  assert.equal(repo.files.has("content/drafts/articles/ai-agents.json"), false);
  assert.ok(repo.commits.at(-1).paths.includes(`public${loaded.meta.image}`));
});

test("article: deleting a never-published draft also removes its cover", async () => {
  const repo = siteRepo();
  const before = new Map(repo.files);
  await ops.saveArticle(repo, { ...article, mode: "draft", isPublished: false, imageBase64: WEBP.toString("base64") });
  await ops.deleteDraft(repo, "article", `${article.meta.id}.json`);
  assert.deepEqual(repo.files, before);
});

function changeMetadata(repo, id, update) {
  const index = JSON.parse(repo.files.get(ops.INDEX_PATH));
  const entry = index.find((item) => item.id === id);
  Object.assign(entry, update);
  repo.files.set(ops.INDEX_PATH, `${JSON.stringify(index, null, 2)}\n`);
}

test("article: metadata-only changes require reload and leave the repository untouched", async () => {
  const repo = siteRepo();
  const loaded = await ops.readArticle(repo, "ai-agents", false);
  changeMetadata(repo, "ai-agents", { description: { ...loaded.meta.description, en: "Newer description" } });
  const before = new Map(repo.files);
  await assert.rejects(ops.saveArticle(repo, { ...loaded, mode: "publish" }), /changed this article/);
  assert.deepEqual(repo.files, before);
  assert.equal(repo.commits.length, 0);
});

test("article: other articles' metadata can change without a false conflict", async () => {
  const repo = siteRepo();
  const loaded = await ops.readArticle(repo, "ai-agents", false);
  const other = JSON.parse(repo.files.get(ops.INDEX_PATH)).find((entry) => entry.id !== "ai-agents");
  changeMetadata(repo, other.id, { icon: "code" });
  await ops.saveArticle(repo, { ...loaded, body: `${loaded.body}\nA new paragraph.`, mode: "publish" });
  assert.equal(JSON.parse(repo.files.get(ops.INDEX_PATH)).find((entry) => entry.id === other.id).icon, "code");
});

test("article: reopening a stale draft retains the original metadata and body baselines", async () => {
  for (const field of ["metadata", "body"]) {
    const repo = siteRepo();
    const loaded = await ops.readArticle(repo, "ai-agents", false);
    await ops.saveArticle(repo, { ...loaded, mode: "draft" });
    if (field === "metadata") changeMetadata(repo, "ai-agents", { icon: "code" });
    else repo.files.set("content/articles/ai-agents.json", `${loaded.baseRaw} `);
    const reopened = await ops.readArticle(repo, "ai-agents", true);
    assert.deepEqual(reopened.baseMeta, loaded.baseMeta);
    assert.equal(reopened.baseRaw, loaded.baseRaw);
    await assert.rejects(ops.saveArticle(repo, { ...reopened, mode: "publish" }), /changed this article/);
    assert.equal(repo.commits.length, 1);
  }
});

test("article: a retry rechecks metadata against the new repository tip", async () => {
  const repo = siteRepo();
  const loaded = await ops.readArticle(repo, "ai-agents", false);
  const commit = repo.commit;
  repo.commit = async function (message, build) {
    await build((path) => this.readFile(path), "head0");
    changeMetadata(this, "ai-agents", { icon: "code" });
    return commit.call(this, message, build);
  };
  await assert.rejects(ops.saveArticle(repo, { ...loaded, mode: "publish" }), /changed this article/);
  assert.equal(repo.commits.length, 0);
});

test("article: exact saved baselines protect successive publishes in an open editor", async () => {
  const repo = siteRepo();
  const loaded = await ops.readArticle(repo, "ai-agents", false);
  const first = await ops.saveArticle(repo, { ...loaded, body: `${loaded.body}\nFirst edit.`, mode: "publish" });
  const next = { ...loaded, meta: first.baseMeta, baseMeta: first.baseMeta, baseRaw: first.baseRaw, body: `${loaded.body}\nSecond edit.`, mode: "publish" };
  await ops.saveArticle(repo, next);
  await assert.rejects(ops.saveArticle(repo, next), /changed this article/);
});

test("article: missing baselines and legacy published drafts require a fresh published edit", async () => {
  const repo = siteRepo();
  const loaded = await ops.readArticle(repo, "ai-agents", false);
  for (const missing of [{ baseRaw: undefined }, { baseMeta: undefined }]) {
    await assert.rejects(ops.saveArticle(repo, { ...loaded, ...missing, mode: "publish" }), /Reload the published article/);
  }
  repo.files.set("content/drafts/articles/ai-agents.json", JSON.stringify({ meta: loaded.meta, blocks: [], faq: [] }));
  const legacy = await ops.readArticle(repo, "ai-agents", true);
  await assert.rejects(ops.saveArticle(repo, { ...legacy, body: loaded.body, mode: "publish" }), /Reload the published article/);
  assert.equal(repo.commits.length, 0);
});

test("article: all published articles round-trip through complete save operations byte for byte", async () => {
  const repo = siteRepo();
  const index = JSON.parse(repo.files.get(ops.INDEX_PATH));
  for (const { id } of index) repo.files.set(`content/articles/${id}.json`, read(`content/articles/${id}.json`));
  const before = new Map(repo.files);
  for (const { id } of index) await ops.saveArticle(repo, { ...await ops.readArticle(repo, id, false), mode: "publish" });
  assert.equal(index.length, 65);
  assert.deepEqual(repo.files, before);
});

test("article: invalid input is refused before anything is committed", async () => {
  const repo = siteRepo();
  await assert.rejects(ops.saveArticle(repo, { ...article, mode: "publish", isPublished: false }), /fix these fields/);
  await assert.rejects(ops.saveArticle(repo, { ...article, body: "```\nopen", mode: "draft", isPublished: false }), /could not be read/);
  await assert.rejects(ops.saveArticle(repo, { ...article, imageBase64: Buffer.from("not an image").toString("base64"), mode: "draft", isPublished: false }), /WebP/);
  assert.equal(repo.commits.length, 0);
});

test("drafts can be deleted, other paths cannot", async () => {
  const repo = siteRepo();
  await ops.saveNews(repo, { post: news, mode: "draft" });
  await ops.deleteDraft(repo, "news", "2026-11-14-admin-test.md");
  assert.equal(repo.files.has("content/drafts/news/2026-11-14-admin-test.md"), false);
  await assert.rejects(ops.deleteDraft(repo, "news", "../news/2026-11-13-nvidia-jensen-huang-resigns.md"), /Unknown draft/);
  await assert.rejects(ops.deleteDraft(repo, "article", "../../public/articles/index.json"), /Unknown draft/);
});

test("GitHub client commits several files at once and retries when the branch moved", async () => {
  const calls = [];
  let refUpdates = 0;
  const fakeFetch = async (url, init = {}) => {
    const method = init.method ?? "GET";
    calls.push(`${method} ${url.replace("https://api.github.com/repos/WarisWorks/idirak", "")}`);
    const ok = (body) => new Response(JSON.stringify(body), { status: 200 });
    if (url.endsWith("/git/ref/heads/main")) return ok({ object: { sha: `head${refUpdates}` } });
    if (url.includes("/git/commits/head")) return ok({ tree: { sha: "tree" } });
    if (url.endsWith("/git/blobs")) return ok({ sha: "blob" });
    if (url.endsWith("/git/trees")) return ok({ sha: "newtree" });
    if (url.endsWith("/git/commits")) return ok({ sha: "commit", html_url: "https://github.com/commit" });
    if (url.endsWith("/git/refs/heads/main")) {
      refUpdates += 1;
      return refUpdates === 1
        ? new Response(JSON.stringify({ message: "Update is not a fast forward" }), { status: 422 })
        : ok({});
    }
    if (url.includes("/contents/")) return new Response("file text", { status: 200 });
    return new Response("{}", { status: 404 });
  };
  const client = new GitHubClient("token", { owner: "WarisWorks", repo: "idirak", branch: "main" }, fakeFetch);
  const heads = [];
  const result = await client.commit("msg", async (readFile, head) => {
    heads.push(head);
    assert.equal(await readFile("a.txt"), "file text");
    return [
      { path: "a.txt", content: "new" },
      { path: "gone.txt", content: null },
    ];
  });
  assert.equal(result.sha, "commit");
  assert.deepEqual(heads, ["head0", "head1"]);
  assert.equal(calls.filter((call) => call.endsWith("/git/blobs")).length, 2);
  const notFound = new GitHubClient("t", { owner: "WarisWorks", repo: "idirak", branch: "main" }, async () => new Response("{}", { status: 404 }));
  assert.equal(await notFound.readFile("missing.md"), null);
  await assert.rejects(notFound.headSha(), GitHubError);
});
