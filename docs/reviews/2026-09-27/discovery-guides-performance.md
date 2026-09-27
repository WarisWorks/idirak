# Discovery, guides and performance improvements

Date: 2026-09-27. Baseline: commit `253da0c`. These changes are local and have not been pushed or deployed.

## Changes

- Moved the homepage directory immediately after the hero. The primary CTA now says “Find a tool” and reaches `#products`.
- Replaced the inactive prompt/upload/send demonstration with six working shortcuts and a real global-search trigger. Kept the existing visual identity and moved decorative chips away from the controls.
- Added Games to navigation. Workspace, Tools, Games and Blog appear from 1024px; language/theme controls appear from 640px; the full navigation remains available from 1536px. Other links remain in the menu at compact widths.
- Added article-title, description and category search in both languages, ranked behind exact/prefix title matches. The article index loads when search opens. Loading, failure and empty states are explicit. Enter, arrow keys, Close, Escape and focus restoration retain their intended behavior.
- Added bilingual guides for Bulbulbagh (79), Seyah (95), Ink Wave (96) and Ziyaret (97), with numbered steps, an example and two FAQs each. FAQ schema is rendered from the same selected-language content, including client-side language changes. Older untranslated guides retain explicit Uyghur text direction.
- Corrected Ink Wave's outdated 4-on-4 description to the 6-on-6 format shown on its current start screen and regenerated `public/llms.txt`.
- Deferred the ecosystem's Framer Motion name loop until visible on desktop. Replaced the featured zoom text's Framer Motion dependency with native Web Animations. Both loops stop offscreen, in background tabs, on mobile, and with reduced motion.
- Synchronized both theme buttons with the document theme and tolerated unavailable local storage. Cleared the five pre-existing lint errors.
- Hid the third-party Support overlay while navigation or search is open, after browser testing showed it intercepting clicks on mobile utility buttons.

## Guide sources

Instructions were checked against these products' visible menus and help screens on September 27:

- [Bulbulbagh](https://bulbulbagh.idirak.com/) and its [walking tour](https://bulbulbagh.idirak.com/walking/): walking/train entry points; walking, running, interaction, dictionary, navigator, reset and mouse-release controls.
- [Seyah](https://seyah.idirak.com/): 4-on-4 play menu, stage/time selection, territory rules, ink refill, wall climbing and keyboard help.
- [Seyah Purkush](https://seyah-purkush.idirak.com/): 6-on-6 start screen, arena/loadout selection, how-to-play screen, turf/zone rules and keyboard controls.
- [Ziyaret](https://ziyaret.idirak.com/): destination menu, walking/aerial controls and graphics-quality options.

This was a check of the starting screens and documented controls, not full gameplay or an assertion of live multiplayer support.

## Local performance comparison

Same temporary audit proxy and production-build workflow, desktop Chrome at 390 × 844, no CPU/network throttling. One initial-load sample per version, before interaction. A small temporary observer script exposed browser timing and resource data in a diagnostic DOM element. It is outside the repository and is not shipped.

| Measure | Before | After |
| --- | ---: | ---: |
| Directory start, document pixels | 18,791 | 1,311 |
| Decoded script bytes | 877,505 | 736,267 |
| LCP | 2,960 ms | 1,832 ms |
| FCP | 2,960 ms | 1,832 ms |
| Observed long-task duration | 2,251 ms | 905 ms |
| TTFB | 642 ms | 847 ms |
| CLS during initial observation | 0 | 0 |

The initial script payload decreased by about 16.1%. Timings are illustrative single samples and include local server, cache and desktop scheduling variation. They are **not** Lighthouse scores, mobile hardware measurements, field Core Web Vitals, or evidence of better search rankings. The comparison preceded two small cleanup changes and the Support-overlay CSS fix. Raw measurements are in [homepage-performance.json](homepage-performance.json).

## Validation

- 168 automated tests pass, including five new search tests against real English/Uyghur article metadata, ranking, multiword matches and Unicode normalization.
- Full ESLint, TypeScript, prebuild validation and `npm run build -- --webpack` pass.
- Rendered HTML checks pass for both homepages, 97 internal directory links, all 22 category pages, representative tools/articles, robots and the 168-URL sitemap. The audit now checks all four new game FAQs in both languages for exactly one schema and matching visible questions/answers.
- Browser checks cover the directory CTA, real hero destinations, English VPN article search and Enter navigation, Uyghur encyclopedia search, empty results, Escape/focus restoration, native keyboard Close, cross-group arrow/Home/End selection, theme synchronization and guide language/schema switching. Pointer clicks on mobile language/theme controls were rechecked after hiding the Support overlay; the widget returns after the menu closes.
- English and Uyghur pages have no horizontal overflow at the directly checked 390px mobile width. Responsive test frames confirm compact navigation at 1024/1440px and full navigation at 1536px. The normal 2240px desktop layout was also checked.

## Remaining work

Deploy through the existing Vercel workflow, check the live pages, then measure on the user's phone and monitor Search Console/Core Web Vitals. Existing build warnings remain for the inferred workspace root, 1058 redirects and old Browserslist data. The earlier default Turbopack stall was not investigated in this session. Older tool guides still need individual verification and English translations; no filler guides were added for unverified products.

## Screenshots

[Mobile before](homepage-mobile-before.jpg) · [Mobile after](homepage-mobile-after.jpg) · [Directory after the shortcut](directory-mobile-after.jpg) · [Final desktop](homepage-desktop-after.jpg)
