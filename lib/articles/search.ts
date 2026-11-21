import { articleContent, type ArticleBlock } from "@/lib/articles/content";
import { articleFaq } from "@/lib/articles/faq";
import {
  findWord,
  foldWithMap,
  searchVariants,
  variantMatches,
  type FoldedText,
} from "@/lib/search-normalize";

export type ArticleSearchHit = {
  id: string;
  snippet: string;
};

function textOf(blocks: ArticleBlock[]): string {
  const parts: string[] = [];
  for (const block of blocks) {
    if (block.type === "table") {
      for (const row of block.rows) parts.push(row.join(" "));
    } else if (block.type === "image") {
      parts.push(block.alt);
    } else {
      parts.push(block.text);
    }
  }
  return parts.join("\n");
}

/**
 * The sentence around a match, cut from the original text: the match was
 * found in the folded text, and `folded.map` leads back to where it started.
 */
function snippetAround(text: string, folded: FoldedText, at: number, length: number): string {
  const startOriginal = folded.map[at] ?? 0;
  const endOriginal = (folded.map[Math.min(at + length, folded.map.length) - 1] ?? startOriginal) + 1;
  const start = Math.max(0, startOriginal - 42);
  const end = Math.min(text.length, endOriginal + 78);
  let slice = text.slice(start, end).replace(/\s+/g, " ").trim();
  if (start > 0) slice = `…${slice}`;
  if (end < text.length) slice = `${slice}…`;
  return slice;
}

let corpus: { id: string; text: string; folded: FoldedText }[] | null = null;

function getCorpus() {
  if (corpus) return corpus;
  corpus = Object.entries(articleContent).map(([id, blocks]) => {
    const faq = (articleFaq[id] ?? [])
      .map((entry) => `${entry.question}\n${entry.answer}`)
      .join("\n");
    const text = `${textOf(blocks)}\n${faq}`;
    return { id, text, folded: foldWithMap(text) };
  });
  return corpus;
}

/**
 * Articles whose body or FAQ contains every word of the query, with the
 * sentence the first word was found in. Matching is folded
 * (lib/search-normalize.ts), so look-alike letters and Latin-script Uyghur
 * find the same articles.
 */
export function searchArticles(query: string): ArticleSearchHit[] {
  if (query.trim().length < 2) return [];
  const variants = searchVariants(query);
  const hits: ArticleSearchHit[] = [];
  for (const entry of getCorpus()) {
    const variant = variants.find((candidate) => variantMatches(entry.folded.text, candidate));
    if (!variant) continue;
    const first = variant.split(" ")[0];
    const at = findWord(entry.folded.text, first);
    hits.push({ id: entry.id, snippet: snippetAround(entry.text, entry.folded, at, first.length) });
  }
  return hits;
}
