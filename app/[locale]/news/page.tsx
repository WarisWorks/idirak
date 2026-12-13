import Link from "@/components/ui/SiteLink";
import type { Metadata } from "next";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import {
  IDIRAK_PUBLISHER,
  breadcrumbJsonLd,
  DEFAULT_HOMEPAGE_URL,
  absoluteUrl,
  pageSocialMetadata,
  serializeJsonLd,
} from "@/lib/seo";
import { Rss } from "lucide-react";
import { NEWS_FEED_PATH, NEWS_PATH, getNewsPosts, toNewsCard } from "@/lib/news";
import { newsPostPath } from "./NewsParts";
import NewsIndex from "./NewsIndex";

const TITLE = "تېخنىكا خەۋەرلىرى | ئۇيغۇرچە IT ۋە سۈنئىي ئىدراك خەۋەرلىرى";
const DESCRIPTION =
  "ئىدراك تېخنىكا خەۋەرلىرى — سۈنئىي ئىدراك، پروگرامما، يېڭى مودېللار ۋە تور بىخەتەرلىكى ھەققىدىكى ئەڭ يېڭى ئۇچۇر تېخنىكىسى خەۋەرلىرى ئۇيغۇرچە.";

export const metadata: Metadata = {
  // The brand is written out: the root " | Idirak" template is kept by plain titles too.
  title: { absolute: `${TITLE} | Idirak` },
  description: DESCRIPTION,
  alternates: {
    canonical: absoluteUrl(NEWS_PATH),
    types: { "application/rss+xml": absoluteUrl(NEWS_FEED_PATH) },
  },
  ...pageSocialMetadata(`${TITLE} | Idirak`, DESCRIPTION, NEWS_PATH),
};

export default function NewsIndexPage() {
  const posts = getNewsPosts();
  const cards = posts.map(toNewsCard);

  const collectionJsonLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "تېخنىكا خەۋەرلىرى",
    alternateName: "Idirak IT News",
    url: absoluteUrl(NEWS_PATH),
    inLanguage: "ug",
    isPartOf: { "@type": "WebSite", name: "Idirak", url: DEFAULT_HOMEPAGE_URL, publisher: IDIRAK_PUBLISHER },
    mainEntity: {
      "@type": "ItemList",
      numberOfItems: posts.length,
      itemListElement: posts.map((post, index) => ({
        "@type": "ListItem",
        position: index + 1,
        url: absoluteUrl(newsPostPath(post.slug)),
        name: post.title,
      })),
    },
  };

  const breadcrumbs = breadcrumbJsonLd([
    { name: "Home", item: DEFAULT_HOMEPAGE_URL },
    { name: "تېخنىكا خەۋەرلىرى", item: absoluteUrl(NEWS_PATH) },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(collectionJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(breadcrumbs) }}
      />
      <div className="pt-[4.75rem] lg:pt-[5.25rem] overflow-hidden">
        <Header />
        <main dir="rtl" lang="ug" className="font-uyghur">
          <div className="relative">
            <div
              aria-hidden
              className="pointer-events-none absolute inset-x-0 top-0 h-80 bg-[radial-gradient(60%_100%_at_70%_0%,rgb(var(--accent-violet)/0.16),transparent_70%)]"
            />
            <section className="container relative mx-auto max-w-5xl px-5 pb-20 pt-10 md:pt-16">
              <nav aria-label="Breadcrumb" className="mb-8 font-uyghur text-sm text-n-4">
                <ol className="flex flex-wrap items-center gap-2">
                  <li>
                    <Link href="/" className="hover:text-color-1">
                      باش بەت
                    </Link>
                  </li>
                  <li aria-hidden>‹</li>
                  <li aria-current="page" className="text-n-2">
                    تېخنىكا خەۋەرلىرى
                  </li>
                </ol>
              </nav>

              <header className="mb-10 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
                <div>
                  <p className="mb-3 font-uyghur text-sm font-semibold text-color-1">
                    ئىدراك · تېخنىكا خەۋەرلىرى
                  </p>
                  <h1 className="font-uyghur text-[2.1rem] font-semibold leading-[1.5] text-n-1 md:text-5xl">
                    تېخنىكا خەۋەرلىرى
                  </h1>
                  <p className="mt-4 max-w-2xl font-uyghur text-lg leading-[2] text-n-3">
                    ئىدراك تېخنىكا خەۋەرلىرى سۈنئىي ئىدراك، پروگرامما، يېڭى مودېللار ۋە تور
                    بىخەتەرلىكى ساھەسىدىكى مۇھىم يېڭىلىقلارنى ھەر كۈنى ئۇيغۇرچە يەتكۈزىدۇ.
                    ھەر بىر خەۋەر ئىشەنچلىك مەنبەلەرگە ئاساسلىنىپ يېزىلىدۇ.
                  </p>
                </div>
                <div className="flex shrink-0 items-center gap-6 font-uyghur text-sm text-n-3">
                  <span>
                    <span dir="ltr" className="block font-code text-2xl text-n-1">
                      {posts.length}
                    </span>
                    خەۋەر
                  </span>
                  <span className="h-10 w-px bg-n-1/10" aria-hidden />
                  <span>
                    <span className="block font-uyghur text-2xl text-n-1">ھەر كۈنى</span>
                    يېڭىلىنىدۇ
                  </span>
                  <span className="h-10 w-px bg-n-1/10" aria-hidden />
                  <a
                    href={NEWS_FEED_PATH}
                    className="inline-flex min-h-11 items-center gap-2 rounded-lg px-2 text-color-1 hover:underline"
                  >
                    <Rss aria-hidden className="h-4 w-4" />
                    <span dir="ltr">RSS</span>
                  </a>
                </div>
              </header>

              <NewsIndex posts={cards} />
            </section>
          </div>
        </main>
        <Footer />
      </div>
    </>
  );
}
