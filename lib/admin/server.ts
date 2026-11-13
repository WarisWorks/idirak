import { cookies } from "next/headers";
import { readAdminConfig, isAllowedLogin, type AdminConfig } from "./config";
import { GitHubClient, GitHubError } from "./github";
import { SESSION_COOKIE, unsealSession, type AdminSession } from "./session";
import { AdminInputError } from "./server-errors";
import { isSameOrigin } from "./origin";

export { AdminInputError };

/** Shared plumbing for the /api/admin routes. */

const NO_STORE = {
  "Cache-Control": "no-store, max-age=0",
  "X-Robots-Tag": "noindex, nofollow",
};

export function json(data: unknown, status = 200) {
  return Response.json(data, { status, headers: NO_STORE });
}

export function errorResponse(error: unknown) {
  if (error instanceof AdminInputError) return json({ error: error.message, problems: error.problems }, 400);
  if (error instanceof GitHubError) {
    const status = error.status === 401 ? 401 : error.status === 404 ? 404 : error.status === 409 ? 409 : 502;
    return json({ error: error.message }, status);
  }
  console.error("[admin]", error);
  return json({ error: "Unexpected server error" }, 500);
}


export interface AdminContext {
  config: AdminConfig;
  session: AdminSession;
  github: GitHubClient;
}

/**
 * The signed-in admin, or the Response to send instead. Mutating requests
 * must also come from this site's own pages (Origin check), on top of the
 * SameSite=Strict session cookie.
 */
export async function requireAdmin(request: Request): Promise<AdminContext | Response> {
  const config = readAdminConfig();
  if (!config) return json({ error: "The admin is not configured on this deployment." }, 503);

  if (request.method !== "GET" && request.method !== "HEAD") {
    if (!isSameOrigin(request)) return json({ error: "Cross-site request refused." }, 403);
  }

  const jar = await cookies();
  const session = unsealSession(jar.get(SESSION_COOKIE)?.value, config.sessionSecret);
  if (!session || !isAllowedLogin(config, session.login)) {
    return json({ error: "Please sign in." }, 401);
  }
  return {
    config,
    session,
    github: new GitHubClient(session.token, { owner: config.owner, repo: config.repo, branch: config.branch }),
  };
}

export async function readJson<T>(request: Request): Promise<T> {
  try {
    return (await request.json()) as T;
  } catch {
    throw new AdminInputError("The request body is not valid JSON.");
  }
}
