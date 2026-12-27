import { createHash } from "node:crypto";
import { Resend } from "resend";
import {
  FEEDBACK_CONTACT_MAX,
  FEEDBACK_KIND_LABELS,
  FEEDBACK_MESSAGE_MAX,
  getFeedbackConfig,
  isFeedbackKind,
} from "@/lib/feedback";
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
 * Community feedback: a tool suggestion, a mistake report or a free comment.
 * The message is emailed as plain text only, so nothing a visitor types is
 * ever rendered as HTML.
 */
export async function POST(request: Request) {
  if (!hasAllowedOrigin(request)) {
    return jsonResponse({ ok: false, code: "forbidden" }, 403);
  }

  const contentLength = Number(request.headers.get("content-length") || 0);
  if (contentLength > 16_384) {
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

  // Honeypot: a filled hidden field means a bot, which is told it succeeded.
  if (typeof payload.company === "string" && payload.company.trim()) {
    return jsonResponse({ ok: true });
  }

  const kind = isFeedbackKind(payload.kind) ? payload.kind : "other";
  const message =
    typeof payload.message === "string" ? payload.message.trim() : "";
  const contact =
    typeof payload.contact === "string" ? payload.contact.trim() : "";
  const language = payload.language === "en" ? "en" : "uy";
  const page =
    typeof payload.page === "string" ? payload.page.trim().slice(0, 300) : "";

  if (message.length < 3 || message.length > FEEDBACK_MESSAGE_MAX) {
    return jsonResponse({ ok: false, code: "invalid_message" }, 400);
  }

  if (
    contact &&
    (contact.length > FEEDBACK_CONTACT_MAX || !EMAIL_PATTERN.test(contact))
  ) {
    return jsonResponse({ ok: false, code: "invalid_email" }, 400);
  }

  const retryAfter = checkLimit(clientAddress(request));
  if (retryAfter) {
    return jsonResponse({ ok: false, code: "rate_limited" }, 429, retryAfter);
  }

  const config = getFeedbackConfig();
  if (!config) {
    console.error(
      "Feedback is not configured: set RESEND_API_KEY, NEWSLETTER_FROM and FEEDBACK_TO (or NEWSLETTER_REPLY_TO).",
    );
    return jsonResponse({ ok: false, code: "temporarily_unavailable" }, 503);
  }

  try {
    const resend = new Resend(config.apiKey);
    const label = FEEDBACK_KIND_LABELS[kind].en;
    const text = [
      `Kind: ${label}`,
      `Site language: ${language === "uy" ? "Uyghur" : "English"}`,
      `Page: ${page || "(not given)"}`,
      `Reply to: ${contact || "(not given)"}`,
      "",
      message,
    ].join("\n");
    const sent = await resend.emails.send(
      {
        from: config.from,
        to: config.to,
        subject: `Idirak feedback: ${label}`,
        text,
        ...(contact ? { replyTo: contact } : {}),
      },
      // Resend delivers an identical message only once a day.
      {
        idempotencyKey: `feedback/${createHash("sha256").update(text).digest("hex")}`,
      },
    );

    if (sent.error) {
      throw new Error(`${sent.error.name}: ${sent.error.message}`);
    }

    return jsonResponse({ ok: true });
  } catch (error) {
    console.error("Feedback delivery failed", error);
    return jsonResponse({ ok: false, code: "temporarily_unavailable" }, 503);
  }
}
