import { cookies } from "next/headers";
import { isAllowedLogin, readAdminConfig } from "@/lib/admin/config";
import { json } from "@/lib/admin/server";
import { SESSION_COOKIE, unsealSession } from "@/lib/admin/session";

/** Whether the admin is set up here, and who is signed in. */
export async function GET() {
  const config = readAdminConfig();
  if (!config) return json({ configured: false, login: null });
  const session = unsealSession((await cookies()).get(SESSION_COOKIE)?.value, config.sessionSecret);
  const login = session && isAllowedLogin(config, session.login) ? session.login : null;
  return json({
    configured: true,
    login,
    repo: `${config.owner}/${config.repo}`,
    branch: config.branch,
    expiresAt: login && session ? session.exp : null,
  });
}
