import Link from "next/link";
import type { Metadata } from "next";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import {
  DEFAULT_HOMEPAGE_URL,
  absoluteUrl,
  pageSocialMetadata,
  serializeJsonLd,
} from "@/lib/seo";
import { NEWS_PATH, getNewsPosts } from "@/lib/news";
import { CategoryTag, NewsDate, newsPostPath } from "./NewsParts";

const TITLE = "ئۇچۇر تېخنىكىسى خەۋەرلىرى | IT News";
const DESCRIPTION =
  "سۈنئىي ئىدراك، پروگرامما، يېڭى مودېللار ۋە تور بىخەتەرلىكى ھەققىدىكى ئەڭ يېڭى خەۋەرلەر ئۇيغۇرچە. Daily IT news in Uyghur.";

export const metadata: Metadata = {
  // The brand is written out: the root " | Idirak" template is kept by plain titles too.
  title: { absolute: `${TITLE} | Idirak` },
  description: DESCRIPTION,
  alternates: { canonical: absoluteUrl(NEWS_PATH) },
  ...pageSocialMetadata(`${TITLE} | Idirak`, DESCRIPTION, NEWS_PATH),
};

export default function NewsIndexPage() {
  const posts = getNewsPosts();

  const collectionJsonLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "Idirak IT News",
    alternateName: "ئۇچۇر تېخنىكىسى خەۋەرلىرى",
    url: absoluteUrl(NEWS_PATH),
    inLanguage: "ug",
    isPartOf: { "@type": "WebSite", name: "Idirak", url: DEFAULT_HOMEPAGE_URL },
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

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(collectionJsonLd) }}
      />
      <div className="pt-[4.75rem] lg:pt-[5.25rem] overflow-hidden">
        <Header />
        <main dir="rtl" lang="ug" className="font-uyghur">
          <section className="container mx-auto max-w-4xl px-5 py-14 md:py-20">
            <p className="mb-3 text-xs font-code uppercase tracking-tagline text-color-1" dir="ltr">
              IT News
            </p>
            <h1 className="font-uyghur text-3xl font-semibold leading-[1.6] text-n-1 md:text-5xl">
              ئۇچۇر تېخنىكىسى خەۋەرلىرى
            </h1>
            <p className="mt-5 max-w-2xl font-uyghur text-lg leading-[2] text-n-3">
              سۈنئىي ئىدراك، پروگرامما، يېڭى مودېللار ۋە تور بىخەتەرلىكى ساھەسىدىكى
              مۇھىم خەۋەرلەر — ھەر كۈنى ئۇيغۇرچە، ئىشەنچلىك مەنبەلەر بىلەن.
            </p>

            {posts.length === 0 ? (
              <p className="mt-12 text-n-3">تېخى خەۋەر يوق.</p>
            ) : (
              <ol className="mt-12 space-y-5">
                {posts.map((post) => (
                  <li key={post.slug}>
                    <article className="group relative rounded-2xl border border-n-1/10 bg-n-7/40 p-6 transition-colors hover:border-color-1/40 md:p-8">
                      <div className="mb-4 flex flex-wrap items-center gap-3">
                        <CategoryTag category={post.category} />
                        <NewsDate date={post.date} />
                      </div>
                      <h2 className="font-uyghur text-xl font-semibold leading-[1.8] text-n-1 md:text-2xl">
                        <Link
                          href={newsPostPath(post.slug)}
                          className="after:absolute after:inset-0 group-hover:text-color-1"
                        >
                          {post.title}
                        </Link>
                      </h2>
                      <p className="mt-3 font-uyghur leading-[2] text-n-3">{post.summary}</p>
                    </article>
                  </li>
                ))}
              </ol>
            )}
          </section>
        </main>
        <Footer />
      </div>
    </>
  );
}
