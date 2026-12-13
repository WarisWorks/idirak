import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import {
  TWITTER_SITE,
  AUTHOR_NAME,
  AUTHOR_URL,
  DEFAULT_HOMEPAGE_URL,
  absoluteUrl,
  serializeJsonLd,
} from "@/lib/seo";
import { metaDescription, metaTitle } from "@/lib/meta-text";
import Link from "@/components/ui/SiteLink";
import {
  NEWS_CATEGORIES,
  NEWS_PATH,
  getNewsPost,
  getNewsPosts,
  newsHeadings,
  readingMinutes,
  relatedNewsPosts,
} from "@/lib/news";
import {
  CategoryTag,
  MetaDot,
  NewsBackLink,
  NewsBody,
  NewsDate,
  ReadingTime,
  TableOfContents,
  newsPostPath,
} from "../NewsParts";
import Reactions from "../Reactions";
import ShareButton from "@/components/ui/ShareButton";
import ScriptScope from "@/components/script/ScriptScope";
import ScriptSwitcher from "@/components/script/ScriptSwitcher";
import ScriptText from "@/components/script/ScriptText";

interface Props {
  params: Promise<{ slug: string }>;
}

function resolvePost(rawSlug: string) {
  return getNewsPost(decodeURIComponent(rawSlug));
}

