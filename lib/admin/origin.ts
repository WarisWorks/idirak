/**
 * The site origin a request was made to, from the Host / X-Forwarded-* headers
 * the platform sets (Vercel sets x-forwarded-host and x-forwarded-proto).
 * Used to build the OAuth callback URL (GitHub only accepts registered
 * callback URLs, so a spoofed host cannot redirect anywhere) and to check
 * that write requests come from the same origin.
 */
export function requestOrigin(request: Request) {
  const url = new URL(request.url);
  const host = (request.headers.get("x-forwarded-host") ?? request.headers.get("host") ?? url.host).split(",")[0].trim();
  const forwardedProto = request.headers.get("x-forwarded-proto")?.split(",")[0].trim();
  const proto = forwardedProto === "http" || forwardedProto === "https" ? forwardedProto : url.protocol.replace(":", "");
  return `${proto}://${host}`;
}

/** True when a state-changing request carries this site's own Origin header. */
export function isSameOrigin(request: Request) {
  const origin = request.headers.get("origin");
  return Boolean(origin) && origin === requestOrigin(request);
}
