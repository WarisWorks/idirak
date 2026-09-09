# Idirak

## Purpose and Users
Idirak is the main website at `https://www.idirak.com`, helping Uyghur and English readers discover Idirak tools, educational resources, articles, and projects in one place.

## Core Features
- Bilingual homepage with a searchable, filterable tools directory.
- Tool detail pages and category landing pages.
- Articles, a workspace, and a weekly project newsletter.
- Canonical URLs, sitemaps, social preview cards, and a generated `llms.txt` catalogue.

## Stack and Architecture
- Next.js 16 App Router, React 19, TypeScript, and Tailwind CSS.
- Shared components in `components/`; routes and API handlers in `app/`.
- `lib/constants.ts` holds the tools catalogue, including stable IDs and bilingual copy.
- `lib/project-registry.ts` derives and validates canonical project records; `lib/categories.ts` derives category listings.
- `components/sections/Projects.tsx` filters the catalogue and renders the shared `ProjectGrid` cards.
- Tool previews use committed 640 × 400 JPEGs in `public/shots/`, referenced by healthy entries in `public/project-health.json` through `lib/project-health.ts`.
- Resend handles newsletter subscriptions and broadcasts.

## Technical Decisions and Constraints
- Extend the shared catalogue when adding a tool so directory, category, search, and metadata consumers stay consistent.
- Preserve existing tool IDs and bilingual Uyghur/English content, including RTL support.
- Regenerate `public/llms.txt` with `npm run generate:llms` after catalogue changes.
- Read relevant bundled documentation in `node_modules/next/dist/docs/` before changing Next.js behavior.

## Deployment and Validation
- Deployment configuration exists for Vercel and Netlify; `vercel.json` defines the newsletter cron schedule.
- See `README.md` and `.env.example` for newsletter configuration. Keep secrets out of source control.
- Existing checks include `npm test`, `npm run typecheck`, `npm run lint`, and `npm run build`; prebuild validates SEO, catalogue freshness, and social card versioning.
