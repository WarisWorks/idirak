import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import {
  AUTHOR_NAME,
  AUTHOR_URL,
  DEFAULT_HOMEPAGE_URL,
  absoluteUrl,
  serializeJsonLd,
} from "@/lib/seo";
import { metaDescription, metaTitle } from "@/lib/meta-text";
import { NEWS_CATEGORIES, NEWS_PATH, getNewsPost, getNewsPosts } from "@/lib/news";
import { CategoryTag, NewsBackLink, NewsBody, NewsDate, newsPostPath } from "../NewsParts";

interface Props {
  params: Promise<{ slug: string }>;
}

function resolvePost(rawSlug: string) {
  return getNewsPost(decodeURIComponent(rawSlug));
}

export function generateStaticParams() {
  return getNewsPosts().map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = resolvePost(slug);
  if (!post) return {};

  const socialTitle = post.titleEn
    ? `${post.title} | ${post.titleEn} | Idirak`
    : `${post.title} | Idirak`;
  const title = metaTitle([socialTitle, `${post.title} | Idirak`, post.title]);
  const description = metaDescription(post.summary, post.summaryEn ?? "");
  const url = absoluteUrl(newsPostPath(post.slug));
  const image = absoluteUrl("/og-image.png");

  return {
    title: { absolute: title },
    description,
    authors: [{ name: AUTHOR_NAME, url: AUTHOR_URL }],
    alternates: { canonical: url },
    openGraph: {
      type: "article",
      title: socialTitle,
      description,
      url,
      siteName: "Idirak",
      locale: "ug_CN",
      publishedTime: post.date,
      authors: [AUTHOR_NAME],
      section: NEWS_CATEGORIES[post.category].en,
      images: [{ url: image, width: 1200, height: 630, alt: post.titleEn ?? post.title }],
    },
    twitter: {
      card: "summary_large_image",
      site: "@uyghurai",
      creator: "@uyghurai",
      title: socialTitle,
      description,
      images: [image],
    },
  };
}

function sourceLabel(url: string) {
  try {
    const parsed = new URL(url);
    return `${parsed.hostname.replace(/^www\./, "")}${parsed.pathname === "/" ? "" : parsed.pathname}`;
  } catch {
    return url;
  }
}

export default async function NewsPostPage({ params }: Props) {
  const { slug } = await params;
  const post = resolvePost(slug);
  if (!post) return notFound();

  const url = absoluteUrl(newsPostPath(post.slug));
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "NewsArticle",
    headline: post.title,
    alternativeHeadline: post.titleEn,
    description: post.summary,
    url,
    inLanguage: "ug",
    datePublished: post.date,
    articleSection: NEWS_CATEGORIES[post.category].en,
    image: [absoluteUrl("/og-image.png")],
    citation: post.sources,
    author: [
      { "@type": "Person", name: AUTHOR_NAME, url: AUTHOR_URL },
      { "@type": "Organization", name: "Idirak", url: DEFAULT_HOMEPAGE_URL },
    ],
    publisher: {
      "@type": "Organization",
      name: "Idirak",
      url: DEFAULT_HOMEPAGE_URL,
      logo: { "@type": "ImageObject", url: absoluteUrl("/og-image.png") },
    },
  };
  const breadcrumbLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Idirak", item: DEFAULT_HOMEPAGE_URL },
      { "@type": "ListItem", position: 2, name: "News", item: absoluteUrl(NEWS_PATH) },
      { "@type": "ListItem", position: 3, name: post.titleEn ?? post.title, item: url },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(jsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(breadcrumbLd) }}
      />
      <div className="pt-[4.75rem] lg:pt-[5.25rem] overflow-hidden">
        <Header />
        <main dir="rtl" lang="ug" className="font-uyghur">
          <article className="container mx-auto max-w-3xl px-5 py-12 md:py-16">
            <NewsBackLink />
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <CategoryTag category={post.category} />
              <NewsDate date={post.date} />
            </div>
            <h1 className="mt-5 font-uyghur text-3xl font-semibold leading-[1.7] text-n-1 md:text-4xl">
              {post.title}
            </h1>
            <p className="mt-5 border-s-2 border-color-1/60 ps-4 font-uyghur text-lg leading-[2] text-n-3">
              {post.summary}
            </p>

            <div className="mt-10">
              <NewsBody body={post.body} />
            </div>

            <section className="mt-14 border-t border-n-1/10 pt-8" aria-labelledby="news-sources">
              <h2 id="news-sources" className="font-uyghur text-xl font-semibold text-n-1">
                مەنبەلەر
              </h2>
              <ol className="mt-4 list-decimal space-y-2 ps-6 text-n-3">
                {post.sources.map((source) => (
                  <li key={source}>
                    <a
                      href={source}
                      target="_blank"
                      rel="noopener noreferrer"
                      dir="ltr"
                      className="break-all font-code text-sm text-color-1 underline underline-offset-4 hover:text-n-1"
                    >
                      {sourceLabel(source)}
                    </a>
                  </li>
                ))}
              </ol>
            </section>

            <div className="mt-12">
              <NewsBackLink />
            </div>
          </article>
        </main>
        <Footer />
      </div>
    </>
  );
}
