# Admin dashboard (`/admin`)

A small web admin for writing, editing and publishing **news posts** and
**articles** without using git. It is a custom Next.js page plus a few API
routes in this repo; there is no database and no third-party CMS.

Every save is a **git commit to `main`** made through the GitHub API with the
signed-in owner's own GitHub token. Vercel then rebuilds the site from that
commit, exactly as it does for commits the publishing routines make. The
files it writes are the same files, in the same format, that the routines
write (`content/news/README.md`, `content/articles/README.md`), so the two
can be used side by side.

## What it does

| | News | Articles |
|---|---|---|
| Fields | title (uy/en), slug, date, category, summary (uy/en), sources, body | id, title (uy/en), description (uy/en), category, icon, date, updated date, keywords, logo, “show English title”, cover image, body, FAQ |
| Body format | The news Markdown subset | One line per block (`#` heading, `-` list, `![]()` image, `[text](url)` link, `|` table, ``` code) |
| Publishing writes | `content/news/<date>-<slug>.md` | `public/articles/index.json`, `content/articles/<id>.json`, `public/articles/images/<id>-art.webp`, `public/llms.txt` |
| Drafts | `content/drafts/news/` | `content/drafts/articles/` |

- **Uyghur editing:** Uyghur fields are right-to-left and use Noto Naskh Arabic;
  English words inside them keep their order. English fields and slugs are
  left-to-right. There is a preview for both bodies.
- **URLs never change:** a published post's date and slug and a published
  article's id are locked. Creating a post whose URL already exists is refused.
- **Safe with the routines:** each commit is built on the current tip of
  `main`. If a routine pushed in between, the change is rebuilt on the new tip
  and retried (only the edited entry in `index.json` / `llms.txt` changes).
  If the same post or article was changed after you opened it, the save is
  refused so nothing is overwritten. Articles compare both the body/FAQ and
  that article's metadata entry, including when a draft or browser backup is
  reopened. Changes to other articles do not block the save. Reload the
  published article and reapply edits after a conflict; older article drafts
  without these original snapshots also require this step before publishing.
- **Cover images** are converted to WebP (max 1600 px wide) in the browser.
  Draft cover bytes are embedded in the draft JSON and shown in the editor
  and preview. Publishing writes the public cover in the same commit as the
  article and removes the draft; deleting a draft removes its cover bytes.
- **IndexNow:** after publishing, the page checks every ~20 s until the new URL
  answers 200 (Vercel finished deploying), then notifies IndexNow (Bing and
  partners) once. Google does not use IndexNow; use Search Console.
- **Unsaved work** is kept in the browser's local storage until it is saved.
- **Drafts** are committed to `content/drafts/…`, which the site never reads.
  Note: each draft save is a commit to `main`, so Vercel starts a deployment
  for it too (the public site does not change).
- **News drafts** may be incomplete, but must still follow the file format:
  titles and summaries stay on one line without straight double quotes;
  supplied categories and source URLs must also be valid. Text wraps in the
  editor automatically, so summaries do not need manual line breaks.

## Who can sign in

Only the GitHub account in `ADMIN_GITHUB_LOGIN` (default `WarisWorks`). Sign-in
uses a GitHub App that is installed **only on this repository** with
**Contents: read and write**, so the token the admin holds cannot touch any
other repository. Anyone else who signs in with GitHub gets “not allowed” and
no session. The session is an encrypted, HttpOnly, SameSite=Strict cookie that
expires after 8 hours; write requests must also come from the site's own
origin. `/admin` is `noindex` and is not in any sitemap.

## One-time setup

1. **Create a GitHub App** (GitHub → Settings → Developer settings → GitHub
   Apps → *New GitHub App*), signed in as WarisWorks:
   - GitHub App name: e.g. `Idirak Admin`
   - Homepage URL: `https://www.idirak.com/admin`
   - Callback URL: `https://www.idirak.com/api/admin/auth/callback`
     (to try it on a Vercel preview first, add
     `https://<preview-host>/api/admin/auth/callback` as a second callback URL)
   - Keep *Expire user authorization tokens* checked.
   - Webhook: uncheck *Active*.
   - Repository permissions: **Contents → Read and write** (Metadata read-only
     is added automatically). No other permissions.
   - Where can this GitHub App be installed: *Only on this account*.
2. On the app's page, copy the **Client ID** and click **Generate a new client
   secret**.
3. **Install the app** (left menu → *Install App*) on WarisWorks → *Only select
   repositories* → `WarisWorks/idirak`.
4. In **Vercel → idirak project → Settings → Environment Variables**, add for
   Production (and Preview if you want to test there):
   - `ADMIN_GITHUB_CLIENT_ID` — the Client ID
   - `ADMIN_GITHUB_CLIENT_SECRET` — the client secret
   - `ADMIN_SESSION_SECRET` — a random string of at least 32 characters, e.g.
     the output of `openssl rand -base64 48`

   Optional (defaults shown): `ADMIN_GITHUB_LOGIN=WarisWorks`,
   `ADMIN_GITHUB_REPO=WarisWorks/idirak`, `ADMIN_GITHUB_BRANCH=main`.
   `INDEXNOW_KEY` is optional; by default the key file in `public/` is used.
5. Redeploy, open `https://www.idirak.com/admin` and click *Sign in with
   GitHub*.

Until the three required variables exist, `/admin` only says it is not
configured and every admin API answers 503.

## Code map

- `app/admin/` — the dashboard page (client component) and its own root layout
- `app/api/admin/` — sign-in (`auth/login`, `auth/callback`, `auth/logout`),
  `me`, `news`, `articles`, `drafts/delete`, `indexnow`
- `lib/admin/` — config, session cookie, GitHub client, the news file and
  article formats, and `operations.ts` (what each save commits)
- Tests: `scripts/admin-*.test.mjs`
