# Project Progress

## Current Status
The site now includes a polished bilingual `/about` page covering Idirak's mission, work areas, catalogue-backed ecosystem, principles, and independent Ko-fi support model. The page is discoverable from the footer and sitemap, follows the V2 light/dark design system, and is responsive in LTR and RTL. The shared catalogue remains at 91 tools. All 131 tests, TypeScript, targeted lint, prebuild checks, and a production Webpack build pass. Five existing full-lint errors remain outside the About-page changes.

## Completed
- Created the professional bilingual About page at `/about`, including SEO metadata, AboutPage structured data, responsive RTL/LTR layouts, and an optional support section wired to the shared Ko-fi URL.
- Added About to the footer and sitemap, and added regression tests for catalogue-backed cards and the single existing floating Ko-fi widget.
- Replaced Screenshot X with YOMI — Japanese Reader in the Chrome extensions section, including bilingual copy, a language icon, and the verified Chrome Web Store link.
- Pushed and merged the YOMI update through PR #74, confirmed Vercel production success, and checked both live language pages and the previously released Winil detail page.
- Added Kidsbook (`https://kidsbook.idirak.com/`) as tool ID 90 using the existing catalogue and card design.
- Added Winil (Muqam) (`https://winil.vercel.app/`) as tool ID 91 in Culture, with a static screenshot and bilingual music-player description.
- Regenerated the public catalogue and updated the newsletter test's expected project count.
- Created `PROJECT.md` and this progress journal for future sessions.
- Added the Kidsbook website screenshot and registered it in the shared preview manifest.
- Reviewed the local and live main site, tested core directory/workspace interactions, and documented eight prioritized findings with screenshots.
- Reduced the homepage's video and card rendering costs; added regression coverage for offscreen cleanup, fast scrolling, streaming cache behavior, and cache migration.
- Verified English/Uyghur pagination, filtering, previews, mobile playback, and desktop autoplay; completed and served a production build locally.

## In Progress
- None for this request.

## Remaining / TODO
- Retest the now-deployed mobile scrolling fix on the user's iPhone.
- Fix the broken directory anchors, inactive hero controls, and search/menu keyboard behavior identified in `UI_UX_REVIEW.md`.
- Resolve the five full-lint errors and investigate the previous default Turbopack build stall; Webpack builds now complete.

## Known Issues
- Three prominent “all tools” links target missing `#projects`; the directory uses `#products`.
- Hero audio/image controls are inactive; global search advertises Enter activation and article search without implementing them.
- Search focus can leave the dialog, and the mobile menu does not close with Escape.
- The directory appears far below promotional sections; full desktop navigation is hidden below 1536 pixels.
- Full lint fails with five existing errors. The default Turbopack build previously stalled; `npm run build -- --webpack` succeeds. Build warnings include inferred workspace root, 1009 redirects, and a nonfatal Google Fonts fetch failure for two social-image glyphs in this network-restricted environment.
- The reported iPhone Chrome crash is consistent with memory pressure, but its exact cause is unconfirmed without device crash logs or a device retest. The user supplied version `26.6.1`; the iPhone model remains unknown.
- A malformed generated development manifest temporarily caused 500 responses during review. It was backed up and repaired, and the affected routes were successfully rechecked. The original corruption's cause was not established.

## Technical Decisions
- Kept `/about` as the requested canonical route and followed the existing client-side language context used by non-locale routes; selected ecosystem cards read names, descriptions, categories, icons, and URLs from `projectRegistry`.
- Reused `SOCIAL_PROFILES.koFi` for the inline CTA and left the root-layout `BmcWidget` unchanged, so the page complements rather than duplicates the floating support control.
- Appended the entry to preserve existing IDs and catalogue/newsletter order.
- Reused the Education category, `BookOpen` icon, and new-tool badge.
- Derived the description from the public Kidsbook page's metadata, which identifies it as Uyghur illustrated stories.
- The shared registry supplies the new entry to the directory, search, category pages, tool detail route, sitemap, and newsletter catalogue.
- Use bounded pagination instead of accumulating all cards during scrolling. Preserve preview screenshots and search across the full catalogue.
- Native video controls remain available on mobile/reduced-motion devices. Removing `src` and calling `load()` releases offscreen media; pausing alone is insufficient. Process the last batched visibility entry and ignore callbacks after cleanup.
- Service worker cache version v4 retires the previous media-containing cache. Streaming media bypasses the worker, and ordinary response/cache consumers run concurrently.

