import fs from "node:fs";
import path from "node:path";

/**
 * Uyghur IT news (/news).
 *
 * Every post is one Markdown file in content/news named YYYY-MM-DD-slug.md;
 * the file name (without .md) is the post's URL slug. Adding a post means
 * adding one file — the index, the post page and the sitemap all read the
 * folder at build time. content/news/README.md documents the format.
 *
 * Only a small, predictable subset of Markdown is supported (see README), so
 * the body is rendered as React elements and never as raw HTML.
 */

export const NEWS_DIR = path.join(process.cwd(), "content", "news");
export const NEWS_PATH = "/news";

export const NEWS_CATEGORIES = {
  ai: { uy: "AI", en: "AI" },
  programming: { uy: "پروگرامما", en: "Programming" },
  models: { uy: "يېڭى مودېل", en: "New models" },
  security: { uy: "بىخەتەرلىك", en: "Security" },
} as const;

export type NewsCategory = keyof typeof NEWS_CATEGORIES;

export interface NewsPost {
  slug: string;
  title: string;
  titleEn?: string;
  date: string;
  category: NewsCategory;
  summary: string;
  summaryEn?: string;
  sources: string[];
  body: string;
}

const FILE_PATTERN = /^(\d{4}-\d{2}-\d{2})-[a-z0-9]+(?:-[a-z0-9]+)*\.md$/;

function unquote(value: string) {
  const trimmed = value.trim();
  if (
    trimmed.length >= 2 &&
    ((trimmed.startsWith('"') && trimmed.endsWith('"')) ||
      (trimmed.startsWith("'") && trimmed.endsWith("'")))
  ) {
    return trimmed.slice(1, -1);
  }
  return trimmed;
}

/** Parses the frontmatter subset the README documents: `key: value` and one `sources:` list. */
function parseFrontmatter(block: string, file: string) {
  const fields: Record<string, string> = {};
  const sources: string[] = [];
  let inSources = false;

  for (const rawLine of block.split(/\r?\n/)) {
    const line = rawLine.replace(/\s+$/, "");
    if (!line.trim() || line.trim().startsWith("#")) continue;

    const listItem = line.match(/^\s+-\s+(.+)$/) ?? line.match(/^-\s+(.+)$/);
    if (inSources && listItem) {
      sources.push(unquote(listItem[1]));
      continue;
    }

    const pair = line.match(/^([A-Za-z][A-Za-z0-9]*):\s*(.*)$/);
    if (!pair) throw new Error(`${file}: cannot read frontmatter line "${line}"`);
    const [, key, value] = pair;
    inSources = key === "sources";
    if (!inSources) fields[key] = unquote(value);
  }

  return { fields, sources };
}

function readPost(file: string): NewsPost {
  const match = file.match(FILE_PATTERN);
  if (!match) {
    throw new Error(`content/news/${file}: file name must be YYYY-MM-DD-slug.md (lowercase slug)`);
  }

  const raw = fs.readFileSync(path.join(NEWS_DIR, file), "utf8");
  const parts = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n([\s\S]*)$/);
  if (!parts) throw new Error(`content/news/${file}: missing --- frontmatter ---`);

  const { fields, sources } = parseFrontmatter(parts[1], `content/news/${file}`);
  const slug = file.replace(/\.md$/, "");
  const date = fields.date;
  const category = fields.category as NewsCategory;

  const problems: string[] = [];
  if (!fields.title) problems.push("title is required");
  if (!fields.summary) problems.push("summary is required");
  if (date !== match[1]) problems.push(`date must match the file name (${match[1]})`);
  if (!(category in NEWS_CATEGORIES)) {
    problems.push(`category must be one of ${Object.keys(NEWS_CATEGORIES).join(", ")}`);
  }
  if (!sources.length) problems.push("at least one source URL is required");
  for (const source of sources) {
    if (!/^https:\/\/\S+$/.test(source)) problems.push(`source must be an https URL: ${source}`);
  }
  if (!parts[2].trim()) problems.push("body is empty");
  if (problems.length) {
    throw new Error(`content/news/${file}: ${problems.join("; ")}`);
  }

  return {
    slug,
    title: fields.title,
    titleEn: fields.titleEn || undefined,
    date,
    category,
    summary: fields.summary,
    summaryEn: fields.summaryEn || undefined,
    sources,
    body: parts[2].trim(),
  };
}

