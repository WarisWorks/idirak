import { createHmac, timingSafeEqual } from "node:crypto";

const ORIGINS = new Set(["https://idirak.com", "https://www.idirak.com"]);
const EMAIL_LOCAL = /^[A-Za-z0-9!#$%&'*+\-/=?^_`{|}~.]+$/;
const DNS_LABEL = /^[A-Za-z0-9](?:[A-Za-z0-9-]{0,61}[A-Za-z0-9])?$/;

export class FormInputError extends Error {
  constructor(status, code) {
    super(code);
    this.status = status;
    this.code = code;
  }
}

export function hasFormOrigin(request) {
  const origin = request.headers.get("origin");
  if (!origin || origin === "null") return false;
  try {
    return ORIGINS.has(origin) || origin === new URL(request.url).origin;
  } catch {
    return false;
  }
}

export function validEmail(value) {
  if (typeof value !== "string" || value.length > 254 || /[\x00-\x20\x7f]/.test(value)) return false;
  const parts = value.split("@");
  if (parts.length !== 2) return false;
  const [local, domain] = parts;
  if (!local || local.length > 64 || !EMAIL_LOCAL.test(local) ||
      local.startsWith(".") || local.endsWith(".") || local.includes("..")) return false;
  const labels = domain.split(".");
  return labels.length >= 2 && labels.every(label => DNS_LABEL.test(label)) &&
    /^[A-Za-z]{2,63}$/.test(labels.at(-1) ?? "");
}

export async function limitedText(request, maxBytes, mediaType) {
  if (!hasFormOrigin(request)) throw new FormInputError(403, "forbidden");
  if (request.headers.get("content-type")?.split(";")[0]?.trim().toLowerCase() !== mediaType) {
    throw new FormInputError(415, "invalid_request");
  }
  const declared = request.headers.get("content-length");
  if (declared !== null && (!/^\d+$/.test(declared) || Number(declared) > maxBytes)) {
    throw new FormInputError(413, "invalid_request");
  }
  if (!request.body) throw new FormInputError(400, "invalid_request");
  const reader = request.body.getReader();
  const decoder = new TextDecoder("utf-8", { fatal: true });
  let bytes = 0;
  let text = "";
  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      bytes += value.byteLength;
      if (bytes > maxBytes) {
        await reader.cancel().catch(() => {});
        throw new FormInputError(413, "invalid_request");
      }
      text += decoder.decode(value, { stream: true });
    }
    return text + decoder.decode();
  } catch (error) {
    if (error instanceof FormInputError) throw error;
    throw new FormInputError(400, "invalid_request");
  } finally {
    reader.releaseLock();
  }
}

export async function readFormJSON(request, maxBytes) {
  const text = await limitedText(request, maxBytes, "application/json");
  try {
    const body = JSON.parse(text);
    if (!body || typeof body !== "object" || Array.isArray(body)) throw new Error();
    return body;
  } catch {
    throw new FormInputError(400, "invalid_request");
  }
}

export function formEvent(surface, outcome, status) {
  // Intentionally omit raw content, contact addresses, tokens, IP and provider errors.
  console.info("public_form", JSON.stringify({ surface, outcome, status }));
}

const TOKEN_LIFETIME = 30 * 60 * 1000;
function signature(payload, secret) {
  return createHmac("sha256", secret).update("newsletter-confirm:" + payload).digest("base64url");
}

export function issueConfirmation(email, secret, now = Date.now()) {
  if (!validEmail(email) || typeof secret !== "string" || secret.length < 32) throw new Error("Invalid confirmation configuration");
  // Deterministic within a 15-minute window to deduplicate confirmation email retries.
  const bucket = Math.floor(now / (15 * 60 * 1000));
  const payload = Buffer.from(JSON.stringify({ email, exp: bucket * 15 * 60 * 1000 + TOKEN_LIFETIME })).toString("base64url");
  return payload + "." + signature(payload, secret);
}

export function verifyConfirmation(token, secret, now = Date.now()) {
  if (typeof token !== "string" || token.length > 1024 || typeof secret !== "string" || secret.length < 32) return null;
  const parts = token.split(".");
  if (parts.length !== 2 || !parts.every(part => /^[A-Za-z0-9_-]+$/.test(part))) return null;
  const [payload, sig] = parts;
  const expected = Buffer.from(signature(payload, secret));
  const actual = Buffer.from(sig);
  if (actual.length !== expected.length || !timingSafeEqual(actual, expected)) return null;
  try {
    const data = JSON.parse(Buffer.from(payload, "base64url").toString("utf8"));
    if (!validEmail(data.email) || !Number.isSafeInteger(data.exp) || data.exp <= now || data.exp > now + TOKEN_LIFETIME) return null;
    return data.email;
  } catch {
    return null;
  }
}

export function confirmationIdempotencyKey(token) {
  // Signature is a non-reversible identifier, not the email or complete token.
  return "newsletter-confirm/" + token.split(".")[1];
}
