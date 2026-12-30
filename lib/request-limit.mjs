/**
 * Small in-memory rate limiter for the public form routes.
 *
 * Counts live in one server instance, so this slows a script down but is not a
 * site-wide guarantee: several instances each keep their own count, and a
 * restart clears it. A platform firewall rule is the durable limit
 * (README.md, "Form protection").
 */

const MAX_TRACKED_CLIENTS = 5_000;

/**
 * @param {{ windowMs: number, perClient: number, total: number }} options
 */
export function createRequestLimiter({ windowMs, perClient, total }) {
  /** @type {Map<string, number>} */
  const clients = new Map();
  let windowStart = 0;
  let count = 0;

  /**
   * Records a request. Returns 0 when it is allowed, otherwise the number of
   * seconds to wait.
   * @param {string} client
   */
  return function check(client, now = Date.now()) {
    if (now - windowStart >= windowMs) {
      windowStart = now;
      count = 0;
      clients.clear();
    }

    const used = clients.get(client) ?? 0;
    const full = !clients.has(client) && clients.size >= MAX_TRACKED_CLIENTS;
    if (used >= perClient || count >= total || full) {
      return Math.max(1, Math.ceil((windowStart + windowMs - now) / 1000));
    }

    clients.set(client, used + 1);
    count += 1;
    return 0;
  };
}

/**
 * The visitor's address as the hosting platform reports it. Each platform
 * overwrites its own header, but passes the other's through from the visitor,
 * so only the current platform's header is trusted.
 * @param {Request} request
 * @param {Record<string, string | undefined>} env
 */
export function clientAddress(request, env = process.env) {
  const header = env.VERCEL ? "x-real-ip" : "x-nf-client-connection-ip";
  return (
    request.headers.get(header)?.trim() ||
    request.headers.get("x-forwarded-for")?.split(",")[0].trim() ||
    "unknown"
  );
}
