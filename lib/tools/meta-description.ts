/**
 * Search snippets are cut at roughly 160 characters, so anything past that is
 * never shown. A guide's opening paragraph runs to 200–300, which made Google
 * cut the Uyghur mid-word and hid the English line entirely.
 *
 * Instead: the guide's first Uyghur sentence leads, the English catalogue line
 * follows when both fit, and the Uyghur sentence stands alone when they do
 * not. Only a single sentence longer than the limit is shortened, at a word
 * boundary.
 */
export const META_DESCRIPTION_LIMIT = 160;

/** The text up to and including the first sentence-ending mark. */
export function firstSentence(text: string): string {
  const trimmed = text.trim();
  // A mark only ends a sentence when whitespace or the end follows it, so
  // "1.7 مېتىر" and "Next.js" stay whole.
  const match = trimmed.match(/^[\s\S]*?[.!?؟](?=\s|$)/);
  return match ? match[0] : trimmed;
}

function shortenAtWord(text: string, limit: number): string {
  if (text.length <= limit) return text;
  const cut = text.slice(0, limit - 1);
  const lastSpace = cut.lastIndexOf(" ");
  return `${(lastSpace > 0 ? cut.slice(0, lastSpace) : cut).replace(/[\s،,;:—-]+$/, "")}…`;
}

export function toolMetaDescription(
  lead: string,
  english: string,
  limit: number = META_DESCRIPTION_LIMIT,
): string {
  const sentence = firstSentence(lead);
  const both = `${sentence} ${english.trim()}`.trim();
  if (both.length <= limit) return both;
  return shortenAtWord(sentence, limit);
}
