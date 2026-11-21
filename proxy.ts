import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import {
  englishAddress,
  fixedLanguageRoute,
  hasEnglishAddress,
  type RouteLanguage,
} from "@/lib/i18n/routes";

/**
 * Every page lives under app/[locale] and is prerendered once per language,
 * so it can be served from the CDN instead of rendered per request. Public
 * URLs never show that segment; this proxy maps each request onto it:
 *
 * - /ug and /en are the localized homepages and are served as they are.
 * - Any other /ug/… or /en/… path is the internal form of a public page, so it
 *   redirects to that page and remembers the language it asked for.
 * - The single-language hubs (lib/i18n/routes.ts) always use their own
 *   language, whatever the visitor chose elsewhere.
 * - Pages with an English address (lib/i18n/routes.ts) answer /en/… in
 *   English and their plain path in Uyghur. A visitor who chose English is
 *   sent from the plain path to /en/…; a crawler, sending no cookie, reads
 *   both addresses, each in its own language.
 * - Every other page follows the visitor's `lang` cookie, Uyghur by default —
 *   which is also what a crawler, carrying no cookie, receives.
 */
const SEGMENT: Readonly<Record<RouteLanguage, string>> = { uy: "ug", en: "en" };

/**
 * Set on the rewritten request. A host that ran this proxy a second time on
 * the rewritten path would otherwise redirect it back to the public URL and
 * loop; with the marker it is served. Spoofing it only shows the internal
 * page, whose canonical tag still names the public one.
 */
const INTERNAL_HEADER = "x-idirak-internal";

/**
 * An internal /ug/… or /en/… link carries a language choice, so the redirect
 * records it. Opening /ug or /en does too, but that is recorded in the browser
 * (lib/i18n/context.tsx): Next strips the prefetch headers from requests the
 * proxy sees, so here a visit and the router's background prefetch of the same
 * homepage link look identical, and remembering both flipped the cookie.
 */
function remember(response: NextResponse, language: RouteLanguage) {
  response.cookies.set("lang", language, {
    maxAge: 60 * 60 * 24 * 365,
    path: "/",
    sameSite: "lax",
  });
  return response;
}

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const [, first = "", ...rest] = pathname.split("/");

  if (first === "ug" || first === "en") {
    const language: RouteLanguage = first === "en" ? "en" : "uy";
    const subpath = rest.join("/");
    if (!subpath) return NextResponse.next();
    if (request.headers.get(INTERNAL_HEADER)) return NextResponse.next();

    // Next names a page's share image by its internal path, so those
    // requests are served directly rather than bounced through a redirect.
    if (/(^|\/)(opengraph-image|twitter-image)$/.test(subpath)) {
      return NextResponse.next();
    }

    // The English version's public address: served as it is.
    if (language === "en" && hasEnglishAddress(`/${subpath}`)) {
      return NextResponse.next();
    }

    const url = request.nextUrl.clone();
    url.pathname = `/${subpath}`;
    return remember(NextResponse.redirect(url, 308), language);
  }

  const chosen: RouteLanguage =
    request.cookies.get("lang")?.value === "en" ? "en" : "uy";

  const english = englishAddress(pathname);
  if (english && chosen === "en") {
    // Temporary: where this address leads depends on the visitor's cookie.
    const url = request.nextUrl.clone();
    url.pathname = english;
    const response = NextResponse.redirect(url, 307);
    response.headers.set("Cache-Control", "private, no-store");
    return response;
  }

  // A page with an English address is Uyghur at its plain path, whatever the
  // cookie says; anything else follows the cookie.
  const language: RouteLanguage = english
    ? "uy"
    : (fixedLanguageRoute(pathname)?.language ?? chosen);

  const url = request.nextUrl.clone();
  url.pathname = `/${SEGMENT[language]}${pathname === "/" ? "" : pathname}`;
  const headers = new Headers(request.headers);
  headers.set(INTERNAL_HEADER, "1");
  return NextResponse.rewrite(url, { request: { headers } });
}

export const config = {
  matcher: [
    // Match all paths except static files, API routes and the admin
    // dashboard (app/admin), which is not a localized page.
    "/((?!api|admin(?:/|$)|_next/static|_next/image|favicon.ico|assets|icon|.*\\..*|sitemap.xml|robots.txt).*)",
  ],
};
