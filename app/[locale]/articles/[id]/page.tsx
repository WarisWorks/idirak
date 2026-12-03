import { articlePublishedDate } from "@/lib/articles/metadata";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import articleIndex from "@/public/articles/index.json";
import {
  TWITTER_SITE,
  IDIRAK_PUBLISHER,
  absoluteUrl,
  faqPageJsonLd,
  serializeJsonLd,
  AUTHOR_NAME,
  AUTHOR_URL,
  DEFAULT_HOMEPAGE_URL,
} from "@/lib/seo";
import ArticleView from "./ArticleView";
import { articleContent } from "@/lib/articles/content";
import { articleFaq } from "@/lib/articles/faq";
import { glossaryTermsFrom } from "@/lib/articles/glossary";
import { getWord, wordPath } from "@/lib/glossary-words";
import { pathNavFor } from "@/lib/articles/path";
import { toolsForArticle } from "@/lib/tools/related";
import { metaDescription, metaTitle } from "@/lib/meta-text";

interface ArticleData {
  id: string;
  title: { uy: string; en: string };
  /** Show the original English title under the Uyghur h1. */
  showEnglishTitle?: boolean;
  description: { uy: string; en: string };
  category: { uy: string; en: string };
  icon: string;
  image?: string;
  keywords?: string[];
  date: string;
  updatedAt?: string;
}

const articles = articleIndex as ArticleData[];

interface Props {
  params: Promise<{ id: string }>;
}

function resolveArticle(rawId: string) {
  const id = decodeURIComponent(rawId).replace(/\.html$/, "");
  return articles.find((article) => article.id === id);
}

export function generateStaticParams() {
  return articles.map((a) => ({ id: a.id }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id: rawId } = await params;
  const article = resolveArticle(rawId);
  if (!article) return {};

  // The body of every article is Uyghur, so the Uyghur title and description
  // lead: that is the text a Uyghur reader's query has to match. The English
  // half follows wherever it fits the snippet (lib/meta-text.ts); joined
  // unconditionally, every title ran past 60 characters. Share cards have the
  // room, so og:title and twitter:title keep both languages. The brand is
  // written out because the articles layout's plain-string title stops the
  // root " | Idirak" template from reaching this segment.
  const socialTitle = `${article.title.uy} | ${article.title.en} | Idirak`;
  const title = metaTitle([socialTitle, `${article.title.uy} | Idirak`, article.title.uy]);
  const description = metaDescription(article.description.uy, article.description.en);
  const url = absoluteUrl(`/articles/${article.id}`);
  const articleImage = article.image
    ? absoluteUrl(article.image)
    : absoluteUrl("/og-image.png");

  // Per-article keywords from the index come first; the derived ones below are
  // the floor every article gets.
  const keywords = [
    ...(article.keywords ?? []),
    article.title.en,
    article.title.uy,
    article.category.en,
    article.category.uy,
    "Idirak",
    "ئىدراك",
    "Uyghur AI",
    "ئۇيغۇرچە AI",
  ].filter((keyword, index, all) => all.indexOf(keyword) === index);

  return {
    title,
    description,
    keywords,
    authors: [{ name: AUTHOR_NAME, url: AUTHOR_URL }],
    alternates: {
      canonical: url,
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-snippet": -1,
        "max-image-preview": "large",
      },
    },
    openGraph: {
      title: socialTitle,
      description,
      url,
      siteName: "Idirak",
      type: "article",
      locale: "ug_CN",
      alternateLocale: ["en_US"],
      publishedTime: articlePublishedDate(article.date),
      modifiedTime: article.updatedAt,
      authors: [AUTHOR_NAME],
      section: article.category.en,
      images: [
        {
          url: articleImage,
          width: 1200,
          height: 630,
          alt: article.title.en,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      site: TWITTER_SITE,
      creator: "@uyghurai",
      title: socialTitle,
      description,
      images: [articleImage],
    },
  };
}

export default async function ArticlePage({ params }: Props) {
  const { id: rawId } = await params;
  const article = resolveArticle(rawId);
  if (!article) return notFound();
  const articleImage = article.image
    ? absoluteUrl(article.image)
    : absoluteUrl("/og-image.png");

  const related = articles
    .filter(
      (a) => a.category.en === article.category.en && a.id !== article.id
    )
    .slice(0, 3);

  const faq = articleFaq[article.id] ?? [];

  // Resolved on the server so the links ship in the crawled HTML. Only the
  // fields the card renders are passed across the boundary — a Tool carries a
  // Lucide component in `icon`, which is not serializable.
  const relatedTools = toolsForArticle(article.id).map((tool) => ({
    id: tool.id,
    name: tool.name,
    description: tool.description,
  }));

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title.en,
    alternateName: article.title.uy,
    description: article.description.en,
    url: absoluteUrl(`/articles/${article.id}`),
    inLanguage: "ug",
    datePublished: articlePublishedDate(article.date),
    dateModified: article.updatedAt,
    articleSection: article.category.en,
    keywords: article.keywords ?? undefined,
    author: [
      {
        "@type": "Person",
        name: AUTHOR_NAME,
        url: AUTHOR_URL,
      },
      {
        "@type": "Organization",
        name: "Idirak",
        url: DEFAULT_HOMEPAGE_URL,
      },
    ],
    publisher: {
      "@type": "Organization",
      name: "Idirak",
      url: DEFAULT_HOMEPAGE_URL,
      logo: {
        "@type": "ImageObject",
        url: absoluteUrl("/og-image.png"),
      },
    },
    image: [articleImage],
    isPartOf: {
      "@type": "WebSite",
      name: "Idirak",
      url: DEFAULT_HOMEPAGE_URL,
      publisher: IDIRAK_PUBLISHER,
    },
  };

  const breadcrumbLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Idirak",
        item: DEFAULT_HOMEPAGE_URL,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Articles",
        item: absoluteUrl("/articles"),
      },
      {
        "@type": "ListItem",
        position: 3,
        name: article.title.en,
        item: absoluteUrl(`/articles/${article.id}`),
      },
    ],
  };

  // Emitted from the same source the page renders the FAQ from, so the markup
  // can never claim a question the reader cannot see on the page.
  const faqLd = faqPageJsonLd(absoluteUrl(`/articles/${article.id}`), faq);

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
      {faqLd ? (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: serializeJsonLd(faqLd) }}
        />
      ) : null}
      <div className="pt-[4.75rem] lg:pt-[5.25rem] overflow-hidden">
        <Header />
        <main>
          <ArticleView
            article={article}
            related={related}
            blocks={articleContent[article.id] ?? []}
            faq={faq}
            relatedTools={relatedTools}
            glossaryTerms={glossaryTermsFrom(articleContent["uyghur-ai-glossary"] ?? []).map((term) => {
              const word = getWord(term.id);
              return word ? { ...term, page: wordPath(word) } : term;
            })}
            pathNav={pathNavFor(article.id, (id) => articles.find((item) => item.id === id)?.title)}
          />
        </main>
        <Footer />
      </div>
    </>
  );
}
