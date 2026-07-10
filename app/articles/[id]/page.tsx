import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import articleIndex from "@/public/articles/index.json";
import {
  absoluteUrl,
  serializeJsonLd,
  AUTHOR_NAME,
  AUTHOR_URL,
  SITE_URL,
} from "@/lib/seo";
import ArticleView from "./ArticleView";
import { articleContent } from "@/lib/articles/content";

interface ArticleData {
  id: string;
  title: { uy: string; en: string };
  description: { uy: string; en: string };
  category: { uy: string; en: string };
  icon: string;
  image?: string;
  date: string;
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

  const title = `${article.title.en} | Idirak`;
  const description = article.description.en;
  const url = absoluteUrl(`/articles/${article.id}`);
  const articleImage = article.image
    ? absoluteUrl(article.image)
    : absoluteUrl("/og-image.png");

  // Generate keywords from article data
  const keywords = [
    article.title.en,
    article.title.uy,
    article.category.en,
    article.category.uy,
    "Idirak",
    "ئىدراك",
    "Uyghur AI",
    "ئۇيغۇرچە AI",
  ];

  return {
    title,
    description,
    keywords,
    authors: [{ name: AUTHOR_NAME, url: AUTHOR_URL }],
    alternates: {
      canonical: url,
      languages: {
        ug: url,
        en: `${SITE_URL}/en/articles/${article.id}`,
        "x-default": url,
      },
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
      title,
      description,
      url,
      siteName: "Idirak",
      type: "article",
      locale: "ug_CN",
      alternateLocale: ["en_US"],
      publishedTime: `${article.date}-01`,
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
      title,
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

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title.en,
    alternateName: article.title.uy,
    description: article.description.en,
    url: absoluteUrl(`/articles/${article.id}`),
    inLanguage: "ug",
    datePublished: `${article.date}-01`,
    dateModified: `${article.date}-01`,
    articleSection: article.category.en,
    author: [
      {
        "@type": "Person",
        name: AUTHOR_NAME,
        url: AUTHOR_URL,
      },
      {
        "@type": "Organization",
        name: "Idirak",
        url: SITE_URL,
      },
    ],
    publisher: {
      "@type": "Organization",
      name: "Idirak",
      url: SITE_URL,
      logo: {
        "@type": "ImageObject",
        url: `${SITE_URL}/og-image.png`,
      },
    },
    image: [articleImage],
    isPartOf: { "@type": "WebSite", name: "Idirak", url: SITE_URL },
  };

  const breadcrumbLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Idirak",
        item: SITE_URL,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Articles",
        item: `${SITE_URL}/articles`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: article.title.en,
        item: absoluteUrl(`/articles/${article.id}`),
      },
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
        <main>
          <ArticleView article={article} related={related} blocks={articleContent[article.id] ?? []} />
        </main>
        <Footer />
      </div>
    </>
  );
}
