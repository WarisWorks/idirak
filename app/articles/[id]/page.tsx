import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import articleIndex from "@/public/articles/index.json";
import { absoluteUrl } from "@/lib/seo";
import ArticleView from "./ArticleView";

interface ArticleData {
  id: string;
  file: string;
  title: { uy: string; en: string };
  description: { uy: string; en: string };
  category: { uy: string; en: string };
  icon: string;
  date: string;
}

const articles = articleIndex as ArticleData[];

interface Props {
  params: Promise<{ id: string }>;
}

export function generateStaticParams() {
  return articles.map((a) => ({ id: a.id }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const article = articles.find((a) => a.id === id);
  if (!article) return {};

  const title = `${article.title.en} | Idirak`;
  const description = article.description.en;
  const url = absoluteUrl(`/articles/${id}`);

  return {
    title,
    description,
    alternates: { canonical: url },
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
      images: [
        {
          url: "https://idirak.com/og-image.svg",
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
      images: ["https://idirak.com/og-image.svg"],
    },
  };
}

export default async function ArticlePage({ params }: Props) {
  const { id } = await params;
  const article = articles.find((a) => a.id === id);
  if (!article) return notFound();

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
    url: absoluteUrl(`/articles/${id}`),
    inLanguage: "ug",
    datePublished: `${article.date}-01`,
    dateModified: `${article.date}-01`,
    articleSection: article.category.en,
    author: {
      "@type": "Organization",
      name: "Idirak",
      url: "https://idirak.com",
    },
    publisher: {
      "@type": "Organization",
      name: "Idirak",
      url: "https://idirak.com",
      logo: {
        "@type": "ImageObject",
        url: "https://idirak.com/og-image.svg",
      },
    },
    image: ["https://idirak.com/og-image.svg"],
    isPartOf: { "@type": "WebSite", name: "Idirak", url: "https://idirak.com" },
  };

  const breadcrumbLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Idirak",
        item: "https://idirak.com/",
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Articles",
        item: "https://idirak.com/articles",
      },
      {
        "@type": "ListItem",
        position: 3,
        name: article.title.en,
        item: absoluteUrl(`/articles/${id}`),
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }}
      />
      <div className="pt-[4.75rem] lg:pt-[5.25rem] overflow-hidden">
        <Header />
        <main>
          <ArticleView article={article} related={related} />
        </main>
        <Footer />
      </div>
    </>
  );
}
