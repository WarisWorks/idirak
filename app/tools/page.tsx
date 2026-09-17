import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, LayoutGrid } from "lucide-react";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import CategoryProjectGrid from "@/components/sections/CategoryProjectGrid";
import {
  categoryRegistry,
  categoryToolCount,
  CATEGORY_BASE_PATH,
  TOOLS_INDEX_PATH,
} from "@/lib/categories";
import { projectRegistry } from "@/lib/project-registry";
import { DEFAULT_HOMEPAGE_URL, absoluteUrl } from "@/lib/seo";

const TOOL_COUNT = projectRegistry.length;
const CATEGORY_COUNT = categoryRegistry.length;
const PAGE_URL = absoluteUrl(TOOLS_INDEX_PATH);

const TITLE = `All ${TOOL_COUNT} Idirak Tools | بارلىق ئىدراك قوراللىرى`;
const DESCRIPTION = `Every Idirak tool on one page — all ${TOOL_COUNT} of them, grouped into ${CATEGORY_COUNT} categories covering AI, language, education, design, games and everyday work. Free for the Uyghur language community.`;
const DESCRIPTION_UY = `ئىدراكتىكى بارلىق ${TOOL_COUNT} قورال بىر بەتتە — ${CATEGORY_COUNT} تۈرگە ئايرىلغان، ھەممىسى ھەقسىز.`;

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: PAGE_URL },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-snippet": -1 },
  },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: PAGE_URL,
    siteName: "Idirak",
    type: "website",
    images: [
      {
        url: absoluteUrl("/og-image.svg"),
        width: 1200,
        height: 630,
        alt: `All ${TOOL_COUNT} Idirak tools`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: [absoluteUrl("/og-image.svg")],
  },
};

const stats = [
  { key: "tools", value: String(TOOL_COUNT), en: "tools", uy: "قورال" },
  {
    key: "categories",
    value: String(CATEGORY_COUNT),
    en: "categories",
    uy: "تۈر",
  },
  { key: "price", value: "100%", en: "free to use", uy: "ھەقسىز" },
];

/*
  Both languages are written into the page rather than switched at runtime, so
  a crawler reads the Uyghur copy too. That puts LTR and RTL text in one
  document while the surrounding direction is whichever the reader picked, so
  each mixed run states its own `dir` — otherwise "19 tools" renders as
  "tools 19" and an English sentence loses its full stop to the wrong end.
  Only inline elements carry `dir`: blocks keep the page's own direction, so
  the layout still reads the way the rest of the site does in either language.
*/

