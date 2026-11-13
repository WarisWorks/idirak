import fs from "node:fs";
import path from "node:path";

/**
 * Uyghur FAQ entries rendered at the bottom of an article and emitted as
 * FAQPage structured data from the same source.
 *
 * The questions are written the way a Uyghur reader actually types them into a
 * search box ("GPT-6 Astra نېمە؟", "باھاسى قانچە؟"), because that phrasing is
 * what search engines and AI answer engines match against. Answers stay short
 * and factual so they can be quoted whole.
 *
 * Entries live in each article's file, content/articles/<id>.json, under
 * "faq" (next to its "blocks"). Ids must match an article id in
 * public/articles/index.json — enforced by scripts/validate-seo.mjs.
 */
export interface ArticleFaqEntry {
  question: string;
  answer: string;
}

const ARTICLES_DIR = path.join(process.cwd(), "content", "articles");

function readArticleFaq(): Record<string, ArticleFaqEntry[]> {
  const faq: Record<string, ArticleFaqEntry[]> = {};
  const files = fs.existsSync(ARTICLES_DIR)
    ? fs.readdirSync(ARTICLES_DIR).filter((file) => file.endsWith(".json")).sort()
    : [];
  for (const file of files) {
    const data = JSON.parse(fs.readFileSync(path.join(ARTICLES_DIR, file), "utf8"));
    if (data?.faq === undefined) continue;
    if (!Array.isArray(data.faq)) throw new Error(`content/articles/${file}: "faq" must be an array`);
    faq[file.slice(0, -".json".length)] = data.faq;
  }
  return faq;
}

export const articleFaq: Record<string, ArticleFaqEntry[]> = readArticleFaq();
