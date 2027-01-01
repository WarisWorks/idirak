const PRODUCTION_ORIGIN = "https://www.idirak.com";

// Preview signup may send real messages only to the explicitly approved test address.
// The preview confirmation link is fixed to its branch alias, never the request Host.
export function confirmationOrigin(env = process.env) {
  if (env.VERCEL_ENV !== "preview") return PRODUCTION_ORIGIN;
  const configured = env.NEWSLETTER_CONFIRM_ORIGIN?.trim();
  if (!configured) return null;
  try {
    const url = new URL(configured);
    const hosts = (env.TURNSTILE_HOSTNAMES ?? "").split(",").map(host => host.trim());
    return url.protocol === "https:" && url.origin === configured &&
      hosts.includes(url.hostname) && url.hostname.endsWith(".vercel.app") ? url.origin : null;
  } catch {
    return null;
  }
}
export function permittedNewsletterRecipient(email, env = process.env) {
  if (env.VERCEL_ENV !== "preview") return true;
  const allowed = env.NEWSLETTER_TEST_RECIPIENT?.trim().toLowerCase();
  return !!allowed && email === allowed;
}
