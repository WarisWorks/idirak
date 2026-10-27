import type { MetadataRoute } from "next";
import { CANONICAL_SITE_ORIGIN } from "@/lib/seo";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      // The same policy applies to search, AI, and other crawlers. Keep Next.js
      // scripts, styles, and images crawlable so bots can render the public UI.
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/api/"],
      },
    ],
    sitemap: [
      `${CANONICAL_SITE_ORIGIN}/sitemap.xml`,
      `${CANONICAL_SITE_ORIGIN}/news-sitemap.xml`,
    ],
    host: CANONICAL_SITE_ORIGIN,
  };
}
