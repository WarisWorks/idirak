/**
 * Uyghur tech word of the day.
 *
 * Every word is a row of the AI glossary article
 * (content/articles/uyghur-ai-glossary.json), so adding a row there adds a
 * word here, and the word's "see it in the glossary" link lands on that row:
 * the glossary page gives each row the id `glossarySlug(english)`, and so
 * does this file.
 *
 * This file has no imports, so tests can load it on its own; the glossary
 * data is attached in lib/glossary-words.ts. It is free of anything
 * server-only: the homepage card picks the day's word in the browser, while
 * the share pages, their images and the newsletter pick it on the server.
 */

export interface GlossaryWord {
  /** `glossarySlug` of the English term: the URL segment and the glossary anchor. */
  id: string;
  en: string;
  uy: string;
  /** One-sentence explanation, in Uyghur. */
  definition: string;
  /** The glossary section the row sits in, in Uyghur ("ئاساسىي ئۇقۇملار"). */
  topic: string;
}

export const GLOSSARY_ARTICLE_PATH = "/articles/uyghur-ai-glossary";
export const WORD_PATH = "/word";

export type GlossaryBlock =
  | { type: "heading"; text: string; level?: number }
  | { type: "table"; rows: string[][] }
  | { type: string };

/** `slug` must be the glossary's own `glossarySlug`, so the anchors agree. */
export function readGlossaryWords(
  blocks: readonly GlossaryBlock[],
  slug: (english: string) => string,
): GlossaryWord[] {
  const words: GlossaryWord[] = [];
  const seen = new Set<string>();
  let topic = "";

  for (const block of blocks) {
    if (block.type === "heading" && "text" in block && block.level === 2) {
      topic = block.text;
      continue;
    }
    if (block.type !== "table" || !("rows" in block)) continue;
    const [header, ...rows] = block.rows;
    // Only the glossary tables, whose first column is the English term.
    if (header?.[0] !== "ئىنگلىزچە") continue;
    for (const [en = "", uy = "", definition = ""] of rows) {
      const id = slug(en);
      // A repeated id would be a second row with the same anchor; the first
      // one is the row the glossary link reaches, so it is the one kept.
      if (!id || !uy.trim() || !definition.trim() || seen.has(id)) continue;
      seen.add(id);
      words.push({ id, en: en.trim(), uy: uy.trim(), definition: definition.trim(), topic });
    }
  }
  return words;
}

export function wordPath(word: Pick<GlossaryWord, "id">) {
  return `${WORD_PATH}/${word.id}`;
}

export function glossaryAnchorPath(word: Pick<GlossaryWord, "id">) {
  return `${GLOSSARY_ARTICLE_PATH}#${word.id}`;
}

/** Calendar date YYYY-MM-DD in Asia/Tokyo, the day the site's news uses too. */
export function tokyoDay(now: Date = new Date()): string {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Tokyo",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(now);
}

function gcd(a: number, b: number): number {
  return b === 0 ? a : gcd(b, a % b);
}

/**
 * Steps through the list in a fixed scrambled order: every word once before
 * any repeats, and neighbouring days rarely land in the same glossary section
 * (the rows are grouped by topic, so walking them in order would spend a week
 * on one subject).
 */
function strideFor(count: number) {
  for (let stride = 29; stride < 29 + count; stride += 1) {
    if (gcd(stride, count) === 1) return stride % count || 1;
  }
  return 1;
}

/** The word for a calendar day ("2026-11-21"); the same for every visitor that day. */
export function wordForDay(day: string, words: readonly GlossaryWord[]): GlossaryWord {
  const [year, month, date] = day.split("-").map(Number);
  const dayNumber = Math.floor(Date.UTC(year, month - 1, date) / 86_400_000);
  const count = words.length;
  const index = (((dayNumber * strideFor(count)) % count) + count) % count;
  return words[index];
}
