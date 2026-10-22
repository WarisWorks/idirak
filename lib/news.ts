import fs from "node:fs";
import path from "node:path";
import { NEWS_CATEGORIES, parseNewsBody, type NewsCategory } from "./news-meta";

export * from "./news-meta";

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

/** Minutes to read the body at ~180 words a minute, never less than one. */
export function readingMinutes(body: string) {
  const words = newsPlainTextOf(body).split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 180));
}

function newsPlainTextOf(body: string) {
  return body.replace(/[#*`]/g, "").replace(/\[([^\]]+)\]\([^)]+\)/g, "$1");
}

/** The first paragraph of the body as plain text, for previews. */
export function firstParagraph(body: string) {
  const block = parseNewsBody(body).find((item) => item.type === "paragraph");
  if (!block || block.type !== "paragraph") return "";
  return block.inline.map((part) => part.text).join("");
}

/** What the index needs per post: no body, so the page payload stays small. */
export interface NewsCard {
  slug: string;
  title: string;
  date: string;
  category: NewsCategory;
  summary: string;
  preview: string;
  minutes: number;
}

export function toNewsCard(post: NewsPost): NewsCard {
  return {
    slug: post.slug,
    title: post.title,
    date: post.date,
    category: post.category,
    summary: post.summary,
    preview: firstParagraph(post.body),
    minutes: readingMinutes(post.body),
  };
}

/** Same category first, then the newest of the rest. */
export function relatedNewsPosts(post: NewsPost, limit = 3): NewsPost[] {
  const others = getNewsPosts().filter((item) => item.slug !== post.slug);
  return [
    ...others.filter((item) => item.category === post.category),
    ...others.filter((item) => item.category !== post.category),
  ].slice(0, limit);
}
