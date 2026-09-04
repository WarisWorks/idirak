import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function proxy(request: NextRequest) {
  const localeSegment = request.nextUrl.pathname.split("/")[1];
  const langCookie = request.cookies.get("lang")?.value;
  const language =
    localeSegment === "en"
      ? "en"
      : localeSegment === "ug"
        ? "uy"
        : langCookie === "en"
          ? "en"
          : "uy";

  const requestHeaders = new Headers(request.headers);
  requestHeaders.set("x-idirak-language", language);

  const response = NextResponse.next({
    request: {
      headers: requestHeaders,
    },
  });

  if (localeSegment === "en" || localeSegment === "ug") {
    response.cookies.set("lang", language, {
      maxAge: 60 * 60 * 24 * 365,
      path: "/",
      sameSite: "lax",
    });
  }

  return response;
}

export const config = {
  matcher: [
    // Match all paths except static files and API routes
    "/((?!api|_next/static|_next/image|favicon.ico|assets|icon|.*\\..*|sitemap.xml|robots.txt).*)",
  ],
};
