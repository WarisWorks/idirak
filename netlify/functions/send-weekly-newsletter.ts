import type { Config } from "@netlify/functions";
import { Resend } from "resend";
import { getNewsletterConfig } from "../../lib/newsletter/config";
import { getWeeklyNewsletter } from "../../lib/newsletter/weekly-content";

const sendWeeklyNewsletter = async () => {
  try {
    const config = getNewsletterConfig();
    const newsletter = getWeeklyNewsletter();
    const resend = new Resend(config.apiKey);
    const broadcasts = await resend.broadcasts.list({ limit: 100 });

    if (broadcasts.error) {
      throw new Error(
        `Could not list broadcasts: ${broadcasts.error.name} ${broadcasts.error.message}`
      );
    }

    const existing = broadcasts.data.data.find(
      (broadcast) =>
        broadcast.name === newsletter.name &&
        broadcast.segment_id === config.segmentId
    );

    if (existing) {
      console.log(
        `Newsletter ${newsletter.name} already exists (${existing.id}).`
      );
      return Response.json({
        ok: true,
        status: "already_sent",
        broadcastId: existing.id,
      });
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
        `Could not send broadcast: ${sent.error.name} ${sent.error.message}`
      );
    }

    console.log(`Sent ${newsletter.name} as broadcast ${sent.data.id}.`);
    return Response.json({
      ok: true,
      status: "sent",
      broadcastId: sent.data.id,
    });
  } catch (error) {
    console.error("Weekly newsletter failed", error);
    return Response.json({ ok: false }, { status: 500 });
  }
};

export default sendWeeklyNewsletter;

export const config: Config = {
  // Monday 00:00 UTC, which is Monday 09:00 in Japan.
  schedule: "0 0 * * 1",
};
