/**
 * Reads and writes one news post (content/news/YYYY-MM-DD-slug.md) in exactly
 * the format content/news/README.md documents and lib/news.ts parses, so a
 * post saved from the admin is indistinguishable from one a routine commits.
 *
 * Standalone on purpose (no imports) so tests can load it directly.
 */

export const NEWS_CATEGORY_KEYS = ["ai", "programming", "models", "security"] as const;
export type NewsCategoryKey = (typeof NEWS_CATEGORY_KEYS)[number];

export interface NewsDraft {
  /** The part of the file name after the date: lowercase a-z, 0-9, hyphens. */
  slug: string;
  title: string;
  titleEn?: string;
  /** YYYY-MM-DD; also the file name's date. */
  date: string;
  category: string;
  summary: string;
  summaryEn?: string;
  sources: string[];
  body: string;
}

export const NEWS_SLUG_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
export const NEWS_FILE_PATTERN = /^(\d{4}-\d{2}-\d{2})-([a-z0-9]+(?:-[a-z0-9]+)*)\.md$/;

export function newsFileName(post: Pick<NewsDraft, "date" | "slug">) {
  return `${post.date}-${post.slug}.md`;
}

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

/** Parses a post file. Mirrors lib/news.ts (frontmatter subset + body). */
export function parseNewsFile(fileName: string, raw: string): NewsDraft {
  const match = fileName.match(NEWS_FILE_PATTERN);
  if (!match) throw new Error(`${fileName}: file name must be YYYY-MM-DD-slug.md`);
  const parts = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n([\s\S]*)$/);
  if (!parts) throw new Error(`${fileName}: missing --- frontmatter ---`);

  const fields: Record<string, string> = {};
  const sources: string[] = [];
  let inSources = false;
  for (const rawLine of parts[1].split(/\r?\n/)) {
    const line = rawLine.replace(/\s+$/, "");
    if (!line.trim() || line.trim().startsWith("#")) continue;
    const listItem = line.match(/^\s+-\s+(.+)$/) ?? line.match(/^-\s+(.+)$/);
    if (inSources && listItem) {
      sources.push(unquote(listItem[1]));
      continue;
    }
    const pair = line.match(/^([A-Za-z][A-Za-z0-9]*):\s*(.*)$/);
    if (!pair) throw new Error(`${fileName}: cannot read frontmatter line "${line}"`);
    inSources = pair[1] === "sources";
    if (!inSources) fields[pair[1]] = unquote(pair[2]);
  }

  return {
    slug: match[2],
    title: fields.title ?? "",
    titleEn: fields.titleEn || undefined,
    date: fields.date ?? match[1],
    category: fields.category ?? "",
    summary: fields.summary ?? "",
    summaryEn: fields.summaryEn || undefined,
    sources,
    body: parts[2].trim(),
  };
}

/** Constraints of the file format, required even for an incomplete draft. */
export function validateNewsStorage(post: NewsDraft): string[] {
  const problems: string[] = [];
  if (!NEWS_SLUG_PATTERN.test(post.slug) || /[\r\n]/.test(post.slug)) {
    problems.push("slug: lowercase English letters, digits and single hyphens only");
  }
  if (!/^\d{4}-\d{2}-\d{2}$/.test(post.date) || Number.isNaN(Date.parse(`${post.date}T00:00:00Z`))) {
    problems.push("date must be YYYY-MM-DD");
  }
  if (post.category && !NEWS_CATEGORY_KEYS.includes(post.category as NewsCategoryKey)) {
    problems.push(`category must be one of ${NEWS_CATEGORY_KEYS.join(", ")}`);
  }
  for (const key of ["title", "titleEn", "summary", "summaryEn"] as const) {
    const value = post[key];
    if (value && value.includes('"')) problems.push(`${key} cannot contain a straight double quote (")`);
    if (value && /[\r\n]/.test(value)) problems.push(`${key} must be one line`);
  }
  for (const source of post.sources ?? []) {
    if (/[\r\n"]/.test(source) || (source.trim() && !/^https:\/\/\S+$/.test(source.trim()))) {
      problems.push(`source must be a single-line https URL without straight double quotes: ${source}`);
    }
  }
  if (/^---\s*$/m.test(post.body)) problems.push("body cannot contain a line with only ---");
  return problems;
}

/** Storage constraints plus the fields required before publication. */
export function validateNews(post: NewsDraft): string[] {
  const problems = validateNewsStorage(post);
  if (!post.category) problems.push(`category must be one of ${NEWS_CATEGORY_KEYS.join(", ")}`);
  for (const key of ["title", "summary"] as const) {
    if (!post[key]?.trim()) problems.push(`${key} is required`);
  }
  if (!post.sources.length) problems.push("at least one source URL is required");
  if (!post.body.trim()) problems.push("body is empty");
  return problems;
}

/** The file text, in the README's field order. */
export function serializeNews(post: NewsDraft): string {
  const lines = ["---", `title: "${post.title.trim()}"`];
  if (post.titleEn?.trim()) lines.push(`titleEn: "${post.titleEn.trim()}"`);
  lines.push(`date: ${post.date}`, `category: ${post.category}`, `summary: "${post.summary.trim()}"`);
  if (post.summaryEn?.trim()) lines.push(`summaryEn: "${post.summaryEn.trim()}"`);
  lines.push("sources:", ...post.sources.map((source) => `  - ${source.trim()}`), "---", "");
  return `${lines.join("\n")}\n${post.body.replace(/\r\n?/g, "\n").trim()}\n`;
}
