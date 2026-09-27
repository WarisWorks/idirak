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
- The homepage directory renders 12 cards per page; search and category filters still cover the entire catalogue and reset pagination.
- `ViewportVideo` and `lib/viewport-video.ts` load previews only in view, release media buffers offscreen, and limit autoplay to desktop pointers without reduced-motion preferences. Previews are decorative loops with no native control chrome; mobile and reduced-motion devices show the poster instead.
- Tool previews use committed 640 × 400 JPEGs in `public/shots/`, referenced by healthy entries in `public/project-health.json` through `lib/project-health.ts`.
- `app/about/page.tsx` provides About-page metadata and structured data; `components/about/AboutPageView.tsx` follows the shared client-side language context and derives selected ecosystem cards from the canonical project registry.
- Shared directory cards expose both the external launch link and a crawlable internal Details link, with detail-route prefetching disabled to keep the full catalogue lightweight.
- `lib/home-faq.ts` supplies the bilingual homepage FAQ and its JSON-LD from the same text. The complete catalogue's CollectionPage markup lives on `/tools` and category pages.
- Resend handles newsletter subscriptions and broadcasts.

## Technical Decisions and Constraints
- Extend the shared catalogue when adding a tool so directory, category, search, and metadata consumers stay consistent.
- Preserve existing tool IDs and bilingual Uyghur/English content, including RTL support.
- Regenerate `public/llms.txt` with `npm run generate:llms` after catalogue changes.
- Keep framework scripts/styles crawlable in `robots.txt`; only API paths are excluded. Emit structured data for visible content and omit modification dates when no verified date exists.
- Bilingual pages that print both languages at once must set `dir` on the inline runs that mix scripts, not on block containers: blocks keep the reader's direction so the layout matches the rest of the site, while an English phrase with digits still reads in order.
- Read relevant bundled documentation in `node_modules/next/dist/docs/` before changing Next.js behavior.
- Avoid forced compositing and pointer-glow layers on mobile cards. The service worker bypasses video/audio, byte ranges, APIs, and RSC requests; cache writes must not delay network responses.

## Deployment and Validation
- Deployment configuration exists for Vercel and Netlify; `vercel.json` defines the newsletter cron schedule.
- GitHub merges into `main` trigger Vercel production deployments for the linked `idirak` project. Verify the deployment status for the merge commit and check both `https://www.idirak.com/en` and `/ug` after release.
- See `README.md` and `.env.example` for newsletter configuration. Keep secrets out of source control.
- Existing checks include `npm test`, `npm run typecheck`, `npm run lint`, and `npm run build`; prebuild validates SEO, catalogue freshness, and social card versioning.
- `npm run check:seo-pages -- <origin>` audits real HTML from a running server, including canonical/hreflang tags, titles, all directory detail links, FAQ/schema agreement, tool screenshots/breadcrumbs, robots, and sitemap URLs.
- `npm run build -- --webpack` completed successfully on 2026-09-10. The default Turbopack build previously stalled locally; five existing full-lint errors are tracked in `PROGRESS.md`.