export default function ToolsIndexPage() {
  const collectionLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "All Idirak tools",
    alternateName: "بارلىق ئىدراك قوراللىرى",
    description: DESCRIPTION,
    url: PAGE_URL,
    inLanguage: ["ug", "en"],
    isPartOf: {
      "@type": "WebSite",
      name: "Idirak",
      url: DEFAULT_HOMEPAGE_URL,
    },
    mainEntity: {
      "@type": "ItemList",
      numberOfItems: projectRegistry.length,
      itemListElement: projectRegistry.map((project, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: project.name.en,
        url: absoluteUrl(project.directoryPath),
      })),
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
      { "@type": "ListItem", position: 2, name: "All tools", item: PAGE_URL },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(collectionLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }}
      />
      <div className="pt-[4.75rem] lg:pt-[5.25rem] overflow-hidden">
        <Header />
        <main className="container py-14 lg:py-20">
          <nav aria-label="Breadcrumb" className="text-xs text-n-4">
            <span dir="ltr">
              <Link href={DEFAULT_HOMEPAGE_URL} className="hover:text-color-1">
                Idirak
              </Link>
              <span className="mx-2" aria-hidden="true">
                /
              </span>
              <span className="text-n-2">All tools</span>
            </span>
          </nav>

          <header className="mt-5 max-w-2xl">
            <span dir="ltr" className="v2-eyebrow">
              <LayoutGrid aria-hidden="true" className="h-4 w-4" />
              Product directory
            </span>

            <h1 className="mt-6 text-[2rem] font-semibold leading-tight text-n-1 lg:text-[2.75rem]">
              <span className="block">All tools, one page</span>
              <span
                dir="rtl"
                lang="ug"
                className="mt-1 block font-uyghur leading-loose text-n-3"
              >
                بارلىق قوراللار بىر بەتتە
              </span>
            </h1>

            <p className="mt-5 text-n-3">
              <bdi dir="ltr">{DESCRIPTION}</bdi>
            </p>
            <p
              dir="rtl"
              lang="ug"
              className="mt-3 font-uyghur leading-loose text-n-3"
            >
              {DESCRIPTION_UY}
            </p>
          </header>

          <dl className="mt-8 flex flex-wrap gap-3">
            {stats.map((stat) => (
              <div
                key={stat.key}
                className="rounded-2xl border border-n-1/10 bg-n-7/40 px-5 py-3"
              >
                <dt className="sr-only">{stat.en}</dt>
                <dd dir="ltr" className="flex items-baseline gap-2">
                  <span className="text-xl font-semibold text-n-1">
                    {stat.value}
                  </span>
                  <span className="text-sm text-n-4">{stat.en}</span>
                  <span
                    dir="rtl"
                    lang="ug"
                    className="font-uyghur text-sm text-n-4"
                  >
                    {stat.uy}
                  </span>
                </dd>
              </div>
            ))}
          </dl>

          <nav aria-labelledby="jump-to-category" className="mt-12">
            <h2
              id="jump-to-category"
              className="text-sm font-semibold uppercase tracking-wider text-n-4"
            >
              Jump to a category
            </h2>
            <ul className="mt-4 flex flex-wrap gap-2">
              {categoryRegistry.map((category) => (
                <li key={category.slug}>
                  <a
                    dir="ltr"
                    href={`#${category.slug}`}
                    className="v2-filter-chip inline-flex items-center gap-1.5"
                  >
                    {category.label.en}
                    <span className="text-n-4">{category.count}</span>
                  </a>
                </li>
              ))}
              <li>
                <Link
                  dir="ltr"
                  href={CATEGORY_BASE_PATH}
                  className="v2-filter-chip inline-flex items-center gap-1.5"
                >
                  Browse by category
                  <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5" />
                </Link>
              </li>
            </ul>
          </nav>

          <div className="mt-14 space-y-16">
            {categoryRegistry.map((category) => (
              <section
                key={category.slug}
                id={category.slug}
                aria-labelledby={`${category.slug}-heading`}
                className="scroll-mt-28"
              >
                <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2 border-b border-n-1/10 pb-4">
                  <h2
                    id={`${category.slug}-heading`}
                    className="flex flex-wrap items-baseline gap-3 text-xl font-semibold text-n-1 lg:text-2xl"
                  >
                    {category.label.en}
                    <span
                      dir="rtl"
                      lang="ug"
                      className="font-uyghur text-base font-normal text-n-3"
                    >
                      {category.label.uy}
                    </span>
                  </h2>
                  <div className="flex items-center gap-4 text-xs">
                    <span dir="ltr" className="text-n-4">
                      {categoryToolCount(category)}
                    </span>
                    <Link
                      dir="ltr"
                      href={category.path}
                      className="inline-flex items-center gap-1 font-medium text-color-1 hover:underline"
                    >
                      View category
                      <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </div>

                {/*
                  The grid keeps the page's direction: its cards are the same
                  component the homepage directory renders, and they read in
                  whichever language the reader chose. Previews stay lazy
                  through `next/image`, so putting the whole catalogue on one
                  page still fetches only the thumbnails scrolled into view.
                */}
                <div className="mt-6">
                  <CategoryProjectGrid slug={category.slug} />
                </div>
              </section>
            ))}
          </div>
        </main>
        <Footer />
      </div>
    </>
  );
}
