import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { tools } from "@/lib/constants";
import { getCategoryLabel } from "@/lib/categories";
import { DEFAULT_HOMEPAGE_URL, absoluteUrl } from "@/lib/seo";
import ToolView from "./ToolView";

interface Props {
  params: Promise<{ id: string }>;
}

export function generateStaticParams() {
  return tools.map((tool) => ({ id: String(tool.id) }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const tool = tools.find((t) => String(t.id) === id);
  if (!tool) return {};

  const title = `${tool.name.en} — ${tool.name.uy} | Idirak`;
  const description = `${tool.description.en} ${tool.description.uy}`;
  const url = absoluteUrl(`/tools/${id}`);

  return {
    title,
    description,
    alternates: { canonical: url },
    robots: {
      index: true,
      follow: true,
      googleBot: { index: true, follow: true, "max-snippet": -1 },
    },
    // `images` is deliberately omitted from both blocks: opengraph-image.tsx in
    // this directory supplies a per-project picture for og:image and
    // twitter:image alike, and naming images here would override it and send
    // every project back to the one shared file.
    openGraph: {
      title,
      description,
      url,
      siteName: "Idirak",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title,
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
  const { id } = await params;
  const tool = tools.find((t) => String(t.id) === id);
  if (!tool) return notFound();

  const related = tools
    .filter((t) => t.category.key === tool.category.key && t.id !== tool.id)
    .slice(0, 4)
    .map(serialize);

  const toolData = serialize(tool);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: tool.name.en,
    alternateName: tool.name.uy,
    description: tool.description.en,
    url: tool.url,
    applicationCategory: getCategoryLabel(tool.category.key, tool.category.label)
      .en,
    operatingSystem: "Web",
    offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
    isPartOf: {
      "@type": "WebSite",
      name: "Idirak",
      url: DEFAULT_HOMEPAGE_URL,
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
        item: DEFAULT_HOMEPAGE_URL,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Tools",
        item: `${DEFAULT_HOMEPAGE_URL}#products`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: tool.name.en,
        item: absoluteUrl(`/tools/${id}`),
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
          <ToolView tool={toolData} related={related} />
        </main>
        <Footer />
      </div>
    </>
  );
}
