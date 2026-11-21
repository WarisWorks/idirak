import { publicJson } from "@/lib/api/public-json";
import { NEWS_CATEGORIES, NEWS_PATH, getNewsPosts } from "@/lib/news";
import { absoluteUrl } from "@/lib/seo";

// Built once per deploy, like the news pages themselves.
export const dynamic = "force-static";

/** Every Uyghur IT news post, newest first, without the article body. */
export function GET() {
  const posts = getNewsPosts().map((post) => ({
    slug: post.slug,
    date: post.date,
    category: { key: post.category, label: NEWS_CATEGORIES[post.category] },
    title: { ug: post.title, en: post.titleEn ?? null },
    summary: { ug: post.summary, en: post.summaryEn ?? null },
    url: absoluteUrl(`${NEWS_PATH}/${post.slug}`),
    sources: post.sources,
  }));
  return publicJson({ count: posts.length, posts });
}
