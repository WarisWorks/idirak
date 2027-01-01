import { Resend } from "resend";
import { FEEDBACK_CONTACT_MAX, FEEDBACK_KIND_LABELS, FEEDBACK_MESSAGE_MAX, isFeedbackKind } from "@/lib/feedback";
import { getFeedbackConfig } from "@/lib/feedback-config";
import { FormInputError, formEvent, readFormJSON, validEmail } from "@/lib/public-form-security.mjs";

import { verifyTurnstile } from "@/lib/turnstile.mjs";

export const runtime = "nodejs";

function reply(ok: boolean, code?: string, status = 200) {
  formEvent("feedback", code ?? "accepted", status);
  return Response.json({ ok, ...(code ? { code } : {}) }, {
    status, headers: { "Cache-Control": "no-store" },
  });
}

export async function POST(request: Request) {
  let payload: Record<string, unknown>;
  try {
    payload = await readFormJSON(request, 16_384);
  } catch (error) {
    if (error instanceof FormInputError) return reply(false, error.code, error.status);
    return reply(false, "invalid_request", 400);
  }

  if (typeof payload.company === "string" && payload.company.trim()) {
    formEvent("feedback", "honeypot", 200);
    return Response.json({ ok: true }, { headers: { "Cache-Control": "no-store" } });
  }
  if (payload.company !== undefined && typeof payload.company !== "string") return reply(false, "invalid_request", 400);
  const { kind, language, page } = payload;
  const message = typeof payload.message === "string" ? payload.message.trim() : "";
  const contact = typeof payload.contact === "string" ? payload.contact : "";
  if (!isFeedbackKind(kind) || (language !== "en" && language !== "uy") ||
      typeof page !== "string" || !page.startsWith("/") || page.startsWith("//") ||
      page.length > 300 || /[\x00-\x1f\x7f]/.test(page) ||
      (payload.contact !== undefined && typeof payload.contact !== "string")) {
    return reply(false, "invalid_request", 400);
  }
  if (message.length < 3 || message.length > FEEDBACK_MESSAGE_MAX || /\x00/.test(message)) return reply(false, "invalid_message", 400);
  if (contact && (contact.length > FEEDBACK_CONTACT_MAX || !validEmail(contact))) return reply(false, "invalid_email", 400);

  if (!(await verifyTurnstile(payload.turnstileToken, "feedback"))) return reply(false, "verification_failed", 403);

  const config = getFeedbackConfig();
  if (!config) return reply(false, "temporarily_unavailable", 503);
  try {
    const label = FEEDBACK_KIND_LABELS[kind].en;
    const sent = await new Resend(config.apiKey).emails.send({
      from: config.from, to: config.to,
      subject: `Idirak feedback: ${label}`,
      text: [
        `Kind: ${label}`,
        `Site language: ${language === "uy" ? "Uyghur" : "English"}`,
        `Page: ${page}`, `Reply to: ${contact || "(not given)"}`, "", message,
      ].join("\n"),
      ...(contact ? { replyTo: contact } : {}),
    });
    if (sent.error) return reply(false, "temporarily_unavailable", 503);
    return reply(true);
  } catch {
    return reply(false, "temporarily_unavailable", 503);
  }
}
