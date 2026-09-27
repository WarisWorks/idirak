# Live release and Search Console check

Checked 2026-09-27 around 04:57 UTC using fresh HTTP requests, the live browser page, and the user's signed-in Search Console session.

## Indexing submissions — accepted

Following the successful deployment recheck, the user explicitly asked to submit the three new detail pages. On September 27, Google Search Console confirmed **Indexing requested** and placement in its priority crawl queue for each URL:

- `https://www.idirak.com/tools/95`
- `https://www.idirak.com/tools/96`
- `https://www.idirak.com/tools/97`

Each request was submitted once through the existing `www` property and confirmed after Google's eligibility check. Indexing itself remains pending. Do not repeat submissions to try to change queue priority.

Confirmation screenshots: `/private/tmp/idirak-indexing-request-95.jpg`, `/private/tmp/idirak-indexing-request-96.jpg`, and `/private/tmp/idirak-indexing-request-97.jpg`.

## Recheck after deployment — passed

### Standalone website inspection

A subsequent read-only check used the verified `idirak.com` Domain property to inspect the actual application homepages. These are distinct from the `/tools/95`–`/tools/97` directory pages whose indexing requests were accepted above.

| Inspected URL | Google URL Inspection result, September 27 |
| --- | --- |
| `https://bulbulbagh.idirak.com/` | URL is on Google; page is indexed |
| `https://seyah.idirak.com/` | URL is unknown to Google; not indexed |
| `https://seyah-purkush.idirak.com/` | URL is unknown to Google; not indexed |
| `https://ziyaret.idirak.com/` | URL is unknown to Google; not indexed |

No indexing requests were submitted for these standalone URLs during this check. The three new homepages are reasonable candidates for one-time requests after live checks. Bulbulbagh does not need a request merely because it was never submitted manually. Other standalone sites have not been individually inspected, and the Domain property's aggregate report is still processing data.

The Domain property covers all `idirak.com` subdomains; separate prefix properties are optional for narrower reporting. The main `www` sitemap lists main-site pages, not the standalone app URLs. Maintain appropriate discovery links and sitemaps for those sites instead of repeatedly requesting every URL. [Google property coverage](https://support.google.com/webmasters/answer/34592?hl=en), [Google crawl requests and sitemaps](https://developers.google.com/search/docs/crawling-indexing/ask-google-to-recrawl).

### Main-site production check

The user subsequently pushed commit `804cdeb` (`new links and SEO`) and deployed Vercel. A second check on September 27 confirmed the release is now live:

- `npm run check:seo-pages -- https://www.idirak.com` passes: both language homepages, 97 crawlable detail links, all 22 categories, six representative tool pages, article metadata, robots, and the 168-URL sitemap.
- Bulbulbagh, Seyah, Seyah Purkush, Ziyaret, and Mergen previews all return HTTP 200 and match the approved local JPEGs by SHA-256.
- Search Console's stored inspection for `/tools/95` says the URL is unknown to Google. A live test completed September 27 at 14:02 in the browser's displayed time zone and confirms the URL is available to Google, can be indexed, and has one valid breadcrumb item.
- The sitemap report still shows the successful September 25 read with 165 discovered URLs; the public sitemap now contains 168. The report has not yet caught up with this release.
- No sitemap resubmission or indexing request was performed. Next: request indexing for the three new detail pages and monitor the already-registered sitemap as Google recrawls. Google's guidance says crawling can take days to weeks and repeated requests do not accelerate it. [Google recrawl guidance](https://developers.google.com/search/docs/crawling-indexing/ask-google-to-recrawl).

Live-test evidence: `/private/tmp/idirak-google-live-test-95.jpg`.

The initial findings below are retained as history and were resolved by this deployment.

## Initial result — before the latest deployment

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
