import { articleContent, type ArticleBlock } from "@/lib/articles/content";
import { articleFaq } from "@/lib/articles/faq";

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

function snippetAround(text: string, query: string): string {
  const index = text.toLowerCase().indexOf(query);
  if (index < 0) return "";
  const start = Math.max(0, index - 42);
  const end = Math.min(text.length, index + query.length + 78);
  let slice = text.slice(start, end).replace(/\s+/g, " ").trim();
  if (start > 0) slice = `…${slice}`;
  if (end < text.length) slice = `${slice}…`;
  return slice;
}

let corpus: { id: string; text: string }[] | null = null;

function getCorpus() {
  if (corpus) return corpus;
  corpus = Object.entries(articleContent).map(([id, blocks]) => {
    const faq = (articleFaq[id] ?? [])
      .map((entry) => `${entry.question}\n${entry.answer}`)
      .join("\n");
    return { id, text: `${textOf(blocks)}\n${faq}` };
  });
  return corpus;
}

/** Articles whose body or FAQ contains the query, with the sentence it was found in. */
export function searchArticles(query: string): ArticleSearchHit[] {
  const q = query.trim().toLowerCase();
  if (q.length < 2) return [];
  return getCorpus()
    .filter((entry) => entry.text.toLowerCase().includes(q))
    .map((entry) => ({ id: entry.id, snippet: snippetAround(entry.text, q) }));
}
