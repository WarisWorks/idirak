import { Resend } from "resend";
import {
  getNewsletterConfig,
  NewsletterConfigurationError,
} from "@/lib/newsletter/config";
import { getNewsletterConfirmEmail } from "@/lib/newsletter/confirm-content";
import {
  confirmEmailKey,
  createConfirmToken,
} from "@/lib/newsletter/confirm-token.mjs";
import { assertProviderSuccess } from "@/lib/newsletter/contacts";
import { clientAddress, createRequestLimiter } from "@/lib/request-limit.mjs";

export const runtime = "nodejs";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const ALLOWED_PRODUCTION_ORIGINS = new Set([
  "https://idirak.com",
  "https://www.idirak.com",
]);

const checkLimit = createRequestLimiter({
  windowMs: 10 * 60 * 1000,
  perClient: 5,
  total: 30,
});

function jsonResponse(
  body: { ok: boolean; code?: string },
  status = 200,
  retryAfter?: number,
) {
  return Response.json(body, {
    status,
    headers: {
      "Cache-Control": "no-store",
      ...(retryAfter ? { "Retry-After": String(retryAfter) } : {}),
    },
  });
}

function hasAllowedOrigin(request: Request) {
  const origin = request.headers.get("origin");
  // Browsers always send Origin with a form's POST; simple scripts do not.
  if (!origin) return false;

  try {
    return (
      origin === new URL(request.url).origin ||
      ALLOWED_PRODUCTION_ORIGINS.has(origin)
    );
  } catch {
    return false;
  }
}

/**
 * Emails a confirmation link. The address is only subscribed once its owner
 * confirms (../confirm), so nobody can sign up, or re-subscribe, someone else.
 */
export async function POST(request: Request) {
  if (!hasAllowedOrigin(request)) {
    return jsonResponse({ ok: false, code: "forbidden" }, 403);
  }

  const contentLength = Number(request.headers.get("content-length") || 0);
  if (contentLength > 2_048) {
    return jsonResponse({ ok: false, code: "invalid_request" }, 413);
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return jsonResponse({ ok: false, code: "invalid_request" }, 400);
  }

  if (!body || typeof body !== "object") {
    return jsonResponse({ ok: false, code: "invalid_request" }, 400);
  }

  const payload = body as Record<string, unknown>;
  if (typeof payload.company === "string" && payload.company.trim()) {
    return jsonResponse({ ok: true });
  }

  const email =
    typeof payload.email === "string" ? payload.email.trim().toLowerCase() : "";

  if (!email || email.length > 254 || !EMAIL_PATTERN.test(email)) {
    return jsonResponse({ ok: false, code: "invalid_email" }, 400);
  }

  const retryAfter = checkLimit(clientAddress(request));
  if (retryAfter) {
    return jsonResponse({ ok: false, code: "rate_limited" }, 429, retryAfter);
  }

  try {
    const config = getNewsletterConfig();
    const resend = new Resend(config.apiKey);
    const now = Date.now();
    const confirm = getNewsletterConfirmEmail(
      createConfirmToken(email, config.apiKey, now),
    );
    const sent = await resend.emails.send(
      {
        from: config.from,
        to: email,
        subject: confirm.subject,
        html: confirm.html,
        text: confirm.text,
        ...(config.replyTo ? { replyTo: config.replyTo } : {}),
      },
      { idempotencyKey: confirmEmailKey(email, now) },
    );
    assertProviderSuccess("Send confirmation email", sent);

    return jsonResponse({ ok: true });
  } catch (error) {
    if (error instanceof NewsletterConfigurationError) {
      console.error(error.message);
    } else {
      console.error("Newsletter subscription failed", error);
    }

    return jsonResponse(
      { ok: false, code: "temporarily_unavailable" },
      503
    );
  }
}
