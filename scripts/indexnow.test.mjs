import test from "node:test";
import assert from "node:assert/strict";
import { urlsFromChangedFiles, submitIndexNow } from "./indexnow.mjs";

test("urlsFromChangedFiles maps news and article paths", () => {
  const urls = urlsFromChangedFiles([
    "content/news/2026-10-27-openai-gpt-6-1-terra.md",
    "content/news/README.md",
    "public/articles/uyghur-ai-glossary/index.json",
    "content/articles/sample-article.json",
    "public/articles/images/sample-article-art.webp",
    "public/articles/index.json",
    "lib/news.ts",
  ]);
  assert.deepEqual(urls, [
    "https://www.idirak.com/articles",
    "https://www.idirak.com/articles/sample-article",
    "https://www.idirak.com/articles/uyghur-ai-glossary",
    "https://www.idirak.com/news",
    "https://www.idirak.com/news/2026-10-27-openai-gpt-6-1-terra",
  ]);
});

test("submitIndexNow posts the IndexNow payload", async () => {
  const calls = [];
  const result = await submitIndexNow(
    ["https://www.idirak.com/news/2026-10-27-openai-gpt-6-1-terra"],
    {
      key: "bf86ee3c46398ce8ddfb91f0a584459b",
      fetchImpl: async (url, init) => {
        calls.push({ url, init });
        return {
          ok: true,
          status: 200,
          text: async () => "",
        };
      },
    },
  );
  assert.equal(result.ok, true);
  assert.equal(result.status, 200);
  assert.equal(calls.length, 1);
  assert.equal(calls[0].url, "https://api.indexnow.org/indexnow");
  const body = JSON.parse(calls[0].init.body);
  assert.equal(body.host, "www.idirak.com");
  assert.equal(
    body.keyLocation,
    "https://www.idirak.com/bf86ee3c46398ce8ddfb91f0a584459b.txt",
  );
  assert.deepEqual(body.urlList, [
    "https://www.idirak.com/news/2026-10-27-openai-gpt-6-1-terra",
  ]);
});

test("submitIndexNow dry-run does not fetch", async () => {
  const result = await submitIndexNow(["https://www.idirak.com/news"], {
    key: "abc",
    dryRun: true,
    fetchImpl: async () => {
      throw new Error("should not fetch");
    },
  });
  assert.equal(result.dryRun, true);
  assert.equal(result.payload.urlList.length, 1);
});
