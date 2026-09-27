# Idirak UI/UX and Function Review

Reviewed on 2026-09-09. The visual identity is consistent and the directory's core search works, but several prominent controls and keyboard interactions need attention before the next release.

## Follow-up — 2026-09-27

All eight findings have now been addressed in the local implementation. Earlier sessions fixed the anchors and modal focus handling; this session replaced the inactive hero controls, moved the directory up, exposed compact laptop navigation, indexed articles in search, and cleared full lint. The changes from this session still need deployment. See [the implementation and validation report](docs/reviews/2026-09-27/discovery-guides-performance.md). The review below is retained as the original historical evidence.

## Scope

- Current local checkout at `http://localhost:3000`, including the new Kidsbook entry and preview.
- Live homepage at `https://www.idirak.com/en`, with the Uyghur switch checked at `/ug`.
- Desktop viewport: 1440 × 1000. Mobile viewport: 390 × 844.
- Browser interaction checks, DOM inspection, source review, existing tests, TypeScript, lint, prebuild checks, and an attempted production build.
- The live homepage still reports 89 tools; the local catalogue contains 90. Kidsbook has not been deployed.
- This is a review of the main website and representative flows, not an end-to-end test of all 90 external applications.

## Prioritized Findings

### 1. High: Three prominent directory links target a missing section

**Observed locally and on the live English homepage.** The ecosystem, featured-products, and core-projects sections link to `#projects`, but the tools directory is `#products`. The target does not exist, so these calls to action cannot take the visitor to the directory.

**Files:** `components/sections/AIEcosystem.tsx:125`, `components/sections/Benefits.tsx:151`, `components/sections/Pricing.tsx:46`; actual directory ID in `components/sections/Projects.tsx`.

**Recommendation:** Point all three links to `#products`. Also align the Collaboration section's “Browse all tools” link, currently `#features`, with the full directory.

### 2. High: The hero presents controls that do nothing

The hero looks like an operational AI tool, with a prompt, upload buttons, a send arrow, a “Live” label, and processing progress. The audio and image buttons have no handlers; clicking Add audio produced no picker or other response. The prompt is a paragraph and the send arrow is a span.

**File:** `components/sections/Hero.tsx:198`.

**Recommendation:** Connect these controls to appropriate working tools, or clearly present the panel as a demonstration and remove inactive controls from keyboard navigation.

### 3. Medium: Global search's keyboard behavior contradicts its instructions

After entering “Kidsbook,” one correct result appeared. Pressing Enter in the search field did not open it, although the footer says “Enter to open.” Shift+Tab from the field moved focus to the header behind the modal. Escape successfully closed the dialog.

**File:** `components/ui/GlobalSearch.tsx:53`, `:71`, `:144`, `:252`.

**Recommendation:** Implement result selection and Enter activation; keep Tab focus within the dialog and restore focus to its trigger when it closes.

### 4. Medium: The mobile navigation lacks an Escape close action

The menu opens, and choosing Products closes it and reaches the correct directory section. Pressing Escape while the menu is open leaves it open. The implementation also does not manage a focus boundary for the full-screen menu.

**File:** `components/layout/Header.tsx:205`.

**Recommendation:** Add Escape handling, move focus into the opened menu, keep keyboard navigation within it, and return focus to the menu button on close.

### 5. Medium: The main tool directory is difficult to discover

The directory began approximately 11,423 pixels below the top at desktop width and 18,791 pixels below the top at mobile width in the observed layouts. Exact positions vary with rendering and viewport. Several large promotional, concept-model, and video sections precede the main task of finding a tool.

**File:** `components/home/LocalizedHomePage.tsx:268`.

**Recommendation:** Put tool search or a concise directory entry point directly after the hero. Move model concepts and long demonstrations later. Consider an initial subset of tool cards with a clear route to the full directory.

### 6. Medium: Standard desktop widths hide primary navigation and language controls

At 1440 pixels, visitors see only the logo, search, and hamburger menu. The desktop navigation, language switch, and theme toggle remain hidden until 1536 pixels, despite space being available for a shorter navigation.

**File:** `app/globals.css:1760`, `:1823`.

