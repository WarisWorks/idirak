import { projectHeading } from "@/lib/tools/headings";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { tools } from "@/lib/constants";
import { CATEGORY_BASE_PATH, TOOLS_INDEX_PATH, getCategoryLabel } from "@/lib/categories";
import { projectRegistry } from "@/lib/project-registry";
import { getProjectShot } from "@/lib/project-health";
import {
  TWITTER_SITE,
  IDIRAK_PUBLISHER,
  DEFAULT_HOMEPAGE_URL,
  absoluteUrl,
  languagePairAlternates,
  localizedHomeUrl,
  serializeJsonLd,
} from "@/lib/seo";
import { toolGuides } from "@/lib/tools/content";
import { metaDescription } from "@/lib/meta-text";
import { articleIdsForTool } from "@/lib/tools/related";
import { toolSearchNames } from "@/lib/tools/search-names";
import { toolKeywords } from "@/lib/tools/keywords";
import { wordIdsForTool } from "@/lib/glossary-tools";
import { getWord, wordPath } from "@/lib/glossary-words";
import { toCyrillic, toLatin } from "@/lib/uyghur-script";
import articleIndex from "@/public/articles/index.json";
import ToolView from "./ToolView";

interface ArticleLinkData {
  id: string;
  title: { uy: string; en: string };
  description: { uy: string; en: string };
  category: { uy: string; en: string };
}

const articles = articleIndex as ArticleLinkData[];

interface Props {
  params: Promise<{ id: string; locale?: string }>;
}

