import fs from "node:fs";
import path from "node:path";

export type ArticleBlock =
  | { type: "heading"; text: string; level?: number }
  | { type: "paragraph"; text: string }
  | { type: "code"; text: string }
  | { type: "image"; src: string; alt: string }
  | { type: "list-item"; text: string }
  | { type: "table"; rows: string[][] }
  | { type: "link"; text: string; href: string };

/**
 * Native article content: one JSON file per article in content/articles,
 * named <id>.json, holding `{ "blocks": [...], "faq": [...] }`. The id must
 * match an entry in public/articles/index.json (scripts/validate-seo.mjs
 * checks both ways). content/articles/README.md documents the format; the
 * admin dashboard (/admin) and the publishing routines both write these files.
 *
 * Rendering is owned by React; no article HTML, iframe, script, or inline style remains.
 * The files are read at build time, and shipped with the server bundle for the
 * on-demand routes that need them (next.config.ts outputFileTracingIncludes).
 */
export const ARTICLES_DIR = path.join(process.cwd(), "content", "articles");

function readArticleBlocks(): Record<string, ArticleBlock[]> {
  const content: Record<string, ArticleBlock[]> = {};
  const files = fs.existsSync(ARTICLES_DIR)
    ? fs.readdirSync(ARTICLES_DIR).filter((file) => file.endsWith(".json")).sort()
    : [];
  for (const file of files) {
    const id = file.slice(0, -".json".length);
    const data = JSON.parse(fs.readFileSync(path.join(ARTICLES_DIR, file), "utf8"));
    if (!Array.isArray(data?.blocks)) {
      throw new Error(`content/articles/${file}: "blocks" must be an array`);
    }
    content[id] = data.blocks;
  }
  return content;
}

export const articleContent: Record<string, ArticleBlock[]> = readArticleBlocks();
