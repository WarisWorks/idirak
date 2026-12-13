import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Link from "@/components/ui/SiteLink";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import CategoryProjectGrid from "@/components/sections/CategoryProjectGrid";
import {
  categoryRegistry,
  categoryToolCount,
  describeCategory,
  describeCategoryCard,
  getCategory,
  getCategoryProjects,
  CATEGORY_BASE_PATH,
} from "@/lib/categories";
import { metaDescription } from "@/lib/meta-text";
import { ogCardVersion } from "@/lib/og-card-version";
import { TWITTER_SITE, IDIRAK_PUBLISHER, DEFAULT_HOMEPAGE_URL, absoluteUrl, serializeJsonLd } from "@/lib/seo";
import { UYGHUR_AI_HUB_PATHS } from "@/lib/i18n/routes";

interface Props {
  params: Promise<{ slug: string; locale?: string }>;
}

export function generateStaticParams() {
  return categoryRegistry.map((category) => ({ slug: category.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const category = getCategory(slug);
  if (!category) return {};

  const categoryTitle = category.slug === "games"
    ? "Uyghur Games"
    : category.slug === "tools"
      ? "Uyghur Tools"
      : `${category.label.en} Tools`;
  const title = `${categoryTitle} — ${category.label.uy}`;
  const socialTitle = `${title} | Idirak`;
  // English leads, as in the title; the Uyghur intro follows when both fit
  // the snippet (lib/meta-text.ts) and is on the page either way.
  const description = metaDescription(describeCategory(category, "en"), describeCategory(category, "uy"));
  const url = absoluteUrl(category.path);

  /*
    The picture itself comes from opengraph-image.tsx in this directory, which
    is prerendered per category at this exact path. It is named here rather
    than left to the file convention because the convention can only carry one
    `alt` string for the whole route, which would describe all 22 cards
    identically; pointing at the same route by hand keeps the image and gives
    each category alt text of its own.

    Naming it also means supplying the version Next would otherwise append.
    Crawlers keep images by URL, so without it a shared link would go on
    showing the old card after a label, a count, or the design changed.
  */
  const version = ogCardVersion([
    category.label.uy,
    category.label.en,
    // The rendered phrase, not the bare number: the card draws this exact
    // string, so rewording it changes the picture even when the count has not
    // moved, and the URL has to move with it.
    categoryToolCount(category),
  ]);
  const image = {
    url: `${url}/opengraph-image?${version}`,
    width: 1200,
    height: 630,
    type: "image/png",
    alt: describeCategoryCard(category),
  };

  return {
    title,
    description,
    alternates: { canonical: url },
    robots: {
      index: true,
      follow: true,
      googleBot: { index: true, follow: true, "max-snippet": -1, "max-image-preview": "large" },
    },
    openGraph: {
      title: socialTitle,
      description,
      url,
      siteName: "Idirak",
      type: "website",
      images: [image],
    },
    twitter: {
      site: TWITTER_SITE,
      card: "summary_large_image",
      title: socialTitle,
      description,
      images: [image],
    },
  };
}

export default async function CategoryPage({ params }: Props) {
  const { slug, locale } = await params;
  // The reader's language leads; the other stays in the HTML as the smaller line.
  const isUy = locale !== "en";
  const category = getCategory(slug);
  if (!category) notFound();

  const projects = getCategoryProjects(slug);
  const url = absoluteUrl(category.path);

  const collectionLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: `${category.label.en} tools on Idirak`,
    alternateName: category.label.uy,
    description: describeCategory(category, "en"),
    url,
    inLanguage: ["ug", "en"],
    isPartOf: {
      "@type": "WebSite",
      name: "Idirak",
      url: DEFAULT_HOMEPAGE_URL,
      publisher: IDIRAK_PUBLISHER,
    },
    mainEntity: {
      "@type": "ItemList",
      numberOfItems: projects.length,
      itemListElement: projects.map((project, index) => ({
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
      { "@type": "ListItem", position: 1, name: "Idirak", item: DEFAULT_HOMEPAGE_URL },
      {
        "@type": "ListItem",
        position: 2,
        name: "Categories",
        item: absoluteUrl(CATEGORY_BASE_PATH),
      },
      { "@type": "ListItem", position: 3, name: category.label.en, item: url },
    ],
  };

  const siblings = categoryRegistry.filter((entry) => entry.slug !== slug);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(collectionLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(breadcrumbLd) }}
      />
      <div className="pt-[4.75rem] lg:pt-[5.25rem] overflow-hidden">
        <Header />
        <main className="container py-14 lg:py-20">
          <nav aria-label="Breadcrumb" className={isUy ? "font-uyghur text-sm text-n-4" : "text-xs text-n-4"}>
            <Link href={CATEGORY_BASE_PATH} className="inline-flex min-h-11 items-center hover:text-color-1">
              {isUy ? "تۈرلەر" : "Categories"}
            </Link>
            <span className="mx-2" aria-hidden="true">
              /
            </span>
            <span className="text-n-2">{isUy ? category.label.uy : category.label.en}</span>
          </nav>

          {isUy ? (
            <>
              <h1 className="mt-3 font-uyghur text-[2rem] font-semibold leading-snug text-n-1 lg:text-[2.75rem]">
                {category.label.uy}
                <span dir="ltr" lang="en" className="mt-2 block w-fit font-sans text-lg font-normal text-n-4">
                  {category.label.en}
                </span>
              </h1>
              <p className="mt-5 max-w-2xl font-uyghur text-lg leading-loose text-n-3">
                {describeCategory(category, "uy")}
              </p>
              <p lang="en" className="mt-2 max-w-2xl text-sm text-n-4">
                <bdi dir="ltr">{describeCategory(category, "en")}</bdi>
              </p>
            </>
          ) : (
            <>
              <h1 className="mt-3 text-[2rem] font-semibold leading-tight text-n-1 lg:text-[2.75rem]">
                {category.label.en}
                <span dir="rtl" lang="ug" className="block font-uyghur text-n-3">{category.label.uy}</span>
              </h1>
              <p className="mt-5 max-w-2xl text-n-3">
                {describeCategory(category, "en")}
              </p>
              <p className="mt-2 max-w-2xl font-uyghur text-n-3" dir="rtl" lang="ug">
                {describeCategory(category, "uy")}
              </p>
            </>
          )}

          {category.slug === "ai" && (
            <p className="mt-5 flex flex-wrap gap-x-6 gap-y-2 text-sm font-semibold text-color-1">
              <Link href={UYGHUR_AI_HUB_PATHS.en} hrefLang="en" className="hover:underline">
                Uyghur AI guide and FAQ
              </Link>
              <Link
                href={UYGHUR_AI_HUB_PATHS.uy}
                hrefLang="ug"
                lang="ug"
                dir="rtl"
                className={`font-uyghur hover:underline ${isUy ? "order-first" : ""}`}
              >
                سۈنئىي ئىدراك قوللانمىسى
              </Link>
            </p>
          )}

          <section aria-labelledby="category-tools" className="mt-10">
            <h2
              id="category-tools"
              className={isUy ? "font-uyghur text-base font-semibold text-n-3" : "text-sm font-semibold uppercase tracking-wider text-n-4"}
            >
              {isUy ? (
                <>{category.count} قورال</>
              ) : (
                <bdi dir="ltr">{categoryToolCount(category)}</bdi>
              )}
            </h2>
            <div className="mt-4">
              <CategoryProjectGrid slug={category.slug} />
            </div>
          </section>

          <section aria-labelledby="other-categories" className="mt-16">
            <h2
              id="other-categories"
              className={isUy ? "font-uyghur text-base font-semibold text-n-3" : "text-sm font-semibold uppercase tracking-wider text-n-4"}
            >
              {isUy ? "باشقا تۈرلەر" : "Other categories"}
            </h2>
            <ul className="mt-4 flex flex-wrap gap-2">
              {siblings.map((entry) => (
                <li key={entry.slug}>
                  <Link href={entry.path} className={`v2-filter-chip ${isUy ? "font-uyghur" : ""}`}>
                    {isUy ? entry.label.uy : entry.label.en}
                    <span dir="ltr" className="ms-1 text-n-4">{entry.count}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        </main>
        <Footer />
      </div>
    </>
  );
}