let cache: NewsPost[] | undefined;

/** Every post, newest first. */
export function getNewsPosts(): NewsPost[] {
  if (cache) return cache;
  const files = fs.existsSync(NEWS_DIR)
    ? fs.readdirSync(NEWS_DIR).filter((file) => file.endsWith(".md") && file !== "README.md")
    : [];
  cache = files
    .map(readPost)
    .sort((a, b) => b.date.localeCompare(a.date) || b.slug.localeCompare(a.slug));
  return cache;
}

export function getNewsPost(slug: string): NewsPost | undefined {
  return getNewsPosts().find((post) => post.slug === slug);
}

/** "2026-10-22" → "2026-يىلى 10-ئاينىڭ 22-كۈنى" */
export function formatUyghurDate(date: string) {
  const [year, month, day] = date.split("-").map(Number);
  return `${year}-يىلى ${month}-ئاينىڭ ${day}-كۈنى`;
}

export type NewsInline =
  | { type: "text"; text: string }
  | { type: "strong"; text: string }
  | { type: "code"; text: string }
  | { type: "link"; text: string; href: string };

export type NewsBlock =
  | { type: "heading"; level: 2 | 3; inline: NewsInline[] }
  | { type: "paragraph"; inline: NewsInline[] }
  | { type: "list"; ordered: boolean; items: NewsInline[][] };

export function parseInline(text: string): NewsInline[] {
  const out: NewsInline[] = [];
  const pattern = /(\*\*([^*]+)\*\*)|(`([^`]+)`)|(\[([^\]]+)\]\((https?:\/\/[^)\s]+)\))/g;
  let last = 0;
  for (const match of text.matchAll(pattern)) {
    const index = match.index ?? 0;
    if (index > last) out.push({ type: "text", text: text.slice(last, index) });
    if (match[2]) out.push({ type: "strong", text: match[2] });
    else if (match[4]) out.push({ type: "code", text: match[4] });
    else out.push({ type: "link", text: match[6], href: match[7] });
    last = index + match[0].length;
  }
  if (last < text.length) out.push({ type: "text", text: text.slice(last) });
  return out;
}

/** Paragraphs, ## / ### headings, and - or 1. lists. */
export function parseNewsBody(body: string): NewsBlock[] {
  const blocks: NewsBlock[] = [];
  for (const chunk of body.split(/\r?\n\s*\r?\n/)) {
    const lines = chunk.split(/\r?\n/).map((line) => line.trim()).filter(Boolean);
    if (!lines.length) continue;

    // A heading may sit directly above its paragraph without a blank line.
    let heading = lines[0]?.match(/^#{2,3}\s+(.+)$/);
    while (heading) {
      blocks.push({
        type: "heading",
        level: lines[0].startsWith("###") ? 3 : 2,
        inline: parseInline(heading[1]),
      });
      lines.shift();
      heading = lines[0]?.match(/^#{2,3}\s+(.+)$/);
    }
    if (!lines.length) continue;

    if (lines.every((line) => /^[-*]\s+/.test(line))) {
      blocks.push({
        type: "list",
        ordered: false,
        items: lines.map((line) => parseInline(line.replace(/^[-*]\s+/, ""))),
      });
      continue;
    }

    if (lines.every((line) => /^\d+[.)]\s+/.test(line))) {
      blocks.push({
        type: "list",
        ordered: true,
        items: lines.map((line) => parseInline(line.replace(/^\d+[.)]\s+/, ""))),
      });
      continue;
    }

    blocks.push({ type: "paragraph", inline: parseInline(lines.join(" ")) });
  }
  return blocks;
}

/** Plain text of the body, for word counts and search. */
export function newsPlainText(body: string) {
  return body.replace(/[#*`]/g, "").replace(/\[([^\]]+)\]\([^)]+\)/g, "$1");
}
