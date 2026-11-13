import type { ArticleBlock } from "@/lib/articles/content";
import type { ArticleFaqEntry } from "@/lib/articles/faq";

/**
 * The article model the admin edits, and the pure functions that turn one
 * edit into repository file changes. Standalone (type imports only) so tests
 * can load it directly.
 *
 * An article is spread over:
 * - public/articles/index.json — one entry: titles, descriptions, category,
 *   icon, dates, cover image, keywords (newest first);
 * - content/articles/<id>.json — `{ blocks, faq }`;
 * - public/articles/images/<id>-art.webp — the cover image;
 * - public/llms.txt — its "## Articles (N)" section lists every article.
 */

export type Bilingual = { uy: string; en: string };

export interface ArticleMeta {
  id: string;
  title: Bilingual;
  description: Bilingual;
  category: Bilingual;
  icon: string;
  date: string;
  image: string;
  keywords?: string[];
  logo?: string;
  showEnglishTitle: boolean;
  updatedAt: string;
}

export interface ArticleFile {
  blocks: ArticleBlock[];
  faq?: ArticleFaqEntry[];
}

/** Icons the article pages can draw (app/[locale]/articles/page.tsx iconMap). */
export const ARTICLE_ICONS = [
  "brain",
  "cpu",
  "cloud",
  "code",
  "zap",
  "shield",
  "book",
  "globe",
  "database",
  "smartphone",
] as const;

/** Categories already in use, offered as presets. */
export const ARTICLE_CATEGORIES: Bilingual[] = [
  { uy: "سۈنئىي ئىدراك", en: "AI" },
  { uy: "تېخنىكا", en: "Technology" },
  { uy: "قوللىنىشچان قوراللار", en: "Productivity" },
];

export const ARTICLE_ID_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

/** Key order of an index entry, matching the existing file. */
const META_KEYS = [
  "id",
  "title",
  "description",
  "category",
  "icon",
  "date",
  "image",
  "keywords",
  "logo",
  "showEnglishTitle",
  "updatedAt",
] as const;

/** Today's date in Tokyo, the site owner's day, as YYYY-MM-DD. */
export function todayInTokyo(now = new Date()) {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Tokyo",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(now);
}

export function coverImagePath(id: string) {
  return `/articles/images/${id}-art.webp`;
}

/**
 * An index entry with keys in the file's usual order. Unknown keys an entry
 * already had (added by hand or by a routine) are kept after the known ones.
 */
export function normalizeMeta(meta: ArticleMeta & Record<string, unknown>): ArticleMeta {
  const out: Record<string, unknown> = {};
  for (const key of META_KEYS) {
    const value = meta[key];
    if (value === undefined) continue;
    if (key === "keywords" && Array.isArray(value) && value.length === 0) continue;
    if (key === "logo" && !value) continue;
    out[key] = value;
  }
  for (const [key, value] of Object.entries(meta)) {
    if (!(key in out) && !(META_KEYS as readonly string[]).includes(key) && value !== undefined) {
      out[key] = value;
    }
  }
  return out as unknown as ArticleMeta;
}

function isDay(value: string) {
  return /^\d{4}-\d{2}(-\d{2})?$/.test(value);
}

export function validateArticleMeta(meta: ArticleMeta): string[] {
  const problems: string[] = [];
  if (!ARTICLE_ID_PATTERN.test(meta.id)) {
    problems.push("id (URL slug): lowercase English letters, digits and single hyphens only");
  }
  for (const field of ["title", "description", "category"] as const) {
    for (const lang of ["uy", "en"] as const) {
      if (!meta[field]?.[lang]?.trim()) problems.push(`${field} (${lang}) is required`);
    }
  }
  if (!(ARTICLE_ICONS as readonly string[]).includes(meta.icon)) {
    problems.push(`icon must be one of ${ARTICLE_ICONS.join(", ")}`);
  }
  if (!isDay(meta.date)) problems.push("date must be YYYY-MM-DD");
  if (!/^\d{4}-\d{2}-\d{2}$/.test(meta.updatedAt)) problems.push("updated date must be YYYY-MM-DD");
  else if (isDay(meta.date) && meta.updatedAt < meta.date.slice(0, 10)) {
    problems.push("updated date cannot be before the publication date");
  }
  if (!/^\/[A-Za-z0-9._/-]+\.(webp|png|jpe?g|svg)$/.test(meta.image ?? "")) {
    problems.push("a cover image is required");
  }
  if (meta.keywords) {
    if (meta.keywords.some((keyword) => !keyword.trim())) problems.push("keywords cannot be empty");
    if (new Set(meta.keywords).size !== meta.keywords.length) problems.push("keywords contain duplicates");
  }
  return problems;
}

