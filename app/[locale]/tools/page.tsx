import type { CSSProperties } from "react";
import type { Metadata } from "next";
import Link from "@/components/ui/SiteLink";
import { ArrowUpRight } from "@/components/ui/SpriteIcon";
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
import { TWITTER_SITE, IDIRAK_PUBLISHER, DEFAULT_HOMEPAGE_URL, absoluteUrl, serializeJsonLd } from "@/lib/seo";
import styles from "./toolsHero.module.css";
import catalogue from "./catalogue.module.css";

const TOOL_COUNT = projectRegistry.length;
const CATEGORY_COUNT = categoryRegistry.length;
const PAGE_URL = absoluteUrl(TOOLS_INDEX_PATH);

const TITLE = `All ${TOOL_COUNT} Idirak Tools | بارلىق ئىدراك قوراللىرى`;
const DESCRIPTION = `All ${TOOL_COUNT} Idirak tools on one page, in ${CATEGORY_COUNT} categories: AI, language, education, design, games and everyday work. Free for the Uyghur language community.`;
const DESCRIPTION_UY = `ئىدراكتىكى بارلىق ${TOOL_COUNT} قورال بىر بەتتە — ${CATEGORY_COUNT} تۈرگە ئايرىلغان، ھەممىسى ھەقسىز.`;

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: PAGE_URL },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-snippet": -1, "max-image-preview": "large" },
  },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: PAGE_URL,
    siteName: "Idirak",
    type: "website",
    images: [
      {
        url: absoluteUrl("/og-image.png"),
        width: 1200,
        height: 630,
        alt: `All ${TOOL_COUNT} Idirak tools`,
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

/**
 * Category names ride the two orbits behind the hero. The busiest ones read
 * best at chip size, and they are real names rather than filler, so the figure
 * says something true about the catalogue. Angles are spread evenly per ring.
 */
const ORBIT_RINGS = [
  { radius: "var(--ring-outer)", count: 5, reverse: false },
  { radius: "var(--ring-inner)", count: 3, reverse: true },
] as const;

function orbitNodes() {
  const names = categoryRegistry.map((category) => category.label.en);
  let taken = 0;

  return ORBIT_RINGS.map((ring) => {
    const labels = names.slice(taken, taken + ring.count);
    taken += ring.count;
    return {
      ...ring,
      nodes: labels.map((label, index) => ({
        label,
        angle: `${(360 / labels.length) * index}deg`,
      })),
    };
  });
}

/** Rows of cards per column count, for each section's height estimate. */
function categoryRows(count: number) {
  return {
    "--rows-1": count,
    "--rows-2": Math.ceil(count / 2),
    "--rows-3": Math.ceil(count / 3),
    "--rows-4": Math.ceil(count / 4),
  } as CSSProperties;
}

/*
  Both languages are written into the page rather than switched at runtime, so
  a crawler reads the Uyghur copy too. That puts LTR and RTL text in one
  document while the surrounding direction is whichever the reader picked, so
  each mixed run states its own `dir` — otherwise "19 tools" renders as
  "tools 19" and an English sentence loses its full stop to the wrong end.
  Only inline elements carry `dir`: blocks keep the page's own direction, so
  the layout still reads the way the rest of the site does in either language.
*/

/*
  The reader's own language leads and the other follows as the smaller line,
  so a Uyghur reader meets a Uyghur page and both texts stay in the HTML.
*/
const COPY = {
  uy: {
    home: "ئىدراك",
    crumb: "بارلىق قوراللار",
    indexed: (count: number) => `${count} قورال تىزىملاندى`,
    jump: "تۈرگە ئاتلاش",
    browse: "تۈر بويىچە كۆرۈش",
    view: "تۈرنى كۆرۈش",
  },
  en: {
    home: "Idirak",
    crumb: "All tools",
    indexed: (count: number) => `${count} tools indexed`,
    jump: "Jump to a category",
    browse: "Browse by category",
    view: "View category",
  },
} as const;

export default async function ToolsIndexPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const isUy = locale !== "en";
  const copy = COPY[isUy ? "uy" : "en"];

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
      publisher: IDIRAK_PUBLISHER,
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
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(collectionLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(breadcrumbLd) }}
      />
      <div className="pt-[4.75rem] lg:pt-[5.25rem] overflow-hidden">
        <Header />
        <main>
          <section className={styles.hero}>
            <div aria-hidden="true" className="v2-aurora v2-aurora-one" />
            <div aria-hidden="true" className="v2-aurora v2-aurora-two" />
            <div aria-hidden="true" className="v2-neural-grid" />
            <div aria-hidden="true" className={styles.scan} />
            <div aria-hidden="true" className="v2-atlas-band" />

            <div className="container relative z-10 py-16 lg:py-24">
              <nav aria-label="Breadcrumb" className="text-xs text-n-4">
                <span className={isUy ? "font-uyghur text-sm" : undefined}>
                  <Link
                    href={DEFAULT_HOMEPAGE_URL}
                    className="hover:text-color-1"
                  >
                    {copy.home}
                  </Link>
                  <span className="mx-2" aria-hidden="true">
                    /
                  </span>
                  <span className="text-n-2">{copy.crumb}</span>
                </span>
              </nav>

              <div className="mt-8 grid items-center gap-12 lg:grid-cols-[minmax(0,1fr)_auto] lg:gap-10">
                <div className="max-w-2xl">
                  <span className="v2-eyebrow">
                    <span className={styles.pulseDot} aria-hidden="true" />
                    <span
                      className={
                        isUy
                          ? "font-uyghur text-xs"
                          : "font-code text-[0.68rem] uppercase tracking-[0.16em]"
                      }
                    >
                      {copy.indexed(TOOL_COUNT)}
                    </span>
                  </span>

                  {isUy ? (
                    <h1 className="mt-7 font-uyghur text-[2.25rem] font-semibold leading-[1.4] text-n-1 lg:text-[3.5rem]">
                      <span className="block">بارلىق قوراللار</span>
                      <span className="v2-gradient-text block">بىر بەتتە</span>
                      <span
                        dir="ltr"
                        lang="en"
                        className="mt-3 block w-fit font-sans text-[1.1rem] font-normal leading-normal text-n-3 lg:text-[1.35rem]"
                      >
                        All tools, one page
                      </span>
                    </h1>
                  ) : (
                    <h1 className="mt-7 text-[2.25rem] font-semibold leading-[1.05] tracking-tight text-n-1 lg:text-[3.5rem]">
                      <span className="block">
                        <bdi>All tools,</bdi>
                      </span>
                      <span className="v2-gradient-text block">
                        <bdi>one page</bdi>
                      </span>
                      <span
                        dir="rtl"
                        lang="ug"
                        className="mt-3 block w-fit font-uyghur text-[1.35rem] font-normal leading-loose tracking-normal text-n-3 lg:text-[1.75rem]"
                      >
                        بارلىق قوراللار بىر بەتتە
                      </span>
                    </h1>
                  )}

                  {isUy ? (
                    <>
                      <p className="mt-6 font-uyghur text-lg leading-loose text-n-3">
                        {DESCRIPTION_UY}
                      </p>
                      <p lang="en" className="mt-3 text-sm text-n-4">
                        <bdi dir="ltr">{DESCRIPTION}</bdi>
                      </p>
                    </>
                  ) : (
                    <>
                      <p className="mt-6 text-n-3">
                        <bdi dir="ltr">{DESCRIPTION}</bdi>
                      </p>
                      <p
                        dir="rtl"
                        lang="ug"
                        className="mt-3 font-uyghur leading-loose text-n-3"
                      >
                        {DESCRIPTION_UY}
                      </p>
                    </>
                  )}

                  <dl className="mt-8 flex flex-wrap gap-3">
                    {stats.map((stat) => (
                      <div
                        key={stat.key}
                        className="rounded-2xl border border-n-1/10 bg-n-8/60 px-5 py-3 backdrop-blur-sm"
                      >
                        <dt className="sr-only">{isUy ? stat.uy : stat.en}</dt>
                        <dd className="flex items-baseline gap-2">
                          <span dir="ltr" className="text-xl font-semibold text-n-1">
                            {stat.value}
                          </span>
                          {isUy ? (
                            <span className="font-uyghur text-sm text-n-3">
                              {stat.uy}
                            </span>
                          ) : (
                            <span className="text-sm text-n-4">{stat.en}</span>
                          )}
                        </dd>
                      </div>
                    ))}
                  </dl>

                  <p
                    dir="ltr"
                    className="mt-6 flex items-center gap-2 font-code text-[0.7rem] text-n-4"
                  >
                    <span className="text-color-1">$</span>
                    idirak index --all --categories={CATEGORY_COUNT}
                    <span className={styles.caret} aria-hidden="true" />
                  </p>
                </div>

                {/*
                  Decorative: the counts it would otherwise announce are already
                  text in the stat list above and the chips below.
                */}
                {/*
                  Desktop only. Stacked under the copy it pushes the catalogue
                  a full screen down, and this page exists to reach the list.
                */}
                <div aria-hidden="true" className="relative hidden lg:block">
                  <div className={styles.constellation}>
                    <span className={`${styles.ring} ${styles.ringOuter}`} />
                    <span className={`${styles.ring} ${styles.ringInner}`} />

                    {orbitNodes().map((ring) => (
                      <div
                        key={ring.radius}
                        className={`${styles.track} ${
                          ring.reverse ? styles.trackReverse : ""
                        }`}
                      >
                        {ring.nodes.map((node) => (
                          <span
                            key={node.label}
                            className={styles.node}
                            style={
                              {
                                "--a": node.angle,
                                "--r": ring.radius,
                              } as CSSProperties
                            }
                          >
                            <span className={styles.nodeLabel}>
                              {node.label}
                            </span>
                          </span>
                        ))}
                      </div>
                    ))}

                    <div className={styles.core}>
                      <span className={styles.coreRing} />
                      <span className={styles.coreFace}>
                        <span className={styles.coreCount}>{TOOL_COUNT}</span>
                        <span className={styles.coreLabel}>tools</span>
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <div className="container py-14 lg:py-20">
            <nav aria-labelledby="jump-to-category" className="mt-12">
              <h2
                id="jump-to-category"
                className={
                  isUy
                    ? "font-uyghur text-base font-semibold text-n-3"
                    : "text-sm font-semibold uppercase tracking-wider text-n-4"
                }
              >
                {copy.jump}
              </h2>
              <ul className="mt-4 flex flex-wrap gap-2">
                {categoryRegistry.map((category) => (
                  <li key={category.slug}>
                    <a
                      href={`#${category.slug}`}
                      className={`v2-filter-chip inline-flex items-center gap-1.5 ${isUy ? "font-uyghur" : ""}`}
                    >
                      {isUy ? category.label.uy : category.label.en}
                      <span dir="ltr" className="text-n-4">{category.count}</span>
                    </a>
                  </li>
                ))}
                <li>
                  <Link
                    href={CATEGORY_BASE_PATH}
                    className={`v2-filter-chip inline-flex items-center gap-1.5 ${isUy ? "font-uyghur" : ""}`}
                  >
                    {copy.browse}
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
                  className={`scroll-mt-28 ${catalogue.category}`}
                  style={categoryRows(category.count)}
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2 border-b border-n-1/10 pb-4">
                    <h2
                      id={`${category.slug}-heading`}
                      className="flex flex-wrap items-baseline gap-3 text-xl font-semibold text-n-1 lg:text-2xl"
                    >
                      {isUy ? (
                        <>
                          <span className="font-uyghur">{category.label.uy}</span>
                          <span
                            dir="ltr"
                            lang="en"
                            className="text-sm font-normal text-n-4"
                          >
                            {category.label.en}
                          </span>
                        </>
                      ) : (
                        <>
                          {category.label.en}
                          <span
                            dir="rtl"
                            lang="ug"
                            className="font-uyghur text-base font-normal text-n-3"
                          >
                            {category.label.uy}
                          </span>
                        </>
                      )}
                    </h2>
                    <div className="flex items-center gap-4 text-xs">
                      {isUy ? (
                        <span className="font-uyghur text-sm text-n-4">
                          {category.count} قورال
                        </span>
                      ) : (
                        <span dir="ltr" className="text-n-4">
                          {categoryToolCount(category)}
                        </span>
                      )}
                      <Link
                        href={category.path}
                        className={`inline-flex min-h-11 items-center gap-1 font-medium text-color-1 hover:underline ${isUy ? "font-uyghur text-sm" : ""}`}
                      >
                        {copy.view}
                        <ArrowUpRight
                          aria-hidden="true"
                          className="h-3.5 w-3.5"
                        />
                      </Link>
                    </div>
                  </div>

                  {/*
                    The grid keeps the page's direction: its cards are the
                    same component the homepage directory renders, and they
                    read in whichever language the reader chose. Previews stay
                    lazy through `next/image`, so putting the whole catalogue
                    on one page still fetches only the thumbnails scrolled
                    into view.
                  */}
                  <div className="mt-6">
                    <CategoryProjectGrid slug={category.slug} />
                  </div>
                </section>
              ))}
            </div>
          </div>
        </main>
        <Footer />
      </div>
    </>
  );
}
