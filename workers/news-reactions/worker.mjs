/**
 * Reactions API for the /news posts on idirak.com.
 *
 * A Cloudflare Worker backed by a D1 (SQLite) database. Deployed as
 * `idirak-news-reactions`; see README.md beside this file. The browser calls
 * it directly, so the visitor's real IP is available for rate limiting.
 *
 *   GET  /reactions?slugs=a,b,c  → { counts: { [slug]: { like, love, fire, idea } } }
 *   POST /reactions  { slug, emoji, visitor, action: "add" | "remove" }
 *                                → { ok, slug, emoji, reacted, counts: { like, … } }
 *
 * One reaction per visitor per emoji per post: `visitor` is a random id the
 * browser keeps in localStorage, stored only as a salted SHA-256 hash, and the
 * (slug, emoji, visitor) primary key makes a repeat a no-op. Writes are also
 * limited per IP (hashed) per time window.
 *
 * Bindings: DB (D1), HASH_SALT (secret). No other configuration.
 */

export const EMOJIS = ["like", "love", "fire", "idea"];
export const SLUG_PATTERN = /^\d{4}-\d{2}-\d{2}-[a-z0-9]+(?:-[a-z0-9]+)*$/;
const VISITOR_PATTERN = /^[A-Za-z0-9-]{16,64}$/;
export const MAX_SLUGS_PER_READ = 60;
export const RATE_LIMIT = { windowSeconds: 600, maxWrites: 40 };

export const SCHEMA = [
  `CREATE TABLE IF NOT EXISTS reactions (
    slug TEXT NOT NULL,
    emoji TEXT NOT NULL,
    visitor TEXT NOT NULL,
    created_at INTEGER NOT NULL,
    PRIMARY KEY (slug, emoji, visitor)
  )`,
  `CREATE TABLE IF NOT EXISTS rate_limits (
    ip TEXT NOT NULL,
    window INTEGER NOT NULL,
    hits INTEGER NOT NULL,
    PRIMARY KEY (ip, window)
  )`,
];

const ALLOWED_ORIGINS = new Set([
  "https://www.idirak.com",
  "https://idirak.com",
  "http://localhost:3000",
  "http://127.0.0.1:3000",
]);
const PREVIEW_ORIGIN = /^https:\/\/idirak-[a-z0-9-]+-warisworks-projects\.vercel\.app$/;

function corsHeaders(request) {
  const origin = request.headers.get("Origin") ?? "";
  const allowed = ALLOWED_ORIGINS.has(origin) || PREVIEW_ORIGIN.test(origin);
  return {
    "Access-Control-Allow-Origin": allowed ? origin : "https://www.idirak.com",
    "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type",
    "Access-Control-Max-Age": "86400",
    Vary: "Origin",
  };
}

function json(request, body, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "no-store",
      ...corsHeaders(request),
    },
  });
}

async function sha256(text) {
  const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(text));
  return [...new Uint8Array(digest)].map((byte) => byte.toString(16).padStart(2, "0")).join("");
}

function emptyCounts() {
  return Object.fromEntries(EMOJIS.map((emoji) => [emoji, 0]));
}

export async function readCounts(db, slugs) {
  const counts = Object.fromEntries(slugs.map((slug) => [slug, emptyCounts()]));
  if (!slugs.length) return counts;
  const placeholders = slugs.map(() => "?").join(", ");
  const { results } = await db
    .prepare(
      `SELECT slug, emoji, COUNT(*) AS n FROM reactions WHERE slug IN (${placeholders}) GROUP BY slug, emoji`,
    )
    .bind(...slugs)
    .all();
  for (const row of results ?? []) {
    if (counts[row.slug] && EMOJIS.includes(row.emoji)) counts[row.slug][row.emoji] = Number(row.n);
  }
  return counts;
}

/** Returns true when the IP is still within its write budget (and records the hit). */
async function allowWrite(db, ipHash, now) {
  const window = Math.floor(now / 1000 / RATE_LIMIT.windowSeconds);
  const row = await db
    .prepare(
      `INSERT INTO rate_limits (ip, window, hits) VALUES (?, ?, 1)
       ON CONFLICT (ip, window) DO UPDATE SET hits = hits + 1
       RETURNING hits`,
    )
    .bind(ipHash, window)
    .first();
  // Old windows are useless; drop them now and then.
  if (Math.random() < 0.05) {
    await db.prepare("DELETE FROM rate_limits WHERE window < ?").bind(window - 1).run();
  }
  return Number(row?.hits ?? 0) <= RATE_LIMIT.maxWrites;
}

async function handleRead(request, db) {
  const url = new URL(request.url);
  const slugs = [
    ...new Set(
      (url.searchParams.get("slugs") ?? "")
        .split(",")
        .map((slug) => slug.trim())
        .filter(Boolean),
    ),
  ];
  if (!slugs.length || slugs.length > MAX_SLUGS_PER_READ || !slugs.every((slug) => SLUG_PATTERN.test(slug))) {
    return json(request, { ok: false, error: "invalid_slugs" }, 400);
  }
  return json(request, { ok: true, counts: await readCounts(db, slugs) });
}

async function handleWrite(request, env, now) {
  let body;
  try {
    body = await request.json();
  } catch {
    return json(request, { ok: false, error: "invalid_json" }, 400);
  }
  const { slug, emoji, visitor } = body ?? {};
  const action = body?.action ?? "add";
  if (
    typeof slug !== "string" ||
    !SLUG_PATTERN.test(slug) ||
    !EMOJIS.includes(emoji) ||
    typeof visitor !== "string" ||
    !VISITOR_PATTERN.test(visitor) ||
    (action !== "add" && action !== "remove")
  ) {
    return json(request, { ok: false, error: "invalid_request" }, 400);
  }

  const salt = env.HASH_SALT ?? "";
  const ip = request.headers.get("CF-Connecting-IP") ?? "unknown";
  if (!(await allowWrite(env.DB, await sha256(`ip:${salt}:${ip}`), now))) {
    return json(request, { ok: false, error: "rate_limited" }, 429);
  }

  const visitorHash = await sha256(`visitor:${salt}:${visitor}`);
  if (action === "add") {
    await env.DB
      .prepare("INSERT OR IGNORE INTO reactions (slug, emoji, visitor, created_at) VALUES (?, ?, ?, ?)")
      .bind(slug, emoji, visitorHash, Math.floor(now / 1000))
      .run();
  } else {
    await env.DB
      .prepare("DELETE FROM reactions WHERE slug = ? AND emoji = ? AND visitor = ?")
      .bind(slug, emoji, visitorHash)
      .run();
  }

  const counts = (await readCounts(env.DB, [slug]))[slug];
  return json(request, { ok: true, slug, emoji, reacted: action === "add", counts });
}

export async function handle(request, env, now = Date.now()) {
  const url = new URL(request.url);
  if (request.method === "OPTIONS") {
    return new Response(null, { status: 204, headers: corsHeaders(request) });
  }
  if (url.pathname === "/" || url.pathname === "/health") {
    return json(request, { ok: true, service: "idirak-news-reactions" });
  }
  if (url.pathname !== "/reactions") return json(request, { ok: false, error: "not_found" }, 404);
  try {
    if (request.method === "GET") return await handleRead(request, env.DB);
    if (request.method === "POST") return await handleWrite(request, env, now);
    return json(request, { ok: false, error: "method_not_allowed" }, 405);
  } catch (error) {
    console.error(error);
    return json(request, { ok: false, error: "server_error" }, 500);
  }
}

const worker = {
  fetch(request, env) {
    return handle(request, env);
  },
};

export default worker;