## Next Recommended Tasks
1. Review and release the new About page through the normal GitHub/Vercel workflow.
2. Retest scrolling through videos and tool pages on the affected iPhone.
3. Resolve the remaining lint errors and default Turbopack build issue.

## Session History

### 2026-09-09

**Goal**
Add `kidsbook.idirak.com` to the tools section.

**Completed**
- Inspected the existing catalogue, registry, directory components, and project documentation.
- Read the Kidsbook page's public metadata and added a bilingual Education entry.
- Regenerated `public/llms.txt` with 90 tools and 19 Education entries.
- Updated the existing newsletter catalogue-count assertion from 89 to 90.
- Verified all 120 tests, `npm run typecheck`, `npm run prebuild`, targeted ESLint, and `git diff --check`.

**Files Changed**
- `lib/constants.ts`
- `public/llms.txt`
- `scripts/newsletter-rotation.test.mjs`
- `PROJECT.md`
- `PROGRESS.md`

**Important Notes**
- `PROJECT.md` and `PROGRESS.md` did not previously exist; this journal starts with the current session.
- No deployment was performed.

**Next**
- Deploy through the normal release workflow and confirm the live listing.

### 2026-09-09 — Kidsbook preview

**Goal**
Add a website preview to Kidsbook, matching the other tool cards.

**Completed**
- Captured the fully rendered public Kidsbook page and saved a 640 × 400 JPEG thumbnail.
- Added the `kidsbook` entry to the shared health manifest while preserving all other entries.
- Confirmed the local tools directory displays the screenshot, the correct link, and the bilingual catalogue entry.
- Verified the JPEG, all 27 existing capture/manifest tests, and `git diff --check`.

**Files Changed**
- `public/shots/kidsbook.jpg`
- `public/project-health.json`
- `PROJECT.md`
- `PROGRESS.md`

**Important Notes**
- The screenshot was captured through the connected browser. HTTP status is recorded as `null` because the browser capture API did not expose a response status; the rendered page was visually verified.
- Existing shared card components automatically display the preview; no component changes were needed.
- No deployment was performed.

**Next**
- Deploy the catalogue and preview together through the normal release workflow.

### 2026-09-09 — UI/UX and function review

**Goal**
Check the current website's interface, user experience, and core functionality.

**Completed**
- Reviewed the local English homepage at 1440 × 1000 and 390 × 844, plus the live English homepage and Uyghur switch.
- Confirmed three missing directory anchor targets on both local and production pages.
- Tested search, category/empty states, mobile navigation, global-search keyboard behavior, workspace search, and favorite persistence; removed the test favorite afterward.
- Confirmed seven local page/asset routes return 200 and newsletter invalid inputs return 400/403 without creating a subscription.
- Ran all 120 tests, TypeScript, full lint, and prebuild validation; attempted but stopped a stalled production build.
- Repaired a malformed generated development manifest and successfully repeated affected HTTP checks.
- Created the review report and retained desktop/mobile screenshots.

**Files Changed**
- `UI_UX_REVIEW.md`
- `docs/reviews/2026-09-09/desktop.png`
- `docs/reviews/2026-09-09/mobile.png`
- `PROGRESS.md`
- Generated, ignored `.next/dev/prerender-manifest.json` repaired locally.

**Important Notes**
- No UI/source fixes or deployment were made as part of this review.
- Lint failures are in `components/design/Hero.tsx`, `components/ui/ThemeToggle.tsx`, and `components/ui/ZoomTextTunnel.tsx`.
- Production still shows 89 tools; the local Kidsbook addition makes 90.
- Browser extension attributes explain the observed hydration warning; do not treat it as a confirmed application defect.
- Browser testing may leave Kidsbook in the local workspace's recently opened list; its test favorite was removed.
- Real email delivery, external app flows, uploads, and full performance/light-theme/accessibility audits remain untested.

