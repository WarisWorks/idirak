import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { requestOrigin } from "@/lib/admin/origin";
import { isAllowedLogin, readAdminConfig } from "@/lib/admin/config";
import { exchangeCode, fetchGitHubLogin } from "@/lib/admin/github";
import {
  SESSION_COOKIE,
  SESSION_SECONDS,
  STATE_COOKIE,
  safeEqual,
  sealSession,
} from "@/lib/admin/session";

/**
 * GitHub's redirect after sign-in. Only the allowed account
 * (ADMIN_GITHUB_LOGIN, WarisWorks by default) gets a session; anyone else is
 * sent back to /admin with an error and no cookie.
 */
export async function GET(request: Request) {
  const config = readAdminConfig();
  if (!config) return new Response("The admin is not configured on this deployment.", { status: 503 });
  const url = new URL(request.url);
  const origin = requestOrigin(request);
  const back = (error?: string) => {
    const target = new URL("/admin", origin);
    if (error) target.searchParams.set("error", error);
    const response = NextResponse.redirect(target, 302);
    response.cookies.delete({ name: STATE_COOKIE, path: "/api/admin/auth" });
    response.headers.set("Cache-Control", "no-store");
    return response;
  };

  const jar = await cookies();
  const code = url.searchParams.get("code");
  if (!code || !safeEqual(url.searchParams.get("state") ?? undefined, jar.get(STATE_COOKIE)?.value)) {
    return back("state");
  }

  let token: string;
  let login: string;
  try {
    token = await exchangeCode({
      clientId: config.clientId,
      clientSecret: config.clientSecret,
      code,
      redirectUri: `${origin}/api/admin/auth/callback`,
    });
    login = await fetchGitHubLogin(token);
  } catch (error) {
    console.error("[admin] sign-in failed", error);
    return back("github");
  }
  if (!isAllowedLogin(config, login)) return back("forbidden");

  const response = back();
  response.cookies.set(
    SESSION_COOKIE,
    sealSession({ login, token, exp: Math.floor(Date.now() / 1000) + SESSION_SECONDS }, config.sessionSecret),
    {
      httpOnly: true,
      secure: origin.startsWith("https://"),
      sameSite: "strict",
      path: "/",
      maxAge: SESSION_SECONDS,
    },
  );
  return response;
}
