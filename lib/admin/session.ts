import crypto from "node:crypto";

/**
 * The admin session is an encrypted, authenticated cookie (AES-256-GCM, key
 * derived from ADMIN_SESSION_SECRET). It carries the signed-in GitHub login
 * and the user's GitHub token, so the token never reaches the browser's
 * JavaScript and the server needs no database. Tampering or a wrong key makes
 * it unreadable; it also carries its own expiry.
 */

export const SESSION_COOKIE = "idirak_admin";
export const STATE_COOKIE = "idirak_admin_oauth";
/** GitHub App user tokens last 8 hours; the session never outlives that. */
export const SESSION_SECONDS = 8 * 60 * 60;

export interface AdminSession {
  login: string;
  token: string;
  /** Expiry, seconds since the epoch. */
  exp: number;
}

function keyFrom(secret: string) {
  return crypto.createHash("sha256").update(`idirak-admin-session:${secret}`).digest();
}

export function sealSession(session: AdminSession, secret: string) {
  const iv = crypto.randomBytes(12);
  const cipher = crypto.createCipheriv("aes-256-gcm", keyFrom(secret), iv);
  const body = Buffer.concat([cipher.update(JSON.stringify(session), "utf8"), cipher.final()]);
  return [iv, cipher.getAuthTag(), body].map((part) => part.toString("base64url")).join(".");
}

export function unsealSession(value: string | undefined, secret: string, now = Date.now()): AdminSession | null {
  if (!value) return null;
  const parts = value.split(".");
  if (parts.length !== 3) return null;
  try {
    const [iv, tag, body] = parts.map((part) => Buffer.from(part, "base64url"));
    if (iv.length !== 12 || tag.length !== 16) return null;
    const decipher = crypto.createDecipheriv("aes-256-gcm", keyFrom(secret), iv);
    decipher.setAuthTag(tag);
    const json = Buffer.concat([decipher.update(body), decipher.final()]).toString("utf8");
    const session = JSON.parse(json) as AdminSession;
    if (typeof session.login !== "string" || typeof session.token !== "string") return null;
    if (typeof session.exp !== "number" || session.exp * 1000 <= now) return null;
    return session;
  } catch {
    return null;
  }
}

export function randomState() {
  return crypto.randomBytes(24).toString("base64url");
}

/** Constant-time string comparison for the OAuth state. */
export function safeEqual(a: string | undefined, b: string | undefined) {
  if (!a || !b) return false;
  const left = Buffer.from(a);
  const right = Buffer.from(b);
  return left.length === right.length && crypto.timingSafeEqual(left, right);
}
