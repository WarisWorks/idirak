# Unused asset and code cleanup

Completed locally on 2026-09-27, after the discovery/search/game-guide work. Nothing was pushed or deployed.

## Removed

- **69 unused images:** 33 SVGs, 32 PNGs and four JPEGs. These include old template hero/roadmap/notification artwork, obsolete integration logos, starter icons, unused article-tool logos and the unreferenced `mimar-hero.jpg` preview.
- **Two unused videos:** `assets/ai-v/uyghur-ai.mp4` and `assets/roadmap/video-1.mp4`.
- **12 unreachable components:** the old Hero/Pricing/Roadmap design components; Brackets, ButtonSvg, PlusSvg and SectionSvg; CompanyLogo, MouseLight, Notification, Tagline and VideoSkeleton.
- **11 obsolete public source/style files:** the old asset import index, nine legacy JSX files under `public/assets/svg`, and the retired `article-enhance.css`.
- Unused navigation, roadmap, integration, notification and company-logo data/types in `lib/constants.ts`, unused benefit fields, and the unused Gradient/VideoBar exports in the active Services design module.
- Two unused runtime dependencies (`react-just-parallax`, `scroll-lock`), the scroll-lock type package and three now-unneeded transitive packages. Other dependency versions were preserved.

## Preserved and verified

- All 97 catalogue entries are identical to the pre-cleanup catalogue, including IDs, names, descriptions, categories and destinations.
- All 97 manifest-backed project screenshots remain, including the recently approved game previews and Bulbulbagh image.
- All active images/videos, six generated AI-video poster paths, fonts, metadata/share images, service-worker/PWA icons, verification files and referenced review screenshots remain.
- The previous turn's functionality and styling changes remain in the working tree.

## Size

| Public files | Before | After |
| --- | ---: | ---: |
| Bytes | 80,847,447 | 54,815,014 |
| MiB | 77.10 | 52.28 |

Removed 26,032,433 bytes (24.83 MiB), approximately **32.2%** of the public directory, across 82 public files. This reduces the current source/deployment asset footprint; Git history was not rewritten. Unused assets were not being downloaded by ordinary page visits, so this is not a claimed 32% page-load improvement.

## Validation

- Traced imports from routes/configuration/scripts and checked literal, CSS, JSON-manifest and dynamically derived asset references before deleting files.
- Added `scripts/check-assets.mjs` and `npm run check:assets` to prebuild. It validates 171 local asset URLs and reports missing files without deleting anything.
- Confirmed the checker fails for both a missing image and a missing derived poster using temporary fixtures; removed the fixtures afterward.
- All **168 tests**, full ESLint, TypeScript, prebuild checks and the Webpack production build pass.
- All **174 retained public files** return HTTP 200 from the production server; every image response has an image content type.
- The rendered SEO audit passes for both homepages, 97 directory entries, 22 categories, representative tools/articles, translated game FAQs, robots and the 168-URL sitemap.
- `git diff --check` passes. Existing build warnings about workspace-root inference, redirects and Browserslist remain unchanged.

Ready for the user's push and Vercel deployment.
