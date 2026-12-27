import { Resend } from "resend";
import { getNewsletterConfig } from "@/lib/newsletter/config";
import { getNewsletterConfirmPage } from "@/lib/newsletter/confirm-content";
import { readConfirmToken } from "@/lib/newsletter/confirm-token.mjs";
import { sendWelcomeEmail, subscribeContact } from "@/lib/newsletter/contacts";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

function page(html: string, status = 200) {
  return new Response(html, {
    status,
    headers: {
      "Content-Type": "text/html; charset=utf-8",
      "Cache-Control": "no-store",
      "Content-Security-Policy":
        "default-src 'none'; style-src 'unsafe-inline'; form-action 'self'; frame-ancestors 'none'; base-uri 'none'",
      // The address bar holds the token; do not pass it on.
      "Referrer-Policy": "no-referrer",
      "X-Robots-Tag": "noindex",
    },
  });
}

/** Only asks: mail scanners open links, so opening one must not subscribe. */
export async function GET(request: Request) {
  try {
    const token = new URL(request.url).searchParams.get("token");
    const { apiKey } = getNewsletterConfig();
    return token && readConfirmToken(token, apiKey)
      ? page(getNewsletterConfirmPage("ask", token))
      : page(getNewsletterConfirmPage("invalid"), 400);
  } catch (error) {
    console.error("Newsletter confirmation page failed", error);
    return page(getNewsletterConfirmPage("error"), 503);
  }
}

export async function POST(request: Request) {
  let token: FormDataEntryValue | null;
  try {
    token = (await request.formData()).get("token");
  } catch {
    return page(getNewsletterConfirmPage("invalid"), 400);
  }

  try {
    const config = getNewsletterConfig();
    const email = readConfirmToken(token, config.apiKey);
    if (!email) return page(getNewsletterConfirmPage("invalid"), 400);

    const resend = new Resend(config.apiKey);
    const subscription = await subscribeContact(resend, config, email);
    if (subscription.shouldSendWelcome) {
      try {
        await sendWelcomeEmail(resend, config, email, subscription.contactId);
      } catch (error) {
        // Already subscribed, so a welcome-email outage is not a failure.
        console.error("Newsletter welcome email failed", error);
      }
    }
    return page(getNewsletterConfirmPage("done"));
  } catch (error) {
    console.error("Newsletter confirmation failed", error);
    return page(getNewsletterConfirmPage("error"), 503);
  }
}
