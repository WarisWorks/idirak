# Idirak route SEO follow-up — 2026-10-10

Continues implementation after merged PR #105, from main `5711ca08e7e0afc21e126b2ae5add7ba4aff244b`. This is a source/HTML audit, not evidence of indexing, search demand or Search Console performance.

## Confirmed repairs

- `/what-is-idirak` served `html lang="ug" dir="rtl"` around its English article, including without cookies. Pin that page to English through the existing proxy/context route table, without declaring an invented translation. Switching to Uyghur opens `/ug`; genuine translated hubs retain their existing destinations. Its share card now uses the existing PNG rather than SVG.
- `/workspace`, `/privacy`, `/privacy/namaztime` and `/privacy/aether-newtab` replaced root Open Graph metadata without supplying images and inherited generic Twitter titles/descriptions. Supply complete page-specific social metadata and the existing raster image. Their canonical URLs stay unchanged.
- The Uyghur learning hub and tool 31 launched Ogen's English root. Launch `/ug` in Uyghur contexts; add alphabet and common-phrase links to verified language-specific routes. English keeps its clean URLs. Tool 100 links directly to Lughet's existing substantive `/browse` page.
- In the local production server, extensionless locale article redirects matched the proxy's internal rewrites: `/articles` and article details returned a redirect to the public production URL. Vercel's current public URLs already return 200. Remove the duplicate extensionless configuration rules and let the existing proxy own those redirects. Preserve dotted legacy paths, public URLs and unprefixed canonicals. The HTML regression audit requires article 200 responses and permanent redirects from legacy paths.
- Netlify preview QA exposed the internal `/ug/tools/31` route in Next's bootstrap while the public address remained `/tools/31`. Its mobile switch could stay pinned to Uyghur, although Vercel's switch worked. Normalize internal locale segments in the language context so selectable pages follow the visitor and fixed article/hub destinations remain correct; public `/ug` and `/en` homepages retain their explicit language.

## Ecosystem review

All five repository identities and default `main` branches were verified. Other applications were reviewed without source edits or dependency installation.

| Repository | ID | Verified main | Representative live evidence |
| --- | --- | --- | --- |
| WarisWorks/idirak | 1186434757 | `5711ca08e7e0afc21e126b2ae5add7ba4aff244b` | Above defects confirmed in raw HTML; existing 99-tool catalogue retained. |
| WarisWorks/isim | 1343272625 | `a0149df8c7cd762159b79607f3cad83cf83466fb` | Root, themes and records 1/354 return substantive HTML and self-canonicals; unknown record 99999 is a real 404 without a canonical. Sitemap has 7,218 unique main-host URLs. Shared language URLs intentionally have no hreflang. Existing PR #9 is merged. |
| WarisWorks/ogen | 986085834 | `034b64f7ed405c4b3c2f7c1b6b6c93aafe9dac4e` | English/Uyghur root, alphabet and phrases return substantial localized HTML, self-canonicals and reciprocal hreflang; unknown route is 404. Sitemap has 500 unique main-host URLs. PRs #23/#24 are merged; open #25 is outside this repair. |
| WarisWorks/tirilish-lughet | 1021239213 | `2ec0b15f96b86997c79c5ad85ad624860c2f03a8` | `/browse` has an H1, definitions and 58 body anchors in raw HTML; unknown route is 404. Sitemap has 21,718 unique main-host URLs. Root has metadata but no pre-JavaScript body content. PR #6 is merged; old #1 is open. Failure-path implementation is owned by a separate task. |
| WarisWorks/oyun | 1129356355 | `372eeeaf159f1ab96c2d66ae2d89e2729654ce62` | English/Uyghur home and memory-game pages have localized raw content and reciprocal hreflang. `/ug` permanently redirects to `/ug/`; unknown route is 404. Sitemap index lists four language sitemaps. PRs #118/#119 are merged; no open PR found. |

Robots responses for all four applications return 200 and name their own canonical sitemap. Samples do not establish complete crawl/indexing coverage. Oyun's changed primary checkout was left intact; no Oyun Vitest/DB tests were run, and its reported historical lint baseline was not hidden or reclassified as passing. Isim had no working copy in the bounded discovery, so its current source/tooling was read via the existing GitHub connector.

## Validation and release limits

- Baseline Idirak: 210 tests and full lint passed. The preview follow-up passes 214 tests, full lint, typecheck and prebuild asset/SEO/catalogue/card checks, including its internal-rewrite language regression case. The complete production build passes using the same existing-font fetch override.
- Ordinary local Webpack build failed inside the existing Next.js Google Font loader. A production build succeeded using its supported build-only font-fetch override pointing to real font files already cached in the original checkout; no dependency, font-source or credential changes were made. Provider previews must independently run the ordinary build.
- The final local production HTML audit passed: 99 tool links, 22 categories, six representative tool pages, 85 bilingual guides, 45 articles and 178 sitemap URLs. The HTML checker now covers the five repaired metadata routes with no cookie and both language cookies, actual learning links, article routes, preserved redirects, real 404s, reciprocal translated hubs, robots and sitemap consistency, plus its previous catalogue/FAQ checks. It fails on existing production at the old SVG share image, demonstrating the regression.
- Supported Chrome QA covered the English article, its switch to `/ug`, 390 px mobile RTL tool layout, mobile navigation, and switching tool 31 to English destinations. The main content fit 390 px. This is browser viewport testing, not a physical-device performance measurement.
- Before pushing, supported provider reads confirmed Vercel production tracks only `main`; Netlify also tracks `main`, deploys only that branch, and creates previews for PRs against it. This feature branch is eligible only for ordinary preview automation. No provider settings were changed.
- First-head previews at `a9fe0ccb47a30c87afd6d2014eb5f3211b80c144` built successfully on both providers using ordinary builds. Netlify's unchanged slug redirect `/tools/learn-uyghur` returned 404 on both production and preview; the complete committed audit reports this failure. An explicitly documented diagnostic run omitting that one assertion passed every remaining HTML check. Vercel anonymous audit requests meet existing login protection; supported signed-in Chrome QA can access the preview. Final-head CI and browser evidence must be checked again after the follow-up push.

Keep the PR draft for review. Do not merge, mark ready, auto-merge or deploy production as part of this task. Mission 6 remains paused.