export function validateFaq(faq: ArticleFaqEntry[]): string[] {
  const problems: string[] = [];
  faq.forEach((entry, index) => {
    if (!entry.question.trim() || !entry.answer.trim()) {
      problems.push(`FAQ ${index + 1}: question and answer are both required`);
    }
  });
  return problems;
}

export function serializeJson(value: unknown) {
  return `${JSON.stringify(value, null, 2)}\n`;
}

export function serializeArticleFile(file: ArticleFile) {
  const out: ArticleFile = { blocks: file.blocks };
  if (file.faq !== undefined) out.faq = file.faq;
  return serializeJson(out);
}

function isCleared(value: unknown) {
  return value === undefined || value === "" || (Array.isArray(value) && value.length === 0);
}

/**
 * `meta` written over an existing entry, keeping the entry's own key order
 * (entries in the file are not all ordered alike) so the diff shows only what
 * changed. Optional fields cleared in the form are removed; keys the admin
 * does not know about are kept.
 */
export function mergeMeta(existing: Record<string, unknown>, meta: ArticleMeta): ArticleMeta & Record<string, unknown> {
  const incoming = meta as unknown as Record<string, unknown>;
  const out: Record<string, unknown> = {};
  for (const key of Object.keys(existing)) {
    if ((META_KEYS as readonly string[]).includes(key)) {
      if (!isCleared(incoming[key])) out[key] = incoming[key];
      else if (key !== "keywords" && key !== "logo") out[key] = existing[key];
    } else {
      out[key] = existing[key];
    }
  }
  for (const key of META_KEYS) {
    if (!(key in out) && !isCleared(incoming[key])) out[key] = incoming[key];
  }
  return out as ArticleMeta & Record<string, unknown>;
}

/**
 * The new index.json text with `meta` saved: replaces the entry with the same
 * id in place, or puts a new article first (the file is newest first).
 */
export function upsertIndex(indexText: string, meta: ArticleMeta) {
  const index = JSON.parse(indexText) as (ArticleMeta & Record<string, unknown>)[];
  if (!Array.isArray(index)) throw new Error("public/articles/index.json must be an array");
  const position = index.findIndex((entry) => entry.id === meta.id);
  if (position >= 0) {
    index[position] = mergeMeta(index[position] as Record<string, unknown>, meta);
  } else {
    index.unshift(normalizeMeta(meta as ArticleMeta & Record<string, unknown>) as unknown as ArticleMeta & Record<string, unknown>);
  }
  return { text: serializeJson(index), index, isNew: position < 0 };
}

const SITE = "https://www.idirak.com";

/** The "## Articles (N)" section of public/llms.txt (scripts/generate-llms-txt.mjs). */
export function llmsArticlesSection(index: { id: string; title: Bilingual; description: Bilingual }[]) {
  return [
    `## Articles (${index.length})`,
    "",
    ...index.map((article) => `- [${article.title.en}](${SITE}/articles/${article.id}): ${article.description.en}`),
  ].join("\n");
}

/**
 * public/llms.txt with its articles section rebuilt from `index`, leaving
 * every other section untouched. Matches `npm run generate:llms`, so the
 * build's `check:llms` keeps passing after an admin edit.
 */
export function spliceLlmsArticles(llms: string, index: { id: string; title: Bilingual; description: Bilingual }[]) {
  const start = llms.search(/^## Articles \(\d+\)$/m);
  if (start < 0) throw new Error("public/llms.txt has no '## Articles (N)' section");
  const rest = llms.slice(start);
  const nextHeading = rest.slice(1).search(/^## /m);
  const end = nextHeading < 0 ? llms.length : start + 1 + nextHeading;
  const tail = nextHeading < 0 ? "\n" : "\n\n";
  return `${llms.slice(0, start)}${llmsArticlesSection(index)}${tail}${llms.slice(end)}`;
}
