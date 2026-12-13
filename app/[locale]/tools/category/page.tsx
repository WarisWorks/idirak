import type { Metadata } from "next";
import Link from "@/components/ui/SiteLink";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import {
  categoryRegistry,
  describeCategory,
  CATEGORY_BASE_PATH,
  TOOLS_INDEX_PATH,
} from "@/lib/categories";
import { projectRegistry } from "@/lib/project-registry";
import { TWITTER_SITE, IDIRAK_PUBLISHER, DEFAULT_HOMEPAGE_URL, absoluteUrl, serializeJsonLd } from "@/lib/seo";

const TITLE = "Browse Idirak Tools by Category | ئىدراك قوراللىرى";
const DESCRIPTION_UY = `ئىدراكتىكى ${projectRegistry.length} قورال ${categoryRegistry.length} تۈرگە ئايرىلغان — AI، تىل، مائارىپ، لايىھە، ئويۇن ۋە باشقىلار. ھەممىسى ئۇيغۇر تىلى جامائىتى ئۈچۈن ھەقسىز.`;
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
    site: TWITTER_SITE,
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: [absoluteUrl("/og-image.png")],
  },
};

export default async function CategoryIndexPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  // The reader's language leads; the other stays in the HTML as the smaller line.
  const isUy = (await params).locale !== "en";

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
      publisher: IDIRAK_PUBLISHER,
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
          {isUy ? (
            <>
              <h1 className="font-uyghur text-[2rem] font-semibold leading-snug text-n-1 lg:text-[2.75rem]">
                تۈرلەر بويىچە كۆرۈش
                <span dir="ltr" lang="en" className="mt-2 block w-fit font-sans text-lg font-normal text-n-4">
                  Browse by category
                </span>
              </h1>
              <p className="mt-5 max-w-2xl font-uyghur text-lg leading-loose text-n-3">{DESCRIPTION_UY}</p>
              <p lang="en" className="mt-2 max-w-2xl text-sm text-n-4">
                <bdi dir="ltr">{DESCRIPTION}</bdi>
              </p>
            </>
          ) : (
            <>
              <h1 className="text-[2rem] font-semibold leading-tight text-n-1 lg:text-[2.75rem]">
                Browse by category
                <span dir="rtl" lang="ug" className="block font-uyghur text-n-3">تۈرلەر بويىچە كۆرۈش</span>
              </h1>
              <p className="mt-5 max-w-2xl text-n-3">{DESCRIPTION}</p>
            </>
          )}

          <Link
            href={TOOLS_INDEX_PATH}
            className={`mt-6 inline-flex min-h-11 items-center gap-1 text-sm font-medium text-color-1 hover:underline ${isUy ? "font-uyghur" : ""}`}
          >
            {isUy ? "ياكى بارلىق قوراللارنى بىر بەتتە كۆرۈڭ" : "Or see every tool on one page"}
          </Link>

          <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {categoryRegistry.map((category) => (
              <li key={category.slug}>
                <Link
                  href={category.path}
                  className="flex h-full flex-col rounded-2xl border border-n-1/10 bg-n-7/40 p-5 transition-colors hover:border-color-1/40"
                >
                  <span className="flex items-baseline justify-between gap-3">
                    <span className={`text-lg font-semibold text-n-1 ${isUy ? "font-uyghur" : ""}`}>
                      {isUy ? category.label.uy : category.label.en}
                    </span>
                    <span dir="ltr" className="text-xs text-n-4">{category.count}</span>
                  </span>
                  {isUy ? (
                    <span className="mt-1 text-sm text-n-4" dir="ltr" lang="en">
                      {category.label.en}
                    </span>
                  ) : (
                    <span className="mt-1 font-uyghur text-sm text-n-3" dir="rtl" lang="ug">
                      {category.label.uy}
                    </span>
                  )}
                  <span className={`mt-3 text-sm leading-7 text-n-4 ${isUy ? "font-uyghur" : ""}`}>
                    {describeCategory(category, isUy ? "uy" : "en")}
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
