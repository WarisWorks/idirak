# Live release and Search Console check

Checked 2026-09-27 around 04:57 UTC using fresh HTTP requests, the live browser page, and the user's signed-in Search Console session.

## Result

The website is online, but the public release does not include the latest local catalogue, preview, and SEO changes. The local working tree still contains these edits uncommitted on `main` (HEAD `0a87511`, `new link`). No commit, push, deployment, sitemap submission, or indexing request was made during this read-only check.

| Check | Live result | Expected after the pending release |
| --- | --- | --- |
| `/en`, `/ug` | HTTP 200; new visible FAQ absent | Shared visible bilingual FAQ |
| `/tools` | HTTP 200; title says 94 tools; zero internal tool-detail links | 97 tools with 97 internal Details links |
| `/tools/category/games` | HTTP 200; duplicated `Idirak` title suffix | Corrected title and detail links |
| `/tools/95`, `/tools/96`, `/tools/97` | HTTP 404 | HTTP 200 with new game details/previews |
| `/sitemap.xml` | HTTP 200; 165 URLs; new game details absent | 168 canonical URLs |
| `/robots.txt` | Old crawler groups and wildcard `/_next/` exclusion | Shared crawler policy excluding only `/api/` |

The live automated SEO check stopped at the outdated robots rule; direct checks then established the other results above. A browser visit to `/tools` independently confirmed its 94-tool title and missing internal links. Fresh dynamic-page responses had `x-vercel-cache: MISS`; the robots response also remained old with a cache-busting query.

Root redirects work: `https://idirak.com` → `https://www.idirak.com/` → `/ug` (HTTP 308).

## Search Console

The supplied link selects the non-`www` URL-prefix property. The existing `https://www.idirak.com/` property matches the canonical main website. A verified `idirak.com` Domain property also exists. URL-prefix properties cover only the specified prefix; Domain properties include subdomains and protocols. [Google property documentation](https://support.google.com/webmasters/answer/34592?hl=en).

- [Main-site overview](https://search.google.com/search-console?resource_id=https%3A%2F%2Fwww.idirak.com%2F): 148 indexed pages, 78 not indexed.
- [Page indexing](https://search.google.com/search-console/index?resource_id=https%3A%2F%2Fwww.idirak.com%2F), last updated September 21: 55 redirects, 3 alternate pages with proper canonical tags, 18 discovered but not indexed, and 2 crawled but not indexed. The report records zero 404s, but predates the live check and does not establish availability of the new routes.
- [Sitemaps](https://search.google.com/search-console/sitemaps?resource_id=https%3A%2F%2Fwww.idirak.com%2F): `/sitemap.xml` shows **Success**, submitted August 23, last read September 25, with 165 discovered pages.
- Overview reports 119 valid breadcrumb items and zero invalid items. Core Web Vitals currently has no data.
- The non-`www` overview shows only 1 indexed page and 247 excluded pages; it is a different URL scope and should not be used as the main site's overall count.

Evidence screenshots are at `/private/tmp/idirak-search-console-sitemap.jpg` and `/private/tmp/idirak-search-console-indexing.jpg`.

## Next actions

1. Release the current local changes to the production project serving `www.idirak.com`.
2. Run `npm run check:seo-pages -- https://www.idirak.com`; verify 97 tools, all three new routes returning 200, and the 168-URL sitemap.
3. Inspect the new game detail URLs in the existing `www` or Domain property after release. Review the 18 discovered and 2 crawled exclusions individually after the updated internal links become live; redirects and proper canonical alternatives are not automatically errors.
