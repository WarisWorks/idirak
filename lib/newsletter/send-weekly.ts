import { Resend } from "resend";
import { getNewsletterConfig } from "./config";
import { getWeeklyNewsletter } from "./weekly-content";

export async function sendWeeklyNewsletter(date = new Date()) {
  const config = getNewsletterConfig();
  const newsletter = getWeeklyNewsletter(date);
  const resend = new Resend(config.apiKey);
  const broadcasts = await resend.broadcasts.list({ limit: 100 });

  if (broadcasts.error) {
    throw new Error(
      `Could not list broadcasts: ${broadcasts.error.name} ${broadcasts.error.message}`,
    );
  }

  const existing = broadcasts.data.data.find(
    (broadcast) =>
      broadcast.name === newsletter.name &&
      broadcast.segment_id === config.segmentId,
  );

  if (existing) {
    console.log(
      `Newsletter ${newsletter.name} already exists (${existing.id}).`,
    );
    return {
      status: "already_sent" as const,
      broadcastId: existing.id,
    };
  }

  const sent = await resend.broadcasts.create({
    segmentId: config.segmentId,
    topicId: config.topicId,
    from: config.from,
    ...(config.replyTo ? { replyTo: config.replyTo } : {}),
    name: newsletter.name,
    subject: newsletter.subject,
    previewText: newsletter.previewText,
    html: newsletter.html,
    text: newsletter.text,
    send: true,
  });

  if (sent.error) {
    throw new Error(
      `Could not send broadcast: ${sent.error.name} ${sent.error.message}`,
    );
  }

  console.log(`Sent ${newsletter.name} as broadcast ${sent.data.id}.`);
  return {
    status: "sent" as const,
    broadcastId: sent.data.id,
  };
}
