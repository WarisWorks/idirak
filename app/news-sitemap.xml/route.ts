import { buildNewsSitemapXml } from "@/lib/news-sitemap";

export const dynamic = "force-static";

export function GET() {
  const xml = buildNewsSitemapXml();
  return new Response(xml, {
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=3600",
    },
  });
}
