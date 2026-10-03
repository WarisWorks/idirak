import { articleContent, type ArticleBlock } from "@/lib/articles/content";
import { articleFaq } from "@/lib/articles/faq";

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

let corpus: { id: string; text: string }[] | null = null;

function getCorpus() {
  if (corpus) return corpus;
  corpus = Object.entries(articleContent).map(([id, blocks]) => {
    const faq = (articleFaq[id] ?? [])
      .map((entry) => `${entry.question}\n${entry.answer}`)
      .join("\n");
    return { id, text: `${textOf(blocks)}\n${faq}`.toLowerCase() };
  });
  return corpus;
}

/** Article ids whose body or FAQ contains the query. Titles are matched on the page. */
export function searchArticleIds(query: string): string[] {
  const q = query.trim().toLowerCase();
  if (q.length < 2) return [];
  return getCorpus().filter((entry) => entry.text.includes(q)).map((entry) => entry.id);
}
