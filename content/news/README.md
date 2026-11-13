# Uyghur IT news (`/news`)

Each news post is **one Markdown file** in this folder. To publish a post, add
the file and push to `main`. The index page (`/news`), the post page
(`/news/<slug>`) and the sitemap pick it up at build time. No other file needs
to change.

There are two ways to publish, and both produce the same file:

- **Routines / git:** commit the file to `main` as described below.
- **Admin dashboard:** sign in at `https://www.idirak.com/admin` and use
  *News → New news post*. The admin commits the file to `main` for you
  (author: the signed-in GitHub account) and notifies IndexNow when the page
  is live. Setup and details: `docs/admin-dashboard.md`.

Drafts saved from the admin live in `content/drafts/news/` (same format).
Nothing reads that folder, so drafts are never built or listed; publishing a
draft moves it here. Routines should leave `content/drafts/` alone.

Topics: IT only — AI, programming, new AI models, security/hacking news.
Language: Uyghur (Arabic script). Put technical terms in Latin in parentheses
where it helps, e.g. `ئاجىزلىق (vulnerability)`.

## File name

```
content/news/YYYY-MM-DD-short-english-slug.md
```

- The date is the publication date and must equal `date` in the frontmatter.
- The slug is lowercase `a-z`, `0-9` and single hyphens.
- The file name without `.md` is the URL:
  `content/news/2026-10-22-php-critical-rce-security-release.md` →
  `https://www.idirak.com/news/2026-10-22-php-critical-rce-security-release`.
- `README.md` is ignored.

## Format

```markdown
---
title: "ئۇيغۇرچە ماۋزۇ"
titleEn: "Optional English title (used in share cards)"
date: 2026-10-22
category: security
summary: "بىر-ئىككى جۈملىلىك ئۇيغۇرچە قىسقىچە مەزمۇن."
summaryEn: "Optional one-sentence English summary."
sources:
  - https://example.com/original-announcement
  - https://example.com/second-source
---

بىرىنچى ئابزاس...

## كىچىك ماۋزۇ

- تىزىملىك تۈرى
- **توم خەت**، `code` ۋە [ئۇلانما](https://example.com)

1. رەت نومۇرلۇق تىزىملىك
2. ئىككىنچى تۈر
```

### Frontmatter

| Field       | Required | Notes |
|-------------|----------|-------|
| `title`     | yes | Uyghur headline. Quote it. |
| `titleEn`   | no  | English headline for share cards. |
| `date`      | yes | `YYYY-MM-DD`, same as the file name. |
| `category`  | yes | One of `ai` (AI), `programming` (پروگرامما), `models` (يېڭى مودېل), `security` (بىخەتەرلىك). |
| `summary`   | yes | Uyghur, 1–2 sentences. It is shown on the index and used as the meta description. Quote it. |
| `summaryEn` | no  | English summary appended to the meta description when it fits. |
| `sources`   | yes | One or more `https://` URLs, one per `  - ` line. They are listed at the bottom of the post. |

Values are plain `key: value` lines (wrap them in double quotes, and don't put a
double quote inside). Only `sources` is a list.

### Body

Supported Markdown, kept small on purpose:

- Paragraphs separated by a blank line.
- `## Heading` and `### Subheading` on their own line.
- `- item` bullet lists and `1. item` numbered lists (each list is one block; a
  blank line ends it).
- Inline `**bold**`, `` `code` `` and `[text](https://link)`.

Anything else (HTML, images, tables) is shown as plain text.

## Editorial rules

- Write only from the cited sources. Never invent facts, version numbers,
  dates, quotes or numbers.
- Aim for 300–500 words.
- One post per day is the expected rhythm; two posts on one day need different
  slugs.

## Checks

`npm test` (`scripts/news-content.test.mjs`) validates every post's file name
and frontmatter, and `npm run build` fails with a clear message if a post is
malformed.

## Search indexing

- `/news-sitemap.xml` lists posts (and newly dated articles) from the last two
  days for Google News–style crawlers. `robots.txt` points at it next to the
  main sitemap.
- There is no IndexNow GitHub Action yet (see below). The admin dashboard
  notifies IndexNow itself once a published page answers 200. After a
  routine publishes, run locally:

  ```bash
  npm run indexnow -- https://www.idirak.com/news/YYYY-MM-DD-slug
  npm run indexnow -- --from-git HEAD~1 HEAD
  ```

  Google does not use IndexNow; request indexing in Google Search Console.

To automate the ping from GitHub Actions once a token with the `workflow`
scope can write `.github/workflows/`, add a workflow that runs on pushes to
`main` touching `content/news/**` or `public/articles/**` and executes:

```bash
node scripts/indexnow.mjs --from-git "$BEFORE_SHA" "$GITHUB_SHA"
```

Until then, run the same command after merging a news or article PR (or use
`npm run indexnow -- <url> …`).

