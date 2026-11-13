import { NextResponse } from "next/server";
import { requestOrigin } from "@/lib/admin/origin";
import { readAdminConfig } from "@/lib/admin/config";
import { STATE_COOKIE, randomState } from "@/lib/admin/session";

/** Starts GitHub sign-in. GitHub sends the user back to ../callback. */
export async function GET(request: Request) {
  const config = readAdminConfig();
  if (!config) return new Response("The admin is not configured on this deployment.", { status: 503 });
  const origin = requestOrigin(request);
  const state = randomState();
  const authorize = new URL("https://github.com/login/oauth/authorize");
  authorize.searchParams.set("client_id", config.clientId);
  authorize.searchParams.set("redirect_uri", `${origin}/api/admin/auth/callback`);
  authorize.searchParams.set("state", state);
  authorize.searchParams.set("allow_signup", "false");
  authorize.searchParams.set("login", config.allowedLogin);
  const response = NextResponse.redirect(authorize, 302);
  // Lax, not Strict: it must come back on GitHub's top-level redirect.
  response.cookies.set(STATE_COOKIE, state, {
    httpOnly: true,
    secure: origin.startsWith("https://"),
    sameSite: "lax",
    path: "/api/admin/auth",
    maxAge: 10 * 60,
  });
  response.headers.set("Cache-Control", "no-store");
  return response;
}
