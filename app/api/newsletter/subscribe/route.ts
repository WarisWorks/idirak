import { Resend, type ErrorResponse } from "resend";
import {
  getNewsletterConfig,
  NewsletterConfigurationError,
  type NewsletterConfig,
} from "@/lib/newsletter/config";
import { getNewsletterWelcomeEmail } from "@/lib/newsletter/welcome-content";

export const runtime = "nodejs";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const ALLOWED_PRODUCTION_ORIGINS = new Set([
  "https://idirak.com",
  "https://www.idirak.com",
]);

type ResendOperation = {
  error: ErrorResponse | null;
};

type SubscriptionResult = {
  contactId: string;
  shouldSendWelcome: boolean;
};

function jsonResponse(
  body: { ok: boolean; code?: string },
  status = 200
) {
  return Response.json(body, {
    status,
    headers: { "Cache-Control": "no-store" },
  });
}

function throwProviderError(operation: string, error: ErrorResponse): never {
  throw new Error(
    `${operation} failed: ${error.name} (${error.statusCode ?? "unknown"}) ${error.message}`
  );
}

function assertProviderSuccess(
  operation: string,
  result: ResendOperation
): void {
  if (result.error) {
    throwProviderError(operation, result.error);
  }
}

async function refreshExistingContact(
  resend: Resend,
  config: NewsletterConfig,
  contactId: string
) {
  const segments = await resend.contacts.segments.list({
    contactId,
    limit: 100,
  });
  assertProviderSuccess("List contact segments", segments);

  const operations: Promise<ResendOperation>[] = [
    resend.contacts.update({ id: contactId, unsubscribed: false }),
  ];

  if (!segments.data?.data.some(({ id }) => id === config.segmentId)) {
    operations.push(
      resend.contacts.segments.add({
        contactId,
        segmentId: config.segmentId,
      })
    );
  }

  if (config.topicId) {
    operations.push(
      resend.contacts.topics.update({
        id: contactId,
        topics: [{ id: config.topicId, subscription: "opt_in" }],
      })
    );
  }

  const results = await Promise.all(operations);
  results.forEach((result, index) =>
    assertProviderSuccess(`Update contact operation ${index + 1}`, result)
  );
}

async function subscribeContact(
  resend: Resend,
  config: NewsletterConfig,
  email: string
): Promise<SubscriptionResult> {
  const existing = await resend.contacts.get({ email });

  if (existing.data) {
    const shouldSendWelcome = existing.data.unsubscribed;
    await refreshExistingContact(resend, config, existing.data.id);
    return { contactId: existing.data.id, shouldSendWelcome };
  }

  if (existing.error?.statusCode !== 404) {
    throwProviderError("Find contact", existing.error);
  }

  const created = await resend.contacts.create({
    email,
    unsubscribed: false,
    segments: [{ id: config.segmentId }],
    ...(config.topicId
      ? {
          topics: [{ id: config.topicId, subscription: "opt_in" as const }],
        }
      : {}),
  });

  if (!created.error) {
    return { contactId: created.data.id, shouldSendWelcome: true };
  }

  // Two simultaneous submissions can both miss the first lookup. Re-check so
  // the second request becomes an idempotent subscription instead of an error.
  const racedContact = await resend.contacts.get({ email });
  if (racedContact.data) {
    await refreshExistingContact(resend, config, racedContact.data.id);
    return { contactId: racedContact.data.id, shouldSendWelcome: false };
  }

  throwProviderError("Create contact", created.error);
}

async function sendWelcomeEmail(
  resend: Resend,
  config: NewsletterConfig,
  email: string,
  contactId: string,
) {
  const welcome = getNewsletterWelcomeEmail();
  const sent = await resend.emails.send(
    {
      from: config.from,
      to: email,
      subject: welcome.subject,
      html: welcome.html,
      text: welcome.text,
      ...(config.replyTo ? { replyTo: config.replyTo } : {}),
      ...(config.topicId ? { topicId: config.topicId } : {}),
    },
    { idempotencyKey: `newsletter-welcome/${contactId}` },
  );

  assertProviderSuccess("Send welcome email", sent);
}

function hasAllowedOrigin(request: Request) {
  const origin = request.headers.get("origin");
  if (!origin) return true;

  try {
    return (
      origin === new URL(request.url).origin ||
      ALLOWED_PRODUCTION_ORIGINS.has(origin)
    );
  } catch {
    return false;
  }
}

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

  try {
    const config = getNewsletterConfig();
    const resend = new Resend(config.apiKey);
    const subscription = await subscribeContact(resend, config, email);

    if (subscription.shouldSendWelcome) {
      try {
        await sendWelcomeEmail(
          resend,
          config,
          email,
          subscription.contactId,
        );
      } catch (error) {
        // The contact is already subscribed, so a welcome-email outage should
        // not make the form claim that the subscription itself failed.
        console.error("Newsletter welcome email failed", error);
      }
    }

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
