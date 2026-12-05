# Idirak

The main Next.js site for [idirak.com](https://www.idirak.com), including its bilingual Uyghur and English experience and project directory.

## Getting Started

Install dependencies and run the development server:

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Publishing content

- News: one Markdown file per post in `content/news/` — see `content/news/README.md`.
- Articles: an entry in `public/articles/index.json` plus `content/articles/<id>.json` — see `content/articles/README.md`.
- Admin dashboard at `/admin` writes the same files as git commits, so posts can be written and published from the browser — see `docs/admin-dashboard.md` (one-time GitHub App and Vercel env setup).

## Weekly Newsletter

The Stay Updated form posts to `POST /api/newsletter/subscribe`. The handler creates or restores a [Resend Contact](https://resend.com/docs/api-reference/contacts/create-contact), adds it to the configured segment, and sends new or returning subscribers a bilingual welcome email.

Vercel Cron calls `GET /api/newsletter/send-weekly` every Monday at `00:00 UTC` (`09:00` Japan time). The route requires Vercel's `CRON_SECRET` bearer token. Each bilingual edition introduces one project from the canonical project catalogue, including its current description, link, category, and site screenshot. The rotation starts with the first catalogue project on August 31, 2026, covers every project, and then repeats. Broadcast names include the ISO week, and the sender checks recent broadcasts before sending so a retry does not send the same edition twice.

### Resend setup

1. Verify the sending domain in Resend.
2. Create a Segment named `Idirak Weekly`.
3. Optionally create a public Topic for the weekly newsletter.
4. Copy `.env.example` to `.env.local` for local development and fill in the values.
5. Add the same variables in Vercel under **Project Settings > Environment Variables**, add a random `CRON_SECRET`, and redeploy.

Required variables:

```text
RESEND_API_KEY
RESEND_NEWSLETTER_SEGMENT_ID
NEWSLETTER_FROM
CRON_SECRET
```

Optional variables:

```text
RESEND_NEWSLETTER_TOPIC_ID
NEWSLETTER_REPLY_TO
```

Every broadcast includes Resend's managed unsubscribe URL in both the HTML and plain-text versions.

## Verification

```bash
npm test
npm run typecheck
npm run lint
npm run check:assets
npm run build
```

The build also checks local asset references in source, CSS, metadata and JSON
manifests, including the video posters whose filenames are generated at runtime.
It reports missing files without automatically deleting unreferenced assets.

With a local server running, verify rendered SEO metadata, crawlable directory
links, visible FAQ content, robots rules, and the sitemap:

```bash
npm run check:seo-pages
# Or check a production build running on a different port:
npm run check:seo-pages -- http://localhost:3001
```

See `SEO-OPTIMIZATION.md` for the implementation and post-deployment checks.

The Vercel schedule is configured in `vercel.json`. `CRON_SECRET` must be set in the Production environment before deployment so Vercel can authenticate its requests.

## License and brand

The source code is released under the [MIT License](LICENSE).

The Idirak name, logo, icons and other brand assets are **not** covered by that licence. See [`TRADEMARK.md`](TRADEMARK.md): forks and other deployments are welcome, but they must use their own name and branding and must not present themselves as the official Idirak.

Secrets (API keys, session secrets, the cron token) are never committed. They live in the hosting provider's environment variables; `.env.example` lists the names only.
