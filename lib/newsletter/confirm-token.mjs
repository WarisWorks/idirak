import { createHash, createHmac, timingSafeEqual } from "node:crypto";

/**
 * Signed, expiring newsletter confirmation tokens, so an address is only
 * subscribed after its owner agrees and nothing has to be stored meanwhile.
 *
 * The signing key is derived from the Resend API key, which needs no extra
 * setup. Replacing that key invalidates links that are still unconfirmed.
 */

const DAY_MS = 24 * 60 * 60 * 1000;
const VALID_DAYS = 3;

/** @param {string} payload @param {string} secret */
function sign(payload, secret) {
  const key = createHmac("sha256", secret)
    .update("idirak-newsletter-confirm/v1")
    .digest();
  return createHmac("sha256", key).update(payload).digest();
}

/**
 * The same address gets the same token all (UTC) day, which lets the email
 * provider recognise repeated requests as one.
 * @param {string} email @param {string} secret
 */
export function createConfirmToken(email, secret, now = Date.now()) {
  const expires = (Math.floor(now / DAY_MS) + VALID_DAYS) * DAY_MS;
  const payload = `${Buffer.from(email, "utf8").toString("base64url")}.${expires}`;
  return `${payload}.${sign(payload, secret).toString("base64url")}`;
}

/**
 * The confirmed address, or null for a forged, altered or expired token.
 * @param {unknown} token @param {string} secret
 * @returns {string | null}
 */
export function readConfirmToken(token, secret, now = Date.now()) {
  if (typeof token !== "string" || token.length > 600) return null;
  const parts = token.split(".");
  if (parts.length !== 3) return null;
  const [email, expires, signature] = parts;
  const given = Buffer.from(signature, "base64url");
  const expected = sign(`${email}.${expires}`, secret);
  if (given.length !== expected.length || !timingSafeEqual(given, expected)) {
    return null;
  }
  if (!(Number(expires) > now)) return null;
  return Buffer.from(email, "base64url").toString("utf8");
}

/**
 * One confirmation email per address per day: Resend drops a repeat that
 * carries the same key, whichever server instance sends it.
 * @param {string} email
 */
export function confirmEmailKey(email, now = Date.now()) {
  const hash = createHash("sha256").update(email).digest("hex");
  return `newsletter-confirm/${Math.floor(now / DAY_MS)}/${hash}`;
}