export function generateStaticParams() {
  return getNewsPosts().map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = resolvePost(slug);
  if (!post) return {};

  const socialTitle = post.titleEn
    ? `${post.title} | ${post.titleEn} | Idirak`
    : `${post.title} | Idirak`;
  const title = metaTitle([socialTitle, `${post.title} | Idirak`, post.title]);
  const description = metaDescription(post.summary, post.summaryEn ?? "");
  const url = absoluteUrl(newsPostPath(post.slug));

  // og:image and twitter:image come from ./opengraph-image.tsx, a card drawn
  // for this post. Naming an image here would override it.
  return {
    title: { absolute: title },
    description,
    authors: [{ name: AUTHOR_NAME, url: AUTHOR_URL }],
    alternates: { canonical: url },
    openGraph: {
      type: "article",
      title: socialTitle,
      description,
      url,
      siteName: "Idirak",
      locale: "ug_CN",
      publishedTime: post.date,
      authors: [AUTHOR_NAME],
      section: NEWS_CATEGORIES[post.category].en,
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

function sourceLabel(url: string) {
  try {
    const parsed = new URL(url);
    return `${parsed.hostname.replace(/^www\./, "")}${parsed.pathname === "/" ? "" : parsed.pathname}`;
  } catch {
    return url;
  }
}

export default async function NewsPostPage({ params }: Props) {
  const { slug } = await params;
  const post = resolvePost(slug);
  if (!post) return notFound();

  const url = absoluteUrl(newsPostPath(post.slug));
  const minutes = readingMinutes(post.body);
  const headings = newsHeadings(post.body);
  const related = relatedNewsPosts(post);
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "NewsArticle",
    headline: post.title,
    alternativeHeadline: post.titleEn,
    description: post.summary,
    url,
    inLanguage: "ug",
    datePublished: post.date,
    articleSection: NEWS_CATEGORIES[post.category].en,
    image: [absoluteUrl(`/ug${newsPostPath(post.slug)}/opengraph-image`)],
    citation: post.sources,
    author: [
      { "@type": "Person", name: AUTHOR_NAME, url: AUTHOR_URL },
      { "@type": "Organization", name: "Idirak", url: DEFAULT_HOMEPAGE_URL },
    ],
    publisher: {
      "@type": "Organization",
      name: "Idirak",
      url: DEFAULT_HOMEPAGE_URL,
      logo: { "@type": "ImageObject", url: absoluteUrl("/og-image.png") },
    },
  };
  const breadcrumbLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Idirak", item: DEFAULT_HOMEPAGE_URL },
      { "@type": "ListItem", position: 2, name: "تېخنىكا خەۋەرلىرى", item: absoluteUrl(NEWS_PATH) },
      { "@type": "ListItem", position: 3, name: post.titleEn ?? post.title, item: url },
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
        <main dir="rtl" lang="ug" className="font-uyghur">
          <div className="relative">
            <div
              aria-hidden
              className="pointer-events-none absolute inset-x-0 top-0 h-96 bg-[radial-gradient(60%_100%_at_70%_0%,rgb(var(--accent-violet)/0.14),transparent_70%)]"
            />
            <article className="container relative mx-auto max-w-6xl px-5 pb-20 pt-8 md:pt-12">
              <nav aria-label="Breadcrumb" className="font-uyghur text-sm text-n-4">
                <ol className="flex flex-wrap items-center gap-2">
                  <li>
                    <Link href="/" className="hover:text-color-1">
                      باش بەت
                    </Link>
                  </li>
                  <li aria-hidden>‹</li>
                  <li>
                    <Link href={NEWS_PATH} className="hover:text-color-1">
                      تېخنىكا خەۋەرلىرى
                    </Link>
                  </li>
                  <li aria-hidden>‹</li>
                  <li className="text-n-3">{NEWS_CATEGORIES[post.category].uy}</li>
                </ol>
              </nav>

              <header className="mx-auto mt-8 max-w-3xl lg:mx-0">
                <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
                  <CategoryTag category={post.category} />
                  <NewsDate date={post.date} />
                  <MetaDot />
                  <ReadingTime minutes={minutes} />
                </div>
                <ScriptScope>
                  <h1 className="mt-5 font-uyghur text-[1.9rem] font-semibold leading-[1.6] text-n-1 md:text-[2.6rem]">
                    <ScriptText>{post.title}</ScriptText>
                  </h1>
                  <p className="mt-5 font-uyghur text-lg leading-[2] text-n-3 md:text-xl">
                    <ScriptText>{post.summary}</ScriptText>
                  </p>
                </ScriptScope>
                <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-y border-n-1/10 py-4">
                  <div className="flex items-center gap-3">
                    <span
                      aria-hidden
                      className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-color-1 to-color-5 font-uyghur text-sm text-white"
                    >
                      ئى
                    </span>
                    <span className="font-uyghur text-sm leading-tight">
                      <span className="block text-n-1">ئىدراك خەۋەرلىرى</span>
                      <span className="text-n-4">{post.sources.length} مەنبەگە ئاساسلانغان</span>
                    </span>
                  </div>
                  <div className="flex flex-wrap items-center gap-3">
                    {/* Read the post in Arabic, Latin or Cyrillic script. */}
                    <ScriptSwitcher />
                    <ShareButton url={url} title={post.title} summary={post.summary} />
                  </div>
                </div>
              </header>

              <div className="mt-10 grid gap-10 lg:grid-cols-[minmax(0,1fr)_18rem] lg:gap-14">
                <div className="mx-auto w-full max-w-3xl lg:mx-0">
                  <div className="mb-8 lg:hidden">
                    <TableOfContents headings={headings} />
                  </div>
                  <ScriptScope>
                    <NewsBody body={post.body} />
                  </ScriptScope>

                  <section
                    className="mt-14 rounded-2xl border border-n-1/10 bg-n-7/30 p-5 md:p-6"
                    aria-labelledby="news-sources"
                  >
                    <h2 id="news-sources" className="font-uyghur text-lg font-semibold text-n-1">
                      مەنبەلەر
                    </h2>
                    <ol className="mt-4 list-decimal space-y-2.5 ps-6 text-n-3 marker:text-n-4">
                      {post.sources.map((source) => (
                        <li key={source}>
                          <a
                            href={source}
                            target="_blank"
                            rel="noopener noreferrer"
                            dir="ltr"
                            className="break-all font-code text-sm text-color-1 underline-offset-4 hover:text-n-1 hover:underline"
                          >
                            {sourceLabel(source)}
                          </a>
                        </li>
                      ))}
                    </ol>
                  </section>

                  <div className="mt-8">
                    <Reactions slug={post.slug} />
                  </div>

                  <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
                    <NewsBackLink />
                    <ShareButton url={url} title={post.title} summary={post.summary} />
                  </div>
                </div>

                <aside className="hidden lg:block">
                  <div className="sticky top-28 space-y-5">
                    <TableOfContents headings={headings} />
                    <div className="rounded-2xl border border-n-1/10 bg-n-7/40 p-5">
                      <p className="font-uyghur text-sm leading-[1.9] text-n-3">
                        ھەر كۈنى بىر يېڭى IT خەۋىرى — سۈنئىي ئىدراك، پروگرامما، يېڭى مودېل ۋە
                        بىخەتەرلىك.
                      </p>
                      <Link
                        href={NEWS_PATH}
                        className="mt-3 inline-flex font-uyghur text-sm text-color-1 hover:text-n-1"
                      >
                        تېخنىكا خەۋەرلىرى ←
                      </Link>
                    </div>
                  </div>
                </aside>
              </div>

              {related.length ? (
                <section aria-labelledby="news-related" className="mt-20 border-t border-n-1/10 pt-12">
                  <h2 id="news-related" className="font-uyghur text-2xl font-semibold text-n-1">
                    مۇناسىۋەتلىك خەۋەرلەر
                  </h2>
                  <ul className="mt-6 grid gap-5 md:grid-cols-3">
                    {related.map((item) => (
                      <li key={item.slug}>
                        <article className="group relative h-full rounded-2xl border border-n-1/10 bg-n-7/40 p-5 transition-colors hover:border-color-1/40">
                          <div className="flex flex-wrap items-center gap-2">
                            <CategoryTag category={item.category} />
                            <NewsDate date={item.date} />
                          </div>
                          <h3 className="mt-3 font-uyghur text-lg font-semibold leading-[1.75] text-n-1">
                            <Link
                              href={newsPostPath(item.slug)}
                              className="after:absolute after:inset-0 group-hover:text-color-1"
                            >
                              {item.title}
                            </Link>
                          </h3>
                          <p className="mt-2 line-clamp-2 font-uyghur text-sm leading-[1.9] text-n-3">
                            {item.summary}
                          </p>
                        </article>
                      </li>
                    ))}
                  </ul>
                </section>
              ) : null}
            </article>
          </div>
        </main>
        <Footer />
      </div>
    </>
  );
}
