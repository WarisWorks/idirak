import articleIndex from "@/public/articles/index.json";
import { CANONICAL_SITE_ORIGIN, SITE_NAME } from "@/lib/seo";
import { NEWS_PATH, getNewsPosts } from "@/lib/news";

/** Google News keeps sitemap entries for about two days. */
export const NEWS_SITEMAP_MAX_AGE_DAYS = 2;

export const NEWS_SITEMAP_PUBLICATION = {
  name: SITE_NAME,
  language: "ug",
} as const;

export interface NewsSitemapEntry {
  loc: string;
  title: string;
  publicationDate: string;
}

interface ArticleIndexRow {
  id: string;
  title?: { uy?: string; en?: string };
  date?: string;
}

const articles = articleIndex as ArticleIndexRow[];

/** Calendar date YYYY-MM-DD in Asia/Tokyo. */
export function tokyoDateString(now: Date = new Date()): string {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Tokyo",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(now);
}

/** Inclusive lower bound: today (Tokyo) minus `days`. */
export function tokyoCutoffDate(
  days: number = NEWS_SITEMAP_MAX_AGE_DAYS,
  now: Date = new Date(),
): string {
  // Midday UTC avoids DST edge cases when shifting calendar days in Tokyo.
  const today = tokyoDateString(now);
  const midday = new Date(`${today}T12:00:00+09:00`);
  midday.setUTCDate(midday.getUTCDate() - days);
  return tokyoDateString(midday);
}

function escapeXml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}


function isDayDate(value: string | undefined): value is string {
  return typeof value === "string" && /^\d{4}-\d{2}-\d{2}$/.test(value);
}

/** Recent news posts and newly dated articles for the Google News sitemap. */
export function collectNewsSitemapEntries(
  now: Date = new Date(),
): NewsSitemapEntry[] {
  const cutoff = tokyoCutoffDate(NEWS_SITEMAP_MAX_AGE_DAYS, now);
  const entries: NewsSitemapEntry[] = [];

  for (const post of getNewsPosts()) {
    if (post.date < cutoff) continue;
    entries.push({
      loc: `${CANONICAL_SITE_ORIGIN}${NEWS_PATH}/${post.slug}`,
      title: post.title,
      publicationDate: post.date,
    });
  }

  for (const article of articles) {
    // Articles often store month-only dates (YYYY-MM); Google News needs a day.
    if (!article.id || !isDayDate(article.date) || article.date < cutoff) continue;
    const title = article.title?.uy || article.title?.en || article.id;
    entries.push({
      loc: `${CANONICAL_SITE_ORIGIN}/articles/${article.id}`,
      title,
      publicationDate: article.date,
    });
  }

  return entries.sort((a, b) =>
    b.publicationDate.localeCompare(a.publicationDate) ||
    a.loc.localeCompare(b.loc),
  );
}

export function buildNewsSitemapXml(
  entries: NewsSitemapEntry[] = collectNewsSitemapEntries(),
): string {
  const { name, language } = NEWS_SITEMAP_PUBLICATION;
  const urls = entries
    .map(
      (entry) => `  <url>
    <loc>${escapeXml(entry.loc)}</loc>
    <news:news>
      <news:publication>
        <news:name>${escapeXml(name)}</news:name>
        <news:language>${escapeXml(language)}</news:language>
      </news:publication>
      <news:publication_date>${escapeXml(entry.publicationDate)}</news:publication_date>
      <news:title>${escapeXml(entry.title)}</news:title>
    </news:news>
  </url>`,
    )
    .join("\n");

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:news="http://www.google.com/schemas/sitemap-news/0.9">
${urls}
</urlset>
`;
}