**Next**
- Address the prioritized findings in `UI_UX_REVIEW.md`, starting with links and inactive controls.

### 2026-09-09 — Prepare GitHub push

**Goal**
Commit and push the Kidsbook addition, preview, and review documentation at the user's request.

**Completed**
- Reviewed all pending changes and confirmed they belong to this session's work.
- Fetched GitHub and confirmed the current branch matches its upstream before adding the new commit.
- Prepared the catalogue, thumbnail, manifest, newsletter count assertion, project notes, review report, and screenshots for one commit.
- Confirmed `git diff --check` passes; prior validation results and unresolved review findings remain recorded above.

**Files Changed**
- `lib/constants.ts`
- `public/llms.txt`
- `public/project-health.json`
- `public/shots/kidsbook.jpg`
- `scripts/newsletter-rotation.test.mjs`
- `PROJECT.md`
- `PROGRESS.md`
- `UI_UX_REVIEW.md`
- `docs/reviews/2026-09-09/desktop.png`
- `docs/reviews/2026-09-09/mobile.png`

**Important Notes**
- Push destination: `origin/claude/project-screenshots-initial` in `WarisWorks/idirak`.
- This commit adds Kidsbook and review documentation. The review's UI fixes remain outstanding, and the production build is still unverified.
- Pushing this branch is separate from merging into `main` and confirming production deployment.

**Next**
- Verify the remote branch matches the commit, then follow the normal review/release workflow.

### 2026-09-10 — Mobile scrolling crash

**Goal**
Investigate iPhone Chrome repeatedly displaying “Can't open this page” while scrolling through the tools directory, and reduce the site's resource use.

**Completed**
- Identified seven autoplaying videos without offscreen cleanup, 90 simultaneously rendered tool cards with forced 3D/glow layers, and a service worker that awaited a full response cache write before returning video responses.
- Added a shared viewport-managed video component with small posters (about 203 KB combined), native controls, no mobile/reduced-motion autoplay, and media release when offscreen or hidden.
- Handled batched fast-scroll visibility changes and late callbacks after cleanup; regression tests cover these lifecycle cases.
- Limited the homepage directory to 12 cards per page, with bilingual navigation, focus management, immediate scrolling, and filter/search reset to page one.
- Removed forced 3D card transforms and disabled glow layers/shadows on mobile and coarse pointers.
- Bumped the service-worker cache to v4, excluded media/range/API/RSC requests, and made ordinary cache writes independent of network response delivery.
- Verified all 127 tests, TypeScript, targeted lint, prebuild checks, and a production build with Webpack. Full lint still reports the same five pre-existing errors.
- Tested all eight English directory pages (12 cards on pages 1–7, six on page 8), 19 Education results across two pages, Kidsbook search/preview, empty/clear states, and Uyghur pagination.
- Verified native mobile video play, offscreen release after fast scrolling, desktop viewport autoplay, and no horizontal overflow at 390 × 844. Also served the production build locally and checked Uyghur pagination with all seven videos unloaded in the tools section.
- Saved a production-build mobile screenshot in `docs/reviews/2026-09-10/mobile-directory.png`.
- Fetched GitHub and fast-forwarded to main commit `87f7184`, preserving the latest content-use/footer changes alongside this fix. Main already contains the earlier Kidsbook work via PR #71.

**Files Changed**
- `components/sections/Projects.tsx`
- `components/sections/AIVideos.tsx`
- `components/sections/Services.tsx`
- `components/ui/ViewportVideo.tsx`
- `components/ui/BorderGlow.tsx`
- `components/ui/BorderGlow.css`
- `lib/viewport-video.ts`
- `public/sw.js`
- `public/assets/ai-v/v-1-poster.jpg` through `v-6-poster.jpg`
- `public/assets/services/service-3-poster.jpg`
- `scripts/viewport-video.test.mjs`
- `scripts/service-worker.test.mjs`
- `docs/reviews/2026-09-10/mobile-directory.png`
- `PROJECT.md`
- `PROGRESS.md`

