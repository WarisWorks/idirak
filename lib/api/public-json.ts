import { CONTENT_USE_ANCHOR } from "@/lib/content-license";
import { SITE_URL } from "@/lib/seo";

/**
 * Responses of the public, read-only API (/api/v1, documented at
 * /developers). Open to every origin, cached by browsers and the CDN, and
 * carrying the licence the data is offered under.
 */
export const API_LICENSE = {
  name: "CC BY-NC 4.0",
  url: "https://creativecommons.org/licenses/by-nc/4.0/",
  attribution: "Idirak — https://www.idirak.com/",
  terms: `${SITE_URL}/what-is-idirak#${CONTENT_USE_ANCHOR}`,
} as const;

export function publicJson(
  data: Record<string, unknown>,
  { maxAge = 3600, sMaxAge = 3600 }: { maxAge?: number; sMaxAge?: number } = {},
) {
  return Response.json(
    { ...data, license: API_LICENSE },
    {
      headers: {
        "Access-Control-Allow-Origin": "*",
        "Cache-Control": `public, max-age=${maxAge}, s-maxage=${sMaxAge}, stale-while-revalidate=86400`,
        "X-Content-Type-Options": "nosniff",
      },
    },
  );
}
