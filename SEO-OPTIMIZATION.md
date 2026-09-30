# Idirak SEO

Updated 2026-09-27. This describes the repository implementation; deployment and search-engine indexing must be verified separately.

## Implemented

- Canonical origin: `https://www.idirak.com`. Existing redirects preserve legacy article and tool URLs.
- English and Uyghur homepages use reciprocal `hreflang` links, self-canonicals, and the Uyghur homepage as `x-default`.
- `/tools` lists all 97 projects. Every shared directory card has an ordinary HTML link to its internal detail page as well as its external launch link. Detail links disable automatic prefetching to preserve directory performance.
- All 22 category pages have unique titles without duplicate brand suffixes. AI, Education, Games, Language, and Culture have specific bilingual introductions.
- Tool details show the registered screenshot, describe the application with JSON-LD, and link through Home → Tools → Category → Tool in visible breadcrumbs and structured data.
- The visible bilingual homepage FAQ and FAQPage data share `lib/home-faq.ts`. Counts derive from the catalogue. The previous invisible FAQ and partial ten-item homepage collection schema were removed.
- Complete collection lists remain on the Tools index and category pages. JSON-LD uses the shared serializer to escape script boundaries.
- Search and other crawlers can retrieve public pages, scripts, styles, and images. `/api/` is excluded from `robots.txt`; there is no blanket `/_next/` block.
- The Tools and category indexes use the existing PNG social image. Individual tool/category pages retain their generated social cards. Directory routes permit large Google image previews.
- The sitemap currently contains 168 canonical main-host URLs, including published articles, category pages, and active tool detail pages. It does not list standalone subdomain application URLs.
- Article publication months are not reused as sitemap modification dates or `dateModified`. Add real modification dates only when the content source records them.
- `public/llms.txt` is generated from the catalogue. It is a descriptive resource, not evidence of indexing or a ranking guarantee.
- **Uyghur AI hub.** `/uyghur-ai` (English) and `/suniy-idrak` (Uyghur) are one page in two languages, rendered from `lib/uyghur-ai-hub.ts` by `components/uyghur-ai/UyghurAiHub.tsx`. They carry reciprocal `hreflang` (with `/suniy-idrak` as `x-default`, matching the homepage), titles under 60 characters, a share image, and `CollectionPage` + `BreadcrumbList` + `FAQPage` JSON-LD whose FAQ is the visible FAQ. Tools are grouped by capability (speech, OCR, translation and spelling, assistants, creation) and link to their `/tools/{id}` detail pages; eight Uyghur AI articles are linked from the same page.
- **Declared language on single-language pages.** `lib/i18n/routes.ts` pins the hub pages' language. The proxy passes it as `x-idirak-page-language`, so `<html lang dir>` is correct even for a cookieless crawler (previously the English page declared `lang="ug" dir="rtl"`), while the visitor's own language preference is left alone. On these pages the header language button opens the translation and remembers the choice; each page also links to its translation in the body.
- **Internal links to the hub** from the homepage FAQ, the AI category page, and every AI-category article with related tools.
- **No `keywords` meta tag.** The 55-phrase site-wide list was removed from the root layout: Google ignores the tag and Bing treats stuffing as a spam signal. Keywords belong in titles, headings, visible copy and structured data.

## Verification

```bash
npm test
npm run typecheck
npm run prebuild
npm run build -- --webpack
```

With the development or production server running:

```bash
npm run check:seo-pages
npm run check:seo-pages -- http://localhost:3001
```

The rendered-page check verifies:

- HTTP 200 responses, canonical URLs, descriptions, one H1, and indexable metadata.
- English/Uyghur language alternates and FAQ answers present in the HTML body, on both homepages and both Uyghur AI hub pages.
- The hub pages' `<html lang>`/`dir`, their link to each other, and HTML links for every tool their structured list names.
- Links to every catalogue detail page from `/tools` and its category.
- Six representative tool pages, including the new games, with correct schema destinations, screenshots, and breadcrumbs.
- A representative article, robots asset access, and unique canonical sitemap URLs.

It does not measure rankings, Core Web Vitals on real devices, or Google/Bing indexing status.

## After deployment

1. Run `npm run check:seo-pages -- https://www.idirak.com` against the released site.
2. Use the existing Google Search Console property to submit or verify `https://www.idirak.com/sitemap.xml`. Request indexing once for the rebuilt hub pages, `https://www.idirak.com/suniy-idrak` and `https://www.idirak.com/uyghur-ai`. Inspect `/tools`, `/tools/category/games`, and the new `/tools/95`, `/tools/96`, and `/tools/97` pages. Check Google's rendered HTML and selected canonical.
3. Bing: the verification meta tag in `app/layout.tsx` was confirmed live on September 27, 2026. The existing canonical sitemap was re-submitted in Bing Webmaster Tools that day and shows Processing. The live sitemap contains 168 URLs; Bing's displayed 165 URLs are from its September 25 crawl. Monitor the processing result rather than repeatedly submitting it.
4. Check a representative detail page in Google's Rich Results Test and Schema.org's validator. Structured data does not guarantee a rich result; do not add invented reviews or ratings to satisfy a validator.
5. Review indexing, impressions, clicks, and mobile performance after the engines recrawl the release. Crawl permission alone does not prove any search or AI service has indexed the site.

Standalone games and tools require their own canonical metadata and crawlable content on their respective hosts. This repository improves their discovery through Idirak; it cannot change those applications' SEO directly.

## Content priorities

- Add useful, verified tool guides covering purpose, controls, supported devices, and limitations. Extend `lib/tools/content.ts` only when the product behavior has been checked. The 12 featured directory tools (except Dictionaries, pending review) now have bilingual guides with steps and FAQ checked against each tool's source repository; the remaining ~70 tool pages are still thin and are the next content priority.
- Keep the category introductions and project descriptions accurate as products change.
- Maintain links between relevant articles and tools through `lib/tools/related.ts`.
- Record trustworthy article update dates at the content source before publishing modification dates.
- Use Search Console query and landing-page data to choose future content work; do not infer rankings from metadata alone.

## References

- [Google: crawlable links and meaningful internal links](https://developers.google.com/search/docs/crawling-indexing/links-crawlable)
- [Google: JavaScript rendering and crawl access](https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics)
- [Google: concise, descriptive title links](https://developers.google.com/search/docs/appearance/title-link)
- [Google: structured data must represent user-visible content](https://developers.google.com/search/docs/appearance/structured-data/sd-policies)
- [Google: sitemap construction and accurate modification dates](https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap)