**Important Notes**
- Memory pressure is the working diagnosis, not a confirmed device crash cause. Chrome viewport testing does not reproduce an iPhone's WebKit process or memory limit. The user reported version `26.6.1` without a model.
- [WebKit's layer guidance](https://webkit.org/blog/8262/visualizing-layers-in-web-inspector/) describes the memory cost of extra compositing layers. [MDN's response cloning guidance](https://developer.mozilla.org/en-US/docs/Web/API/Response/clone) explains buffering when cloned response consumers run at different speeds.
- Source changes are intended for `origin/claude/project-screenshots-initial`; pushing this branch does not itself confirm deployment to `idirak.com`.
- The normal build command still uses Turbopack. The verified build command is `npm run build -- --webpack`; no build configuration or dependencies were changed.
- Existing browser-extension hydration/message-channel errors appeared during browser checks. They are separate from the native iPhone crash report.

**Next**
- Deploy this fix and reload the affected mobile browser so both the page and service worker update. Scroll down/up repeatedly, visit later tool pages, and try one video before returning to the tools. If the crash persists, collect the iPhone model and device crash diagnostics.

### 2026-09-10 — Winil music player

**Goal**
Add `https://winil.vercel.app/` to the tools directory with the established website-preview treatment.

**Completed**
- Inspected the public site, which is branded Muqam and provides a 3D vinyl player for Uyghur music; confirmed HTTP 200 and the rendered player.
- Appended tool ID 91 as `Winil (Muqam)` / `مۇقام پىلاستىنكا قويغۇچ`, using the existing Culture category, a record icon, and a new-tool badge.
- Captured a static 640 × 400 JPEG (18,473 bytes) and registered `winil-muqam` in the preview manifest without changing existing entries.
- Regenerated the public catalogue for 91 tools and three Culture entries; updated the newsletter count assertion.
- Verified all 127 tests, TypeScript, targeted lint, prebuild, `git diff --check`, and `npm run build -- --webpack`.
- Served the production build locally and verified English/Uyghur search, the loaded preview, the correct external link opening in a new tab, and no horizontal overflow at 390 × 844.
- Fast-forwarded to main commit `dc540be` (PR #72). Separately confirmed the earlier mobile fix is present in production: 12 rendered directory cards, zero autoplay video attributes, and service-worker cache v4.

**Files Changed**
- `lib/constants.ts`
- `public/project-health.json`
- `public/shots/winil-muqam.jpg`
- `public/llms.txt`
- `scripts/newsletter-rotation.test.mjs`
- `PROGRESS.md`

**Important Notes**
- The English name includes both the supplied Winil hostname and the site's Muqam branding so either name is searchable. The registry derives slug `winil-muqam` and detail route `/tools/91`.
- The main directory uses a static thumbnail; the external 3D application opens separately through the existing card link.
- Push destination remains `origin/claude/project-screenshots-initial`. Winil is not yet confirmed in production; the earlier mobile fix still needs confirmation on the affected iPhone.

**Next**
- Merge/release the Winil listing and confirm it on the live site.

### 2026-09-10 — YOMI Chrome extension

**Goal**
Remove Screenshot X from the Chrome extensions section and replace it with the extension at the supplied Chrome Web Store link.

**Completed**
- Verified the official store listing identifies extension `kajdnjfigiecphionlefgkbmanmfnpfb` as YOMI — Japanese Reader, with local furigana, Kana/Romaji conversion, and offline support.
- Replaced extension card 6 with YOMI, added English and Uyghur names/descriptions, and replaced the camera icon with the existing Languages icon.
- Used the supplied store URL without its sharing query parameter; retained the eight-card layout, styling, and accessible external-link behavior.
- Verified all 127 tests, TypeScript, targeted ESLint, prebuild validation, and `git diff --check`.
- Checked local server-rendered `/en` and `/ug` pages: both return HTTP 200 with eight extension cards, localized YOMI content and store links, and no Screenshot X listing or old extension URL.

**Files Changed**
- `components/sections/ChromeExtensions.tsx`
- `PROGRESS.md`

**Important Notes**
- Chrome extension entries live in the section component, separately from the main 91-tool catalogue; no catalogue or generated `llms.txt` changes were needed.
- No deployment was performed. This content update did not rerun a full production build or full-project lint; existing lint/build notes remain above.
- Source: [YOMI — Japanese Reader on Chrome Web Store](https://chromewebstore.google.com/detail/kajdnjfigiecphionlefgkbmanmfnpfb).

**Next**
- Release the extension update through the normal workflow and verify both language versions on the live site.

### 2026-09-10 — Publish YOMI to GitHub and Vercel

**Goal**
Push the extension update to GitHub and deploy it to Vercel production at the user's request.

**Completed**
- Fetched GitHub and fast-forwarded to `main`; the earlier Winil change was already merged through PR #73 and had a successful production deployment.
- Committed the YOMI update as `2ea775d` and pushed `origin/claude/project-screenshots-initial`.
- Created [PR #74](https://github.com/WarisWorks/idirak/pull/74), waited for successful Vercel, Netlify, and GitGuardian checks, and merged it into `main` as `72a5f7d`.
- Confirmed the Vercel production deployment for that exact merge commit completed successfully: [deployment](https://idirak-mwmb7kcjb-warisworks-projects.vercel.app).
- Verified `https://www.idirak.com/en` and `/ug` show eight extension cards, the localized YOMI title and description, and the correct accessible store link; neither page contains Screenshot X or its old store ID.
- Confirmed the live `/tools/91` page contains Winil and its external URL.
- Documented the existing GitHub-to-Vercel production workflow in `PROJECT.md`.

**Files Changed**
- `components/sections/ChromeExtensions.tsx` (released through PR #74)
- `PROGRESS.md`
- `PROJECT.md`

**Important Notes**
- The source change is deployed on `main`. The subsequent release-journal update is saved on the persistent `claude/project-screenshots-initial` branch.
- The prior 127 tests, TypeScript, targeted lint, and prebuild checks passed; remote preview/production builds provide release validation. Existing full-lint findings and iPhone retesting remain outstanding.
- No deployment configuration, environment variables, or secrets were changed.

**Next**
- Retest mobile scrolling on the affected iPhone, then address the existing UI/UX review findings.

### 2026-09-15 — Professional About page

**Goal**
Create a polished, production-ready `/about` page explaining Idirak's mission, products, principles, and independent support model.

**Completed**
- Built a bilingual English/Uyghur About page using the existing language context, V2 theme tokens, shared header/footer, and restrained responsive visual styling.
- Added mission, work-area, ecosystem, principles, and optional Ko-fi support sections without describing Idirak as a non-profit or registered organization.
- Derived the six selected product cards from `projectRegistry` and reused `SOCIAL_PROFILES.koFi` for the support CTA.
- Added AboutPage and breadcrumb structured data, canonical/social metadata, a sitemap entry, and a bilingual footer link.
- Added regression coverage for shared Ko-fi configuration, the single global floating widget, catalogue-backed cards, and route discoverability.
- Visually checked desktop, 768 px tablet, and 390 px mobile layouts; verified English LTR, Uyghur RTL, light/dark themes, no horizontal overflow, and a functioning floating Ko-fi panel.
- Verified all 131 tests, TypeScript, targeted lint, prebuild validation, and a production Webpack build.

**Files Changed**
- `app/about/page.tsx`
- `components/about/AboutPageView.tsx`
- `components/about/AboutPageView.module.css`
- `components/layout/Footer.tsx`
- `app/sitemap.ts`
- `scripts/about-page.test.mjs`
- `PROJECT.md`
- `PROGRESS.md`

**Important Notes**
- The inline support CTA complements the existing root-layout Ko-fi widget; no second widget or payment system was added.
- Full-project lint still reports the same five pre-existing errors in `components/design/Hero.tsx`, `components/ui/ThemeToggle.tsx`, and `components/ui/ZoomTextTunnel.tsx`; targeted lint for changed TypeScript files passes.
- Browser console noise came from the connected Chrome extension and matches the existing documented hydration/message-channel behavior, not the About-page implementation.
- No deployment was performed.

**Next**
- Review the page copy and visuals, then release through the normal GitHub/Vercel workflow.
