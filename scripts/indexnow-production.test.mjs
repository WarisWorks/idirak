import test from "node:test";
import assert from "node:assert/strict";
import { changedArticleMetadata, changedUrls, isProductionSuccess, previousProductionSha, submitBatch, verifyKey } from "./indexnow-production.mjs";

const SHA1 = "1".repeat(40), SHA2 = "2".repeat(40);
const event = {
  sender: { login: "vercel[bot]" }, repository: { full_name: "WarisWorks/idirak" },
  deployment: { id: 10, sha: SHA2, environment: "Production", creator: { login: "vercel[bot]" } },
  deployment_status: { id: 100, state: "success", created_at: "2026-11-27T10:00:00Z" },
};

test("accepts only Vercel production success events from this repository", () => {
  assert.equal(isProductionSuccess(event), true);
  for (const changed of [
    { ...event, deployment: { ...event.deployment, environment: "Preview" } },
    { ...event, deployment_status: { ...event.deployment_status, state: "failure" } },
    { ...event, sender: { login: "someone" } },
    { ...event, repository: { full_name: "other/repo" } },
  ]) assert.equal(isProductionSuccess(changed), false);
});

test("selects the most recent earlier successful production deployment", async () => {
  const prior = { id: 9, sha: SHA1, environment: "Production", creator: { login: "vercel[bot]" } };
  const failed = { id: 8, sha: "3".repeat(40), environment: "Production", creator: { login: "vercel[bot]" } };
  const api = async (route) => {
    if (route.includes("?environment=")) return [event.deployment, failed, prior];
    if (route.includes("/9/")) return [{ state: "success", created_at: "2026-11-27T09:00:00Z" }];
    if (route.includes("/8/")) return [{ state: "failure", created_at: "2026-11-27T09:30:00Z" }];
    throw new Error("unexpected API call");
  };
  assert.equal(await previousProductionSha(event, api), SHA1);
  await assert.rejects(() => previousProductionSha(event, async () => []), /No earlier successful/);
});

test("maps new, updated and deleted article metadata without submitting unrelated IDs", () => {
  const before = [{ id: "keep", title: "Same" }, { id: "changed", title: "Old" }, { id: "deleted", title: "Gone" }];
  const after = [{ id: "keep", title: "Same" }, { id: "changed", title: "New" }, { id: "new", title: "New" }];
  assert.deepEqual(changedArticleMetadata(before, after).sort(), ["changed", "deleted", "new"].map((id) => `https://www.idirak.com/articles/${id}`).sort());
  assert.throws(() => changedArticleMetadata([], [{ id: "../../bad" }]), /Invalid article ID/);
  const runGit = (args) => args[0] === "diff" ? "public/articles/index.json\ncontent/news/2026-11-27-example.md" : JSON.stringify(args[1].startsWith(SHA1) ? before : after);
  assert.deepEqual(changedUrls(SHA1, SHA2, { runGit }), [
    "https://www.idirak.com/articles", "https://www.idirak.com/articles/changed", "https://www.idirak.com/articles/deleted", "https://www.idirak.com/articles/new",
    "https://www.idirak.com/news", "https://www.idirak.com/news/2026-11-27-example",
  ]);
  assert.deepEqual(changedUrls(SHA1, SHA1, { runGit }), []);
});

test("refuses a missing, incorrect or non-text production ownership file", async () => {
  const response = (status, type, text) => async () => ({ ok: status === 200, headers: { get: () => type }, text: async () => text });
  await verifyKey("test-key", response(200, "text/plain; charset=utf-8", "test-key\n"));
  await assert.rejects(() => verifyKey("test-key", response(200, "text/html", "test-key")), /ownership file/);
  await assert.rejects(() => verifyKey("test-key", response(200, "text/plain", "different")), /ownership file/);
  await assert.rejects(() => verifyKey("test-key", response(404, "text/plain", "")), /ownership file/);
});

test("honors a short rate-limit retry once and never retries a long delay early", async () => {
  let attempts = 0;
  const delays = [];
  const submit = async () => ++attempts === 1 ? { status: 429, retryAfter: "5", ok: false } : { status: 202, ok: true };
  const result = await submitBatch(["https://www.idirak.com/news"], "test-key", { submit, wait: async (ms) => delays.push(ms) });
  assert.equal(result.status, 202);
  assert.equal(attempts, 2);
  assert.deepEqual(delays, [5000]);
  attempts = 0;
  const longLimit = async () => { attempts++; return { status: 429, retryAfter: "600", ok: false }; };
  assert.equal((await submitBatch([], "test-key", { submit: longLimit, wait: async () => assert.fail("must not retry") })).status, 429);
  assert.equal(attempts, 1);
});
