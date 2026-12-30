import "server-only";
import { Resend, type ErrorResponse } from "resend";
import type { NewsletterConfig } from "@/lib/newsletter/config";
import { getNewsletterWelcomeEmail } from "@/lib/newsletter/welcome-content";

type ResendOperation = {
  error: ErrorResponse | null;
};

type SubscriptionResult = {
  contactId: string;
  shouldSendWelcome: boolean;
};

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

export async function subscribeContact(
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

export async function sendWelcomeEmail(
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
