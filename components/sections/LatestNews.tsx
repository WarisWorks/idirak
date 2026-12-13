"use client";

import Link from "@/components/ui/SiteLink";
import CardFrame from "@/components/ui/CardFrame";
import { ArrowUpRight, Sparkles } from "@/components/ui/SpriteIcon";
import { useLanguage } from "@/lib/i18n/context";
import {
  NEWS_CATEGORIES,
  NEWS_PATH,
  formatUyghurDate,
  type NewsCategory,
} from "@/lib/news-meta";

/** What the homepage strip needs per post; the body stays on the server. */
export interface LatestNewsItem {
  slug: string;
  title: string;
  titleEn?: string;
  date: string;
  category: NewsCategory;
  summary: string;
  summaryEn?: string;
}

const copy = {
  uy: {
    tag: "خەۋەرلەر",
    title: "ئەڭ يېڭى تېخنىكا خەۋەرلىرى",
    text: "سۈنئىي ئىدراك، پروگرامما ۋە بىخەتەرلىك ساھەسىدىكى مۇھىم خەۋەرلەر — ئۇيغۇرچە.",
    all: "تېخنىكا خەۋەرلىرى",
  },
  en: {
    tag: "News",
    title: "Latest tech news",
    text: "The AI, programming and security stories that matter, written in Uyghur.",
    all: "All news",
  },
} as const;

/**
 * The newest posts from /news, straight after the directory: the news is the
 * part of the site that changes most often, so it is what a returning visitor
 * should find first.
 */
export default function LatestNews({ posts }: { posts: LatestNewsItem[] }) {
  const { language, dir } = useLanguage();
  const text = copy[language];
  if (!posts.length) return null;

  return (
    <section
      id="latest-news"
      className="relative border-b border-n-1/10 py-16 lg:py-24"
      dir={dir}
      aria-labelledby="latest-news-title"
    >
      <div className="container">
        <header className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <span className="v2-eyebrow">
              <Sparkles aria-hidden="true" className="h-4 w-4" />
              {text.tag}
            </span>
            <h2 id="latest-news-title" className="v2-section-title mt-5">
              {text.title}
            </h2>
            <p className="v2-section-copy mt-4">{text.text}</p>
          </div>
          <Link href={NEWS_PATH} className="v2-secondary-button px-5 py-3">
            {text.all}
            <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
          </Link>
        </header>

        <ul className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {posts.map((post, index) => {
            // Posts are written in Uyghur; an English title and summary are
            // optional, so English readers get them when they exist.
            const translated = language === "en" && Boolean(post.titleEn);
            const title = translated ? post.titleEn : post.title;
            const summary =
              language === "en" && post.summaryEn ? post.summaryEn : post.summary;
            const summaryTranslated = language === "en" && Boolean(post.summaryEn);

            return (
              // Three on a phone keeps the strip to about two screens; wider
              // layouts have room for all six.
              <li key={post.slug} className={index >= 3 ? "hidden md:block" : undefined}>
                <Link
                  href={`${NEWS_PATH}/${post.slug}`}
                  className="group relative flex h-full flex-col rounded-2xl border border-n-1/10 bg-n-7/40 p-6 transition-colors hover:border-color-1/40 hover:bg-n-7/70"
                >
                  <CardFrame />
                  <span className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-n-4">
                    <span className="rounded-full border border-color-1/25 bg-color-1/10 px-2.5 py-1 font-semibold text-color-1">
                      {NEWS_CATEGORIES[post.category][language]}
                    </span>
                    <time dateTime={post.date}>
                      {language === "uy" ? formatUyghurDate(post.date) : post.date}
                    </time>
                  </span>
                  <h3
                    className="mt-4 text-lg font-semibold leading-relaxed text-n-1 group-hover:text-color-1"
                    {...(translated ? {} : { lang: "ug", dir: "rtl" })}
                  >
                    {title}
                  </h3>
                  <p
                    className="mt-3 line-clamp-3 text-sm leading-7 text-n-3"
                    {...(summaryTranslated ? {} : { lang: "ug", dir: "rtl" })}
                  >
                    {summary}
                  </p>
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