**Recommendation:** Expose a compact set of primary links and the language control at common laptop widths; move secondary links into a menu when necessary.

### 7. Medium: Global search promises article search without indexing articles

Source inspection shows that global search searches the tools catalogue and six static page shortcuts. It does not read the article catalogue, although the input invites visitors to search “tools, articles, or pages.” This is a source-confirmed capability mismatch; individual article-title searches were not separately exercised in the browser.

**File:** `components/ui/GlobalSearch.tsx:18`, `:81`, `:140`.

**Recommendation:** Include article titles/descriptions in the search results, or narrow the placeholder to the content it actually searches.

### 8. Medium: Repository-wide lint is failing

`npm run lint` reports five errors:

- `components/design/Hero.tsx:47`: synchronous state update inside an effect.
- `components/ui/ThemeToggle.tsx:29`: synchronous state update inside an effect.
- `components/ui/ZoomTextTunnel.tsx:46`, `:93`, `:130`: explicit `any` types.

These errors predate this review. The targeted lint checks in the Kidsbook session did not cover these files.

**Recommendation:** Resolve the five errors and make the full lint command part of release validation.

## What Passed

| Check | Result |
| --- | --- |
| Existing automated suite | 120/120 passing |
| TypeScript | `npm run typecheck` passed |
| SEO, generated catalogue, social-card version | All prebuild checks passed |
| Desktop and mobile homepage width | No horizontal page overflow at the tested widths |
| Global search | Kidsbook returned with the correct outbound URL; Escape closes search |
| Directory search and categories | Kidsbook found; incompatible Games filter produced the empty state |
| Mobile navigation | Opens and reaches Products; closes when that section link is chosen |
| Uyghur switch on live site | Keyboard activation reached `/ug`, with `lang="ug"`, `dir="rtl"`, and no horizontal page overflow at 390 pixels |
| Workspace search | Kidsbook appeared in the filtered tool library |
| Workspace favorites | Saved Kidsbook, confirmed persistence after reload, then removed the test favorite |
| Local routes | `/en`, `/ug`, `/workspace`, `/articles`, `/tools/category/education`, `/tools/90`, and `/shots/kidsbook.jpg` returned 200 |
| Newsletter invalid email | 400 with `invalid_email` |
| Newsletter malformed JSON | 400 with `invalid_request` |
| Newsletter disallowed Origin | 403 with `forbidden` |
| Diff formatting | `git diff --check` passed |

## Validation Limits and Environment Notes

- The production build stayed at “Creating an optimized production build” and was stopped during the review. It is **unverified**, not a confirmed application build failure. It warned about the inferred workspace root `/Users/waris` and 1,009 redirects. Investigate the root configuration before retrying a clean build.
- Some local routes initially returned 500. The development server's generated `.next/dev/prerender-manifest.json` contained trailing invalid data. After backing it up and removing that trailing data, tool/category routes and newsletter validation returned their expected responses. No application source was changed for this repair; the underlying cause of the corrupted generated file was not established.
- The browser's hydration warning specifically showed an injected `cz-shortcut-listen` body attribute. Treat this as an extension-related observation, not a demonstrated application hydration defect. Screenshots include the resulting development overlay.
- Several browser-control operations timed out. Their failure alone was not classified as a website bug; successful DOM, HTTP, and keyboard checks are listed above.
- Real newsletter signup/delivery, external AI generation, file uploads, every outbound tool, and a full light-theme/accessibility/performance audit were not tested. No subscription or email was sent.
- No UI fixes or deployment were performed. The test favorite was removed; a Kidsbook entry may remain in the workspace's recent-tools list from browser testing.

## Screenshots

### Desktop

![Desktop homepage at 1440 pixels](docs/reviews/2026-09-09/desktop.png)

### Mobile

![Mobile homepage at 390 pixels](docs/reviews/2026-09-09/mobile.png)

## Recommended Next Work

1. Fix directory anchors and decide the intended behavior of hero controls.
2. Complete search and navigation keyboard behavior; align search's advertised capabilities.
3. Bring tool discovery earlier on the homepage and expose essential desktop navigation.
4. Resolve lint errors, complete a clean production build, and deploy the fixes with Kidsbook.
