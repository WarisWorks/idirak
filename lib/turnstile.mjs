const PRODUCTION_HOSTS = new Set(["idirak.com", "www.idirak.com"]);
const SITEVERIFY = "https://challenges.cloudflare.com/turnstile/v0/siteverify";

export async function verifyTurnstile(token, action, env = process.env, fetchImpl = fetch) {
  const secret = env.TURNSTILE_SECRET?.trim();
  const hostnames = new Set((env.TURNSTILE_HOSTNAMES ?? "").split(",").map(s => s.trim()).filter(Boolean));
  if (!secret || typeof token !== "string" || token.length === 0 || token.length > 2048 ||
      !["feedback", "newsletter"].includes(action) || hostnames.size === 0) return false;
  // Never trust a local or preview hostname in production, even if env is misconfigured.
  if (env.VERCEL_ENV === "production" && [...hostnames].some(host => !PRODUCTION_HOSTS.has(host))) return false;
  try {
    const response = await fetchImpl(SITEVERIFY, {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams({ secret, response: token }),
      signal: AbortSignal.timeout(10_000),
      cache: "no-store",
    });
    if (!response.ok) return false;
    const result = await response.json();
    return result?.success === true && result.action === action && hostnames.has(result.hostname);
  } catch {
    return false;
  }
}
