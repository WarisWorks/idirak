/**
 * Search results show roughly 60 characters of a title and 160 of a
 * description; anything past that is cut. Pages here are bilingual, and
 * joining the Uyghur and English copy ran most titles to 70–130 characters and
 * most descriptions to 170–280, so Google cut the Uyghur mid-word and the
 * English never showed.
 *
 * Instead: the lead language's first sentence comes first, the other language
 * follows when both fit, and the lead stands alone when they do not. Only a
 * single sentence longer than the limit is shortened, at a word boundary. The
 * full copy stays on the page, where Google can still quote it for a query the
 * tag does not match.
 */
export const META_DESCRIPTION_LIMIT = 160;
export const META_TITLE_LIMIT = 60;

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

export function metaDescription(
  lead: string,
  second: string,
  limit: number = META_DESCRIPTION_LIMIT,
): string {
  const sentence = firstSentence(lead);
  const both = `${sentence} ${second.trim()}`.trim();
  if (both.length <= limit) return both;
  return shortenAtWord(sentence, limit);
}

/**
 * The first candidate that fits, most complete first. A title is never cut
 * mid-phrase: when even the last candidate is too long it is used whole, and
 * the search engine truncates it.
 */
export function metaTitle(
  candidates: readonly string[],
  limit: number = META_TITLE_LIMIT,
): string {
  return candidates.find((candidate) => candidate.length <= limit) ?? candidates[candidates.length - 1];
}
