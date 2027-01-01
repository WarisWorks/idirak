import { Resend } from "resend";
import { getNewsletterConfig } from "@/lib/newsletter/config";
import { FormInputError, confirmationIdempotencyKey, formEvent, issueConfirmation, readFormJSON, validEmail } from "@/lib/public-form-security.mjs";

import { verifyTurnstile } from "@/lib/turnstile.mjs";
import { confirmationOrigin, permittedNewsletterRecipient } from "@/lib/newsletter/confirmation-origin.mjs";

export const runtime = "nodejs";
function reply(ok: boolean, code?: string, status = 200) {
  formEvent("newsletter_request", code ?? "accepted", status);
  return Response.json({ ok, ...(code ? { code } : {}) }, { status, headers: { "Cache-Control": "no-store" } });
}

export async function POST(request: Request) {
  let payload: Record<string, unknown>;
  try {
    payload = await readFormJSON(request, 4096);
  } catch (error) {
    if (error instanceof FormInputError) return reply(false, error.code, error.status);
    return reply(false, "invalid_request", 400);
  }
  if (typeof payload.company === "string" && payload.company.trim()) {
    formEvent("newsletter_request", "honeypot", 200);
    return Response.json({ ok: true }, { headers: { "Cache-Control": "no-store" } });
  }
  if (payload.company !== undefined && typeof payload.company !== "string") return reply(false, "invalid_request", 400);
  const email = typeof payload.email === "string" ? payload.email.toLowerCase() : "";
  if (!validEmail(email)) return reply(false, "invalid_email", 400);
  const origin = confirmationOrigin();
  if (!origin || !permittedNewsletterRecipient(email)) return reply(false, "temporarily_unavailable", 503);
  if (!(await verifyTurnstile(payload.turnstileToken, "newsletter"))) return reply(false, "verification_failed", 403);
  const secret = process.env.NEWSLETTER_CONFIRM_SECRET?.trim();
  if (!secret || secret.length < 32) return reply(false, "temporarily_unavailable", 503);

  try {
    const config = getNewsletterConfig();
    const resend = new Resend(config.apiKey);
    const token = issueConfirmation(email, secret);
    const url = new URL("/api/newsletter/confirm", origin);
    url.searchParams.set("token", token);
    const sent = await resend.emails.send({
      from: config.from, to: email,
      subject: "Idirak — Confirm your newsletter subscription",
      text: [
        "ئىدراك خەۋەرلىرىگە مۇشتەرى بولۇشنى جەزملەشتۈرۈڭ.",
        "Please confirm your Idirak newsletter subscription by opening the link and selecting Confirm.",
        url.toString(),
        "If you did not request this, ignore this email. The link expires shortly.",
      ].join("\n\n"),
      ...(config.replyTo ? { replyTo: config.replyTo } : {}),
    }, { idempotencyKey: confirmationIdempotencyKey(token) });
    if (sent.error) return reply(false, "temporarily_unavailable", 503);
    return reply(true);
  } catch {
    return reply(false, "temporarily_unavailable", 503);
  }
}
