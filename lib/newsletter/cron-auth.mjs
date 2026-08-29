import { createHash, timingSafeEqual } from "node:crypto";

function digest(value) {
  return createHash("sha256").update(value).digest();
}

function matches(value, expected) {
  return timingSafeEqual(digest(value), digest(expected));
}

export function getCronAuthorizationStatus(
  request,
  secret = process.env.CRON_SECRET,
) {
  const configuredSecret = secret?.trim();

  if (!configuredSecret) {
    return "misconfigured";
  }

  const authorization = request.headers.get("authorization");
  if (!authorization) {
    return "unauthorized";
  }

  return matches(authorization, `Bearer ${configuredSecret}`)
    ? "authorized"
    : "unauthorized";
}
