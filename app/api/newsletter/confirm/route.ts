import { Resend } from "resend";
import { getNewsletterConfig } from "@/lib/newsletter/config";
import { subscribeContact, sendWelcomeEmail } from "@/lib/newsletter/subscription";
import { FormInputError, formEvent, limitedText, verifyConfirmation } from "@/lib/public-form-security.mjs";

import { permittedNewsletterRecipient } from "@/lib/newsletter/confirmation-origin.mjs";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

function html(message: string, status = 200, token?: string) {
  // Only a verified base64url token is interpolated; messages are static.
  const form = token ? `<form method="post" action="/api/newsletter/confirm"><input type="hidden" name="token" value="${token}"><button type="submit">جەزملەشتۈرۈش / Confirm subscription</button></form>` : "";
  return new Response(`<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Idirak newsletter</title><body><main><h1>Idirak newsletter</h1><p>${message}</p>${form}<p><a href="https://www.idirak.com/">Idirak</a></p></main></body></html>`, {
    status,
    headers: {
      "Content-Type": "text/html; charset=utf-8",
      "Cache-Control": "no-store",
      "Referrer-Policy": "no-referrer",
      "X-Robots-Tag": "noindex, nofollow",
      "Content-Security-Policy": "default-src 'none'; form-action 'self'; frame-ancestors 'none'; base-uri 'none'",
      "X-Content-Type-Options": "nosniff",
    },
  });
}

function invalid() { return html("This link is invalid or expired. Please request a new subscription email.", 400); }

export async function GET(request: Request) {
  const token = new URL(request.url).searchParams.get("token");
  const secret = process.env.NEWSLETTER_CONFIRM_SECRET?.trim() || "";
  if (!token || !verifyConfirmation(token, secret)) return invalid();
  // GET must never change subscription state (mail scanners may open links).
  return html("Confirm that you want to receive Idirak's weekly newsletter.", 200, token);
}

export async function POST(request: Request) {
  let token: string | null;
  try {
    token = new URLSearchParams(await limitedText(request, 4096, "application/x-www-form-urlencoded")).get("token");
  } catch (error) {
    const status = error instanceof FormInputError ? error.status : 400;
    formEvent("newsletter_confirm", "invalid_request", status);
    return html("Invalid request.", status);
  }
  const email = verifyConfirmation(token, process.env.NEWSLETTER_CONFIRM_SECRET?.trim() || "");
  if (!email || !permittedNewsletterRecipient(email)) {
    formEvent("newsletter_confirm", "invalid_token", 400);
    return invalid();
  }
  try {
    const config = getNewsletterConfig();
    const resend = new Resend(config.apiKey);
    const subscription = await subscribeContact(resend, config, email);
    if (subscription.shouldSendWelcome) {
      try {
        await sendWelcomeEmail(resend, config, email, subscription.contactId);
      } catch {
        formEvent("newsletter_confirm", "welcome_delivery_failed", 200);
      }
    }
    formEvent("newsletter_confirm", "confirmed", 200);
    return html("مۇشتەرى بولدىڭىز! Your newsletter subscription is confirmed.");
  } catch {
    formEvent("newsletter_confirm", "temporarily_unavailable", 503);
    return html("Unable to confirm right now. Please try again shortly.", 503);
  }
}
