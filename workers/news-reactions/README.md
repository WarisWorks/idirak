# idirak-news-reactions (Cloudflare Worker)

Stores the emoji reactions (👍 ❤️ 🔥 💡) for the posts under `/news`.

- Worker: `idirak-news-reactions` on the Warisruzi Cloudflare account, served at
  `https://idirak-news-reactions.warisruzi.workers.dev`.
- Storage: D1 database `idirak-news-reactions`, table `reactions`
  (`slug`, `emoji`, salted `visitor` hash, `created_at`) and `rate_limits`.
  The schema is `SCHEMA` in `worker.mjs`.
- Bindings: `DB` (D1) and the secret `HASH_SALT`.
- The site reads the URL from `lib/news-reactions.ts`
  (`NEXT_PUBLIC_NEWS_REACTIONS_URL` overrides it). No Vercel variables are needed.

The Worker is deployed from `worker.mjs` as a single ES module. Tests:
`node --test scripts/news-reactions.test.mjs` runs it against an in-memory
SQLite database.
