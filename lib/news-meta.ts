/**
 * Client-safe parts of the news section: categories, dates and the Markdown
 * subset parser. lib/news.ts (server-only, reads the files) re-exports these.
 */

export const NEWS_PATH = "/news";
/** RSS feed of the newest posts (app/feed.xml/route.ts). */
export const NEWS_FEED_PATH = "/feed.xml";

export const NEWS_CATEGORIES = {
  ai: { uy: "AI", en: "AI" },
  programming: { uy: "پروگرامما", en: "Programming" },
  models: { uy: "يېڭى مودېل", en: "New models" },
  security: { uy: "بىخەتەرلىك", en: "Security" },
} as const;

export type NewsCategory = keyof typeof NEWS_CATEGORIES;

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

/** Stable ids for the ## headings, in order, for the table of contents. */
export function newsHeadings(body: string) {
  const headings: { id: string; level: 2 | 3; text: string }[] = [];
  for (const block of parseNewsBody(body)) {
    if (block.type === "heading") {
      headings.push({
        id: `section-${headings.length + 1}`,
        level: block.level,
        text: block.inline.map((part) => part.text).join(""),
      });
    }
  }
  return headings;
}
