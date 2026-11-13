# Articles (`/articles/<id>`)

Each article is made of four pieces. The admin dashboard (`/admin`, see
`docs/admin-dashboard.md`) writes all of them in one commit; a routine or a
person committing by hand must do the same.

| Piece | Path | Notes |
|---|---|---|
| Index entry | `public/articles/index.json` | Titles, descriptions, category, icon, dates, cover, keywords. Newest first. |
| Body + FAQ | `content/articles/<id>.json` | `{ "blocks": [...], "faq": [...] }`, see below. |
| Cover image | `public/articles/images/<id>-art.webp` | Referenced by the entry's `image`. |
| llms.txt | `public/llms.txt` | Run `npm run generate:llms` after changing the index (the build fails with `check:llms` otherwise). |

The `<id>` is the URL: `content/articles/openai-dots.json` →
`https://www.idirak.com/articles/openai-dots`. Never rename a published id.
`README.md` in this folder is ignored (only `*.json` files are read).

Optional, by hand only: a colour theme in `articleThemes`
(`app/[locale]/articles/page.tsx`); without one the article uses the default
theme.

## Index entry

```json
{
  "id": "my-article",
  "title": { "uy": "ئۇيغۇرچە ماۋزۇ", "en": "English title" },
  "description": { "uy": "ئۇيغۇرچە چۈشەندۈرۈش", "en": "English description" },
  "category": { "uy": "سۈنئىي ئىدراك", "en": "AI" },
  "icon": "brain",
  "date": "2026-11-13",
  "image": "/articles/images/my-article-art.webp",
  "keywords": ["...", "..."],
  "showEnglishTitle": true,
  "updatedAt": "2026-11-13"
}
```

- `icon`: one of `brain cpu cloud code zap shield book globe database smartphone`.
- `keywords` and `logo` (e.g. `/icons/openai.svg`) are optional.
- `updatedAt` ≥ `date`.

## Body file

```json
{
  "blocks": [
    { "type": "paragraph", "text": "..." },
    { "type": "heading", "text": "...", "level": 2 },
    { "type": "list-item", "text": "..." },
    { "type": "code", "text": "npm install\n..." },
    { "type": "image", "src": "/articles/images/x.webp", "alt": "..." },
    { "type": "table", "rows": [["header", "header"], ["cell", "cell"]] },
    { "type": "link", "text": "Source name", "href": "https://..." }
  ],
  "faq": [
    { "question": "... نېمە؟", "answer": "..." }
  ]
}
```

- Write the file as `JSON.stringify(value, null, 2)` plus a trailing newline
  (what the admin writes), so edits from either side make small diffs.
- `faq` is optional; it renders at the end of the article and as FAQPage
  structured data.
- `link` hrefs are `https://…` or `/articles/<id>`.
  `scripts/articles-refresh.test.mjs` also keeps a list of allowed source
  hosts; add new hosts there.

## Checks

`npm run validate:seo` (also in `prebuild`) fails when an index entry has no
body file or a body file has no index entry. `npm test` checks links, FAQ and
dates, and that every article survives the admin's text format unchanged.

## Search indexing

After the deploy is live, send the URL to IndexNow:

```bash
npm run indexnow -- https://www.idirak.com/articles/<id>
```

The admin does this by itself once the page answers 200.
