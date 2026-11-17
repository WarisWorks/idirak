import { CANONICAL_SITE_ORIGIN, SITE_NAME } from "@/lib/seo";
import {
  NEWS_CATEGORIES,
  NEWS_FEED_PATH,
  NEWS_PATH,
  getNewsPosts,
} from "@/lib/news";

export const dynamic = "force-static";

/** Feed readers poll often; the newest posts are what they are after. */
const FEED_LIMIT = 30;

function escapeXml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

/** Posts carry a calendar date only, so each is stamped at midday UTC. */
function rfc822(date: string): string {
  return new Date(`${date}T12:00:00Z`).toUTCString();
}

/** RSS 2.0 feed of the Uyghur IT news, built with the site. */
export function GET() {
  const posts = getNewsPosts().slice(0, FEED_LIMIT);
  const feedUrl = `${CANONICAL_SITE_ORIGIN}${NEWS_FEED_PATH}`;
  const newsUrl = `${CANONICAL_SITE_ORIGIN}${NEWS_PATH}`;

  const items = posts
    .map((post) => {
      const url = `${newsUrl}/${post.slug}`;
      return [
        "    <item>",
        `      <title>${escapeXml(post.title)}</title>`,
        `      <link>${url}</link>`,
        `      <guid isPermaLink="true">${url}</guid>`,
        `      <pubDate>${rfc822(post.date)}</pubDate>`,
        `      <category>${escapeXml(NEWS_CATEGORIES[post.category].uy)}</category>`,
        `      <description>${escapeXml(post.summary)}</description>`,
        "    </item>",
      ].join("\n");
    })
    .join("\n");

  const xml = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">',
    "  <channel>",
    `    <title>${escapeXml(`${SITE_NAME} — ئۇچۇر تېخنىكىسى خەۋەرلىرى`)}</title>`,
    `    <link>${newsUrl}</link>`,
    `    <atom:link href="${feedUrl}" rel="self" type="application/rss+xml" />`,
    "    <description>سۈنئىي ئىدراك، پروگرامما، يېڭى مودېللار ۋە تور بىخەتەرلىكى ھەققىدىكى خەۋەرلەر ئۇيغۇرچە.</description>",
    "    <language>ug</language>",
    ...(posts[0] ? [`    <lastBuildDate>${rfc822(posts[0].date)}</lastBuildDate>`] : []),
    items,
    "  </channel>",
    "</rss>",
    "",
  ].join("\n");

  return new Response(xml, {
    headers: {
      "Content-Type": "application/rss+xml; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=3600",
    },
  });
}
