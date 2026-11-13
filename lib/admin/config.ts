/**
 * Admin dashboard settings, all from environment variables (set in Vercel;
 * see docs/admin-dashboard.md). Nothing here has a secret default: without
 * the three required variables the admin stays switched off and every admin
 * API answers 503.
 */
export interface AdminConfig {
  clientId: string;
  clientSecret: string;
  sessionSecret: string;
  /** The only GitHub account allowed in (case-insensitive). */
  allowedLogin: string;
  owner: string;
  repo: string;
  branch: string;
}

export function readAdminConfig(env: Record<string, string | undefined> = process.env): AdminConfig | null {
  const clientId = env.ADMIN_GITHUB_CLIENT_ID?.trim();
  const clientSecret = env.ADMIN_GITHUB_CLIENT_SECRET?.trim();
  const sessionSecret = env.ADMIN_SESSION_SECRET?.trim();
  if (!clientId || !clientSecret || !sessionSecret || sessionSecret.length < 32) return null;
  const [owner, repo] = (env.ADMIN_GITHUB_REPO?.trim() || "WarisWorks/idirak").split("/");
  if (!owner || !repo) return null;
  return {
    clientId,
    clientSecret,
    sessionSecret,
    allowedLogin: env.ADMIN_GITHUB_LOGIN?.trim() || "WarisWorks",
    owner,
    repo,
    branch: env.ADMIN_GITHUB_BRANCH?.trim() || "main",
  };
}

export function isAllowedLogin(config: Pick<AdminConfig, "allowedLogin">, login: string | undefined | null) {
  return Boolean(login) && login!.toLowerCase() === config.allowedLogin.toLowerCase();
}