export function generateStaticParams() {
  return tools.map((tool) => ({ id: String(tool.id) }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id, locale = "ug" } = await params;
  const isEn = locale === "en";
  const tool = tools.find((t) => String(t.id) === id);
  if (!tool) return {};

  const guide = toolGuides[tool.id];

  // Uyghur leads, matching the article pages: the reader these pages are for
  // types their query in Uyghur, and a match late in the string is worth less
  // than a match at the front. English follows whenever both fit the ~160
  // characters a snippet shows (lib/meta-text.ts). The URL is
  // untouched — only the text of the tags changes.
  // The root layout's title template already appends " | Idirak", and this
  // segment has no layout of its own to stop it, so the brand must NOT be
  // repeated here — doing so rendered "… | Idirak | Idirak" on all 88 pages.
  // og:title and twitter:title are not templated, so they carry it explicitly.
  // The English address (/en/tools/…) leads with English instead.
  const heading = projectHeading(tool);
  const title = isEn
    ? `${heading.en} — ${heading.uy}`
    : `${heading.uy} — ${heading.en}`;
  const socialTitle = `${title} | Idirak`;
  const description = isEn
    ? metaDescription(guide?.en?.what ?? tool.description.en, tool.description.uy)
    : metaDescription(guide?.what ?? tool.description.uy, tool.description.en);
  const alternates = languagePairAlternates(`/tools/${id}`, locale);
  const url = alternates.canonical;
  const categoryLabel = getCategoryLabel(tool.category.key, tool.category.label);

  const keywords = [
    ...(guide?.keywords ?? toolKeywords[tool.id] ?? []),
    tool.name.uy,
    tool.name.en,
    categoryLabel.uy,
    categoryLabel.en,
    "Idirak",
    "ئىدراك",
    "Uyghur AI",
    "ئۇيغۇرچە AI",
  ].filter((keyword, index, all) => all.indexOf(keyword) === index);

  return {
    title,
    description,
    keywords,
    alternates,
    robots: {
      index: true,
      follow: true,
      googleBot: { index: true, follow: true, "max-snippet": -1, "max-image-preview": "large" },
    },
    // `images` is deliberately omitted from both blocks: opengraph-image.tsx in
    // this directory supplies a per-project picture for og:image and
    // twitter:image alike, and naming images here would override it and send
    // every project back to the one shared file.
    openGraph: {
      title: socialTitle,
      description,
      url,
      siteName: "Idirak",
      type: "website",
      locale: isEn ? "en_US" : "ug_CN",
      alternateLocale: [isEn ? "ug_CN" : "en_US"],
    },
    twitter: {
      card: "summary_large_image",
      site: TWITTER_SITE,
      creator: "@uyghurai",
      title: socialTitle,
      description,
    },
  };
}

type SerializableTool = {
  id: number;
  name: { uy: string; en: string };
  description: { uy: string; en: string };
  url: string;
  category: { key: string; label: { uy: string; en: string } };
  isNew?: boolean;
};

function serialize(tool: (typeof tools)[number]): SerializableTool {
  return {
    id: tool.id,
    name: tool.name,
    description: tool.description,
    url: tool.url,
    // Use the canonical category label so a tool page, its card and its
    // category landing page all name the category the same way.
    category: {
      key: tool.category.key,
      label: getCategoryLabel(tool.category.key, tool.category.label),
    },
    isNew: tool.isNew,
  };
}

export default async function ToolPage({ params }: Props) {
  const { id, locale = "ug" } = await params;
  const tool = tools.find((t) => String(t.id) === id);
  if (!tool) return notFound();

  const related = tools
    .filter((t) => t.category.key === tool.category.key && t.id !== tool.id)
    .slice(0, 4)
    .map(serialize);

  const toolData = serialize(tool);
  const project = projectRegistry.find((entry) => entry.id === tool.id);
  const shot = project ? getProjectShot(project.slug) : undefined;
  const directoryUrl = languagePairAlternates(`/tools/${id}`, locale).canonical;
  const categoryLabel = getCategoryLabel(tool.category.key, tool.category.label);
  const guide = toolGuides[tool.id] ?? null;

  // Resolved here rather than in the client component so the links are in the
  // server-rendered HTML, which is the only version a crawler reads.
  const relatedArticles = articleIdsForTool(tool.id)
    .map((articleId) => articles.find((entry) => entry.id === articleId))
    .filter((entry): entry is ArticleLinkData => Boolean(entry));
  const searchNames = toolSearchNames(tool.name, guide?.keywords ?? toolKeywords[tool.id]);
  // Glossary terms this tool puts to work; their pages link back here.
  const terms = wordIdsForTool(tool.id)
    .map((wordId) => getWord(wordId))
    .filter((word) => word !== undefined)
    .map((word) => ({ href: wordPath(word), uy: word.uy, en: word.en }));

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    "@id": `${tool.url}#application`,
    name: tool.name.en,
    alternateName: [...new Set([tool.name.uy, toLatin(tool.name.uy), toCyrillic(tool.name.uy)])],
    description: tool.description.en,
    url: tool.url,
    mainEntityOfPage: { "@type": "WebPage", "@id": directoryUrl },
    applicationCategory: tool.category.key === "games" ? "GameApplication" : categoryLabel.en,
    image: shot ? absoluteUrl(shot) : undefined,
    screenshot: shot ? absoluteUrl(shot) : undefined,
    operatingSystem: "Web",
    inLanguage: ["ug", "en"],
    keywords: guide?.keywords ? [...guide.keywords] : toolKeywords[tool.id] ? [...toolKeywords[tool.id]] : undefined,
    offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
    isPartOf: {
      "@type": "WebSite",
      name: "Idirak",
      url: DEFAULT_HOMEPAGE_URL,
      publisher: IDIRAK_PUBLISHER,
    },
    author: {
      "@type": "Organization",
      name: "Idirak",
      url: DEFAULT_HOMEPAGE_URL,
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
        item: locale === "en" ? localizedHomeUrl("en") : DEFAULT_HOMEPAGE_URL,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Tools",
        item: absoluteUrl(TOOLS_INDEX_PATH),
      },
      {
        "@type": "ListItem",
        position: 3,
        name: categoryLabel.en,
        item: absoluteUrl(`${CATEGORY_BASE_PATH}/${tool.category.key}`),
      },
      {
        "@type": "ListItem",
        position: 4,
        name: tool.name.en,
        item: directoryUrl,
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
          <ToolView
            tool={toolData}
            related={related}
            guide={guide}
            relatedArticles={relatedArticles}
            shot={shot}
            searchNames={searchNames}
            terms={terms}
          />
        </main>
        <Footer />
      </div>
    </>
  );
}
