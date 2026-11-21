# Idirak

## Purpose and Users
Idirak is the main website at `https://www.idirak.com`, helping Uyghur and English readers discover Idirak tools, educational resources, articles, and projects in one place.

## Core Features
- Bilingual homepage with a searchable, filterable tools directory.
- Bilingual About page presenting Idirak's mission, ecosystem, principles, and independent support model.
- A `/tools` index that lists the whole catalogue on one page, plus tool detail pages and category landing pages.
- Articles, a workspace, and a weekly project newsletter.
- Canonical URLs, sitemaps, social preview cards, and a generated `llms.txt` catalogue.

## Stack and Architecture
- Next.js 16 App Router, React 19, TypeScript, and Tailwind CSS.
- Shared components in `components/`; routes and API handlers in `app/`.
- `lib/constants.ts` holds the tools catalogue, including stable IDs and bilingual copy.
- `lib/project-registry.ts` derives and validates canonical project records; `lib/categories.ts` derives category listings.
- `components/sections/Projects.tsx` filters the catalogue and renders the shared `ProjectGrid` cards.
- `app/tools/page.tsx` renders every project grouped by category with no pager, so the full catalogue is reachable from one URL; `lib/categories.ts` owns `TOOLS_INDEX_PATH`, which `CATEGORY_BASE_PATH` is derived from.
- The hero's quick-start panel has a "who are you?" picker (`lib/start-here.ts`): Parents, Students, Writers, Faith and Learning Uyghur each swap the six tiles for catalogue tools and link to a matching section. The choice is remembered per browser (with an in-memory fallback) and the server always renders the default tiles.
- `/learn-uyghur` (English) and `/uyghurche-oginish` (Uyghur) are a fixed-language pair like the Uyghur AI hub: `lib/learn-hub.ts` holds the copy, FAQ and JSON-LD; the four steps come from `lib/learning-path.ts`; both are in the sitemap, `llms.txt`, and `check:seo-pages`.
- `lib/announcements.ts` holds dated announcements. `AnnouncementBar` shows the active one above the hero title only after hydration, and the weekly newsletter adds it as a spotlight in its `newsletterWeek`; every newsletter also links the family learning path.
- PWA: `public/manifest.json` has PNG icons (`public/app-icons/`, including maskable and Apple touch), shortcuts, `id` and `scope`. `InstallAppButton` (mobile menu and footer) uses `beforeinstallprompt` where available and shows Add to Home Screen steps on iOS.
- `components/sections/LearningPath.tsx` follows the directory with the family learning path (`#learn`, also in the header): Oyun → Trace & Write → Learn Uyghur → AI Chat, plus share links and keep-going tools. `lib/learning-path.ts` holds only stage copy and catalogue ids; names, URLs and screenshots come from the registry, and a stage with `opensOn` shows its badge only after hydration, when the visitor's clock confirms it.
- The homepage directory follows the hero, rendering 12 cards per page on mobile and 24 on desktop; search and category filters cover the entire catalogue and reset pagination. Hero shortcuts launch real tools, and global search lazily loads article metadata when opened.
- `ViewportVideo` and `lib/viewport-video.ts` load previews only in view, release media buffers offscreen, and limit autoplay to desktop pointers without reduced-motion preferences. Previews are decorative loops with no native control chrome; mobile and reduced-motion devices show the poster instead.
- Tool previews use committed 640 × 400 JPEGs in `public/shots/`, referenced by healthy entries in `public/project-health.json` through `lib/project-health.ts`.
- `app/about/page.tsx` provides About-page metadata and structured data; `components/about/AboutPageView.tsx` follows the shared client-side language context and derives selected ecosystem cards from the canonical project registry.
- Shared directory cards expose both the external launch link and a crawlable internal Details link, with detail-route prefetching disabled to keep the full catalogue lightweight.
- `lib/home-faq.ts` supplies the bilingual homepage FAQ and its JSON-LD from the same text. The complete catalogue's CollectionPage markup lives on `/tools` and category pages.
- `lib/tools/content.ts` holds verified tool guides, with optional English translations, steps, examples and FAQs. `ToolView` renders the selected-language FAQ and matching JSON-LD together; older guides remain explicitly marked as Uyghur.
- Decorative text loops use `useVisibleMotion` to run only while visible on desktop without reduced motion. The ecosystem name animation is dynamically imported; the featured text uses native Web Animations.
- Resend handles newsletter subscriptions and broadcasts.
- The homepage is deliberately short: Hero, directory, `LatestNews` (the six newest `/news` posts, three on phones), family learning path, core projects, games, extensions, `Community`, FAQ and newsletter. The longer explanatory sections (ecosystem, featured products, collaboration, how-to-use, demo videos, models, getting started) live on `/platform`; their directory links point at `/tools` because `#products` does not exist there.
- `Community` (`#community`) lists the official channels and a feedback form (suggest a tool, report a mistake, other). `app/api/feedback/route.ts` emails it as plain text through Resend to `FEEDBACK_TO`, falling back to `NEWSLETTER_REPLY_TO`; `lib/feedback.ts` holds the kinds and limits both sides share. Unconfigured, the route answers 503 and the form shows its retry message.
- `/feed.xml` (`app/feed.xml/route.ts`) is a static RSS 2.0 feed of the 30 newest news posts; `/news` advertises it in metadata and links it.
- `/tools` leads with the reader's language (from the `[locale]` segment) and prints the other as the smaller line, so both stay in the HTML. Because that text is server-rendered, `setLanguage` calls `router.refresh()` on cookie-following pages.
- The language switch (`.v2-header-language`) is in the header at every width. Donations go to Ko-fi (`SOCIAL_PROFILES.koFi`) through plain links, never a floating widget (it covered the main call to action on phones): a red ❤ button in the header (`.v2-header-support`, icon only below 640px), a button in the phone menu, the homepage `SupportBand` (`#support`, after Community), the footer and the About page.
- English addresses: tool detail pages, `/about` and `/platform` answer `/en/…` in English and their plain path in Uyghur (`hasEnglishAddress` in `lib/i18n/routes.ts`). Each version is canonical for itself with hreflang to the other and Uyghur as x-default (`languagePairAlternates` in `lib/seo.ts`); both are in the sitemap. The proxy serves `/en/…` for these, sends a visitor whose `lang` cookie is English from the plain path to `/en/…` (307), and serves the plain path in Uyghur otherwise. `pagePathFor` gives links in the reader's language. Articles and news have no English address: their bodies are Uyghur only, so an English URL would be a near-duplicate.
- `/tools/category` and each category page lead with the reader's language like `/tools`, with the other language as the smaller line.
- `components/ui/ShareButton.tsx` (phone share sheet, otherwise X, Telegram, WhatsApp, Facebook and copy link) is shared by news posts (Uyghur labels), articles and tool pages (labels in the reader's language).
- `ArticleView` links the first mention of each glossary term through plain `richText`/`articleBody` functions, not components, so the `seen` set lives in one render and server and client markup match.
- Uyghur tech word of the day: `lib/word-of-the-day.ts` (import-free picking, Tokyo calendar, every word once per cycle) and `lib/glossary-words.ts` (reads the AI glossary article's tables, ids = `glossarySlug`, so links land on the glossary row). The homepage `WordOfTheDay` card picks the day in the browser via `useSyncExternalStore`; `/word` redirects to today's word; `/word/<id>` is a noindex share page with its own share image; the Monday newsletter carries it as the word of the week.
- Search folding: every search (site search box, homepage directory, articles page, workspace filter, `/api/articles/search`) folds query and text with `lib/search-normalize.ts`: Persian/Arabic look-alikes (ک→ك, ه/ھ→ە, ي/ی/ې→ى, ۇۆۈۋ→و), no hamza seat, no diacritics or tatweel, نگ→ڭ, and Latin-script Uyghur queries of 3+ letters also tried in Arabic script (Latin "e" matches ە or ې). It is lossy by design and only decides matches. The search box adds article-text hits from the API after a 250 ms pause. `scripts/lib/load-typescript.mjs` now follows local `.ts` imports (not JSON).
- `/status` (footer link) shows live tool health from `/api/status`, which checks every active tool's address on request (20 at a time, 8 s timeout; `lib/status-check.ts`, verdicts in `lib/status-verdict.ts`) and is cached by the CDN for 5 minutes (`s-maxage=300`). It is `force-dynamic` so builds never send those requests. `public/project-health.json` stays the screenshot run's record, not the status page's source.
- Open data API (`/developers`): keyless, CORS-open JSON at `/api/v1` (index), `/api/v1/tools`, `/api/v1/glossary`, `/api/v1/news` (static per deploy) and `/api/v1/word-of-the-day` (per request, `?date=`, CDN-cached until Tokyo midnight), plus `/api/status`. Responses go through `lib/api/public-json.ts`, which adds the CC BY-NC 4.0 licence. `public/embed/word.js` is a script widget (shadow DOM, text nodes only) rather than an iframe because Netlify sends `X-Frame-Options: DENY`; `/embed/*` and the ALKATIP font are served with `Access-Control-Allow-Origin: *` (next.config.ts and netlify.toml). Dictionary and spell-check APIs would live in those apps, not here.
- Script switch on article and news pages: `lib/uyghur-script.ts` (import-free, tested) converts Uyghur Arabic script to ULY Latin and Uyghur Cyrillic; `lib/use-uyghur-script.ts` keeps the reader's choice in localStorage (`idirak-uyghur-script`, server snapshot Arabic). `ScriptSwitcher` (buttons ئۇيغۇرچە / Latin / Кирил), `ScriptText` (text from server components) and `ScriptScope` (sets `lang` ug/ug-Latn/ug-Cyrl and `dir`). Only article and news text converts; site menus stay in Uyghur script. A CSS rule lets `font-uyghur` fall back to sans-serif inside Latin/Cyrillic text.
- Analytics: `components/ui/SiteAnalytics.tsx` (Vercel Web Analytics, query strings dropped) renders only when `VERCEL` is set at build; the privacy page says what is counted.
- The homepage shows no testimonials or usage statistics: add them only with real, attributable quotes and measured numbers.

- Article content supports native source links and illustrations. Article index dates accept historical publication months or exact days; optional `updatedAt` records an actual editorial review and feeds visible labels, metadata and sitemap dates.

- Project preview captures prefer the live Uyghur interface, record screenshot language/source/date, and version image URLs by content hash. Every healthy saved preview is available in both UI languages, including English or mixed-content screenshots; screenshot language is descriptive capture metadata. Capture failures and language mismatches preserve previous good screenshots.

## Technical Decisions and Constraints
- Consolidate all active tools under `idirak.com` subdomains. The catalogue has 100 tools, including Reading Room (ID 103, `kitab.idirak.com`). The owner retired Danishmen AI (ID 20) and Snake (ID 45, `yilan.idirak.com`). The owner disabled `tilim.net` automatic renewal and is retiring it; do not purchase or renew additional domains. This supersedes the earlier decision to retain Tilim's separate domain.
- Update catalogue URLs only after confirming the hosting project's production domain assignment, authoritative/public DNS, and valid HTTPS serving the correct application. Preserve working hosting URLs temporarily for applications without configured custom domains.
- Extend the shared catalogue when adding a tool so directory, category, search, and metadata consumers stay consistent.
- Preserve existing tool IDs and bilingual Uyghur/English content, including RTL support.
- Regenerate `public/llms.txt` with `npm run generate:llms` after catalogue changes.
- Keep framework scripts/styles crawlable in `robots.txt`; only API paths are excluded. Emit structured data for visible content and omit modification dates when no verified date exists.
- Bilingual pages that print both languages at once must set `dir` on the inline runs that mix scripts, not on block containers: blocks keep the reader's direction so the layout matches the rest of the site, while an English phrase with digits still reads in order.
- Read relevant bundled documentation in `node_modules/next/dist/docs/` before changing Next.js behavior.
- Avoid forced compositing and pointer-glow layers on mobile cards. The service worker bypasses video/audio, byte ranges, APIs, and RSC requests; cache writes must not delay network responses.

## Deployment and Validation
- `idirak.com` DNS is managed by Cloudflare. Tilim is deployed from `WarisWorks/Tillar` on Vercel's `tillar` project; its verified domain is `https://tilim.idirak.com/`. See `docs/DOMAIN_CONSOLIDATION_2026-10-10.md` for the domain review and remaining migrations.
- Deployment configuration exists for Vercel and Netlify; `vercel.json` defines the newsletter cron schedule.
- GitHub merges into `main` trigger Vercel production deployments for the linked `idirak` project. Verify the deployment status for the merge commit and check both `https://www.idirak.com/en` and `/ug` after release.
- See `README.md` and `.env.example` for newsletter configuration. Keep secrets out of source control.
- Existing checks include `npm test`, `npm run typecheck`, `npm run lint`, and `npm run build`; prebuild validates local assets, SEO, catalogue freshness, and social card versioning.
- `npm run check:assets` verifies local URLs in source, CSS, metadata and public manifests, plus generated video posters. It reports missing files and never automatically deletes assets; check dynamic paths and metadata conventions before removing unused files.
- `npm run check:seo-pages -- <origin>` audits real HTML from a running server, including canonical/hreflang tags, titles, all directory detail links, FAQ/schema agreement, tool screenshots/breadcrumbs, robots, and sitemap URLs.
- The Webpack production build and full ESLint check pass as of 2026-09-27. The default Turbopack build previously stalled locally; investigate it separately before switching the verified build workflow.
