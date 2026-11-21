import { publicJson } from "@/lib/api/public-json";
import { absoluteUrl } from "@/lib/seo";

export const dynamic = "force-static";

/** What the public API offers; documented at /developers. */
export function GET() {
  return publicJson({
    name: "Idirak open data API",
    docs: absoluteUrl("/developers"),
    endpoints: {
      tools: absoluteUrl("/api/v1/tools"),
      glossary: absoluteUrl("/api/v1/glossary"),
      wordOfTheDay: absoluteUrl("/api/v1/word-of-the-day"),
      news: absoluteUrl("/api/v1/news"),
      status: absoluteUrl("/api/status"),
    },
  });
}
