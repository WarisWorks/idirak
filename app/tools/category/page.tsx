import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import {
  categoryRegistry,
  describeCategory,
  CATEGORY_BASE_PATH,
  TOOLS_INDEX_PATH,
} from "@/lib/categories";
import { projectRegistry } from "@/lib/project-registry";
import { DEFAULT_HOMEPAGE_URL, absoluteUrl, serializeJsonLd } from "@/lib/seo";

const TITLE = "Browse Idirak Tools by Category | ئىدراك قوراللىرى";
const DESCRIPTION = `All ${projectRegistry.length} Idirak tools, grouped into ${categoryRegistry.length} categories — AI, language, education, design, games and more. Free for the Uyghur language community.`;

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: absoluteUrl(CATEGORY_BASE_PATH) },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-snippet": -1, "max-image-preview": "large" },
  },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: absoluteUrl(CATEGORY_BASE_PATH),
    siteName: "Idirak",
    type: "website",
    images: [
      {
        url: absoluteUrl("/og-image.png"),
        width: 1200,
        height: 630,
        alt: "Idirak tool categories",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: [absoluteUrl("/og-image.png")],
  },
};

export default function CategoryIndexPage() {
  const collectionLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "Idirak tool categories",
    description: DESCRIPTION,
    url: absoluteUrl(CATEGORY_BASE_PATH),
    inLanguage: ["ug", "en"],
    isPartOf: {
      "@type": "WebSite",
      name: "Idirak",
      url: DEFAULT_HOMEPAGE_URL,
    },
    mainEntity: {
      "@type": "ItemList",
      numberOfItems: categoryRegistry.length,
      itemListElement: categoryRegistry.map((category, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: category.label.en,
        url: absoluteUrl(category.path),
      })),
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(collectionLd) }}
      />
      <div className="pt-[4.75rem] lg:pt-[5.25rem] overflow-hidden">
        <Header />
        <main className="container py-14 lg:py-20">
          <h1 className="text-[2rem] font-semibold leading-tight text-n-1 lg:text-[2.75rem]">
            Browse by category
            <span className="block text-n-3">تۈرلەر بويىچە كۆرۈش</span>
          </h1>
          <p className="mt-5 max-w-2xl text-n-3">{DESCRIPTION}</p>

          <Link
            href={TOOLS_INDEX_PATH}
            className="mt-6 inline-flex items-center gap-1 text-sm font-medium text-color-1 hover:underline"
          >
            Or see every tool on one page
          </Link>

          <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {categoryRegistry.map((category) => (
              <li key={category.slug}>
                <Link
                  href={category.path}
                  className="flex h-full flex-col rounded-2xl border border-n-1/10 bg-n-7/40 p-5 transition-colors hover:border-color-1/40"
                >
                  <span className="flex items-baseline justify-between gap-3">
                    <span className="text-lg font-semibold text-n-1">
                      {category.label.en}
                    </span>
                    <span className="text-xs text-n-4">{category.count}</span>
                  </span>
                  <span className="mt-1 text-sm text-n-3" dir="rtl" lang="ug">
                    {category.label.uy}
                  </span>
                  <span className="mt-3 text-sm leading-6 text-n-4">
                    {describeCategory(category, "en")}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </main>
        <Footer />
      </div>
    </>
  );
}
