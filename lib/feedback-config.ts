import "server-only";

export function getFeedbackConfig(env: NodeJS.ProcessEnv = process.env) {
  const apiKey = env.RESEND_FEEDBACK_API_KEY?.trim() || env.RESEND_API_KEY?.trim();
  const from = env.NEWSLETTER_FROM?.trim();
  const to = env.FEEDBACK_TO?.trim() || env.NEWSLETTER_REPLY_TO?.trim();
  return apiKey && from && to ? { apiKey, from, to } : null;
}
