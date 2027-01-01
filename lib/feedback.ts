/**
 * Shared between the community feedback form and /api/feedback, so the form
 * can never offer a kind or a length the route would turn away.
 */
export const FEEDBACK_KINDS = ["tool", "mistake", "other"] as const;
export type FeedbackKind = (typeof FEEDBACK_KINDS)[number];

export const FEEDBACK_MESSAGE_MAX = 2000;
export const FEEDBACK_CONTACT_MAX = 254;

export const FEEDBACK_KIND_LABELS: Record<FeedbackKind, { uy: string; en: string }> = {
  tool: { uy: "قورال تەكلىپ قىلىش", en: "Suggest a tool" },
  mistake: { uy: "خاتالىق مەلۇم قىلىش", en: "Report a mistake" },
  other: { uy: "باشقا پىكىر", en: "Other feedback" },
};

export function isFeedbackKind(value: unknown): value is FeedbackKind {
  return FEEDBACK_KINDS.includes(value as FeedbackKind);
}
