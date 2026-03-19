import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function middleware(request: NextRequest) {
  const response = NextResponse.next();

  // Read language preference from cookie
  const langCookie = request.cookies.get("lang")?.value;
  const language = langCookie === "en" ? "en" : "uy";

  // Set headers for server components to access
  response.headers.set("x-language", language);
  response.headers.set("x-direction", language === "uy" ? "rtl" : "ltr");

  return response;
}

export const config = {
  matcher: [
    // Match all paths except static files and API routes
    "/((?!api|_next/static|_next/image|favicon.ico|assets|icon|.*\\..*|sitemap.xml|robots.txt).*)",
  ],
};
