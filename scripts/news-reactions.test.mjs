import test from "node:test";
import assert from "node:assert/strict";
import { DatabaseSync } from "node:sqlite";
import {
  EMOJIS,
  RATE_LIMIT,
  SCHEMA,
  handle,
} from "../workers/news-reactions/worker.mjs";

/** The slice of Cloudflare D1's API the Worker uses, over in-memory SQLite. */
function fakeD1() {
  const sqlite = new DatabaseSync(":memory:");
  for (const statement of SCHEMA) sqlite.exec(statement);
  return {
    sqlite,
    prepare(sql) {
      let values = [];
      const statement = {
        bind(...args) {
          values = args;
          return statement;
        },
        async first() {
          return sqlite.prepare(sql).get(...values) ?? null;
        },
        async all() {
          return { results: sqlite.prepare(sql).all(...values) };
        },
        async run() {
          const info = sqlite.prepare(sql).run(...values);
          return { meta: { changes: Number(info.changes) } };
        },
      };
      return statement;
    },
  };
}

const SLUG = "2026-10-22-php-critical-rce-security-release";
const VISITOR = "test-visitor-0123456789abcdef";
const ORIGIN = "https://www.idirak.com";

function env() {
  return { DB: fakeD1(), HASH_SALT: "test-salt" };
}

function post(body, { ip = "203.0.113.7", origin = ORIGIN } = {}) {
  return new Request("https://reactions.test/reactions", {
    method: "POST",
    headers: { "Content-Type": "application/json", Origin: origin, "CF-Connecting-IP": ip },
    body: typeof body === "string" ? body : JSON.stringify(body),
  });
}

function get(query, origin = ORIGIN) {
  return new Request(`https://reactions.test/reactions?${query}`, { headers: { Origin: origin } });
}

test("a reaction increments once per visitor and emoji, and can be removed", async () => {
  const e = env();
  let res = await handle(post({ slug: SLUG, emoji: "like", visitor: VISITOR }), e);
  assert.equal(res.status, 200);
  let body = await res.json();
  assert.equal(body.counts.like, 1);
  assert.equal(body.reacted, true);

  // Repeating the same reaction is a no-op.
  body = await (await handle(post({ slug: SLUG, emoji: "like", visitor: VISITOR }), e)).json();
  assert.equal(body.counts.like, 1);

  // A different visitor and a different emoji both count.
  await handle(post({ slug: SLUG, emoji: "like", visitor: `${VISITOR}-2` }), e);
  body = await (await handle(post({ slug: SLUG, emoji: "fire", visitor: VISITOR }), e)).json();
  assert.deepEqual(body.counts, { like: 2, love: 0, fire: 1, idea: 0 });

  body = await (
    await handle(post({ slug: SLUG, emoji: "like", visitor: VISITOR, action: "remove" }), e)
  ).json();
  assert.equal(body.counts.like, 1);
  assert.equal(body.reacted, false);

  // The visitor id is never stored in the clear.
  const rows = e.DB.sqlite.prepare("SELECT visitor FROM reactions").all();
  assert.ok(rows.every((row) => row.visitor !== VISITOR && /^[0-9a-f]{64}$/.test(row.visitor)));
});

test("counts for several posts are read in one request", async () => {
  const e = env();
  await handle(post({ slug: SLUG, emoji: "love", visitor: VISITOR }), e);
  const res = await handle(get(`slugs=${SLUG},2026-10-23-other-post`), e);
  assert.equal(res.status, 200);
  assert.equal(res.headers.get("Access-Control-Allow-Origin"), ORIGIN);
  const body = await res.json();
  assert.equal(body.counts[SLUG].love, 1);
  assert.deepEqual(Object.keys(body.counts["2026-10-23-other-post"]), EMOJIS);
});

test("invalid input is rejected", async () => {
  const e = env();
  for (const bad of [
    { slug: "../etc", emoji: "like", visitor: VISITOR },
    { slug: SLUG, emoji: "poop", visitor: VISITOR },
    { slug: SLUG, emoji: "like", visitor: "short" },
    { slug: SLUG, emoji: "like", visitor: VISITOR, action: "set" },
  ]) {
    assert.equal((await handle(post(bad), e)).status, 400, JSON.stringify(bad));
  }
  assert.equal((await handle(post("not json"), e)).status, 400);
  assert.equal((await handle(get("slugs="), e)).status, 400);
  assert.equal((await handle(get("slugs=Bad Slug"), e)).status, 400);
  assert.equal((await handle(new Request("https://reactions.test/other"), e)).status, 404);
});

test("writes are rate limited per IP", async () => {
  const e = env();
  const now = Date.UTC(2026, 9, 22, 5, 0, 0);
  for (let i = 0; i < RATE_LIMIT.maxWrites; i += 1) {
    const res = await handle(post({ slug: SLUG, emoji: "idea", visitor: `${VISITOR}-${i}` }), e, now);
    assert.equal(res.status, 200);
  }
  const blocked = await handle(post({ slug: SLUG, emoji: "idea", visitor: `${VISITOR}-x` }), e, now);
  assert.equal(blocked.status, 429);
  // Another IP is unaffected, and the budget resets in the next window.
  const other = await handle(post({ slug: SLUG, emoji: "idea", visitor: `${VISITOR}-y` }, { ip: "198.51.100.1" }), e, now);
  assert.equal(other.status, 200);
  const later = now + RATE_LIMIT.windowSeconds * 1000;
  assert.equal((await handle(post({ slug: SLUG, emoji: "idea", visitor: `${VISITOR}-z` }), e, later)).status, 200);
});

test("CORS answers only the site's own origins", async () => {
  const e = env();
  const preflight = await handle(
    new Request("https://reactions.test/reactions", { method: "OPTIONS", headers: { Origin: "https://evil.example" } }),
    e,
  );
  assert.equal(preflight.status, 204);
  assert.equal(preflight.headers.get("Access-Control-Allow-Origin"), "https://www.idirak.com");
  const preview = await handle(get(`slugs=${SLUG}`, "https://idirak-git-main-warisworks-projects.vercel.app"), e);
  assert.equal(preview.headers.get("Access-Control-Allow-Origin"), "https://idirak-git-main-warisworks-projects.vercel.app");
});
