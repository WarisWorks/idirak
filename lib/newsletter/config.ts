export type NewsletterConfig = {
  apiKey: string;
  from: string;
  replyTo?: string;
  segmentId: string;
  topicId?: string;
};

export class NewsletterConfigurationError extends Error {
  constructor(readonly missingVariables: string[]) {
    super(
      `Missing newsletter environment variables: ${missingVariables.join(", ")}`
    );
    this.name = "NewsletterConfigurationError";
  }
}

export function getNewsletterConfig(
  env: NodeJS.ProcessEnv = process.env
): NewsletterConfig {
  const apiKey = env.RESEND_API_KEY?.trim();
  const segmentId = env.RESEND_NEWSLETTER_SEGMENT_ID?.trim();
  const from = env.NEWSLETTER_FROM?.trim();
  const missingVariables = [
    !apiKey && "RESEND_API_KEY",
    !segmentId && "RESEND_NEWSLETTER_SEGMENT_ID",
    !from && "NEWSLETTER_FROM",
  ].filter((name): name is string => Boolean(name));

  if (!apiKey || !segmentId || !from) {
    throw new NewsletterConfigurationError(missingVariables);
  }

  return {
    apiKey,
    segmentId,
    from,
    replyTo: env.NEWSLETTER_REPLY_TO?.trim() || undefined,
    topicId: env.RESEND_NEWSLETTER_TOPIC_ID?.trim() || undefined,
  };
}
