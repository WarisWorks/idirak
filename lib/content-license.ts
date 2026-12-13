/**
 * Single source of truth for Idirak's content-reuse terms.
 *
 * The values here are referenced from three places that must never drift:
 * the on-page section (`components/sections/ContentLicense.tsx`), the
 * `license` / `usageInfo` fields of the AboutPage JSON-LD, and the
 * "Content Use & Attribution" block written into `public/llms.txt`.
 */
export const CONTENT_LICENSE_URL =
  "https://creativecommons.org/licenses/by-nc/4.0/";
export const CONTENT_LICENSE_LABEL = "CC BY-NC 4.0";
export const PERMISSION_EMAIL = "support@idirak.com";
export const CONTENT_USE_ANCHOR = "content-use";
