import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import ShareButton from "@/components/ui/ShareButton";
import {
  GLOSSARY_ARTICLE_PATH,
  getWord,
  glossaryAnchorPath,
  glossaryWords,
  wordPath,
} from "@/lib/glossary-words";
import { absoluteUrl } from "@/lib/seo";

interface Props {
  params: Promise<{ id: string; locale?: string }>;
}

export function generateStaticParams() {
  return glossaryWords.map((word) => ({ id: word.id }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const word = getWord(id);
  if (!word) return {};
  const title = `${word.uy} — ${word.en}`;
  const url = absoluteUrl(wordPath(word));
  return {
    title,
    description: word.definition,
    alternates: { canonical: url },
    // A share card for one glossary row: the glossary article is the page to
    // index, so these stay out of search results but keep their links followed.
    robots: { index: false, follow: true },
    // `images` comes from opengraph-image.tsx in this directory.
    openGraph: {
      type: "article",
      siteName: "Idirak",
      title: `${title} | Idirak`,
      description: word.definition,
      url,
      locale: "ug_CN",
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} | Idirak`,
      description: word.definition,
    },
  };
}

export default async function WordPage({ params }: Props) {
  const { id, locale } = await params;
  const word = getWord(id);
  if (!word) notFound();
  const isEn = locale === "en";
  const index = glossaryWords.indexOf(word);
  const next = glossaryWords[(index + 1) % glossaryWords.length];
  const previous = glossaryWords[(index - 1 + glossaryWords.length) % glossaryWords.length];

  return (
    <div className="pt-[4.75rem] lg:pt-[5.25rem] overflow-hidden">
      <Header />
      <main className="container max-w-3xl py-14 lg:py-20" dir={isEn ? "ltr" : "rtl"}>
        <p className={isEn ? "text-sm font-semibold text-color-1" : "font-uyghur text-sm font-semibold text-color-1"}>
          {isEn ? "Uyghur tech word" : "ئۇيغۇرچە تېخنىكا ئاتالغۇسى"}
          <span className="mx-2 text-n-4" aria-hidden="true">·</span>
          <span lang="ug" dir="rtl" className="font-uyghur text-n-4">{word.topic}</span>
        </p>

        <h1 className="mt-6">
          <span lang="ug" dir="rtl" className="block font-uyghur text-5xl font-semibold leading-snug text-n-1 sm:text-6xl">
            {word.uy}
          </span>
          <span lang="en" dir="ltr" className="mt-3 block w-fit text-xl font-medium text-color-1 sm:text-2xl">
            {word.en}
          </span>
        </h1>

        <p lang="ug" dir="rtl" className="mt-8 font-uyghur text-xl leading-10 text-n-2">
          {word.definition}
        </p>

        <div className="mt-10 flex flex-wrap items-center gap-3">
          <ShareButton
            url={absoluteUrl(wordPath(word))}
            title={`${word.uy} — ${word.en}`}
            summary={word.definition}
            language={isEn ? "en" : "uy"}
          />
          <Link href={glossaryAnchorPath(word)} className="v2-secondary-button px-5 py-3">
            {isEn ? "See it in the glossary" : "ئاتالغۇ لۇغىتىدە كۆرۈش"}
          </Link>
          <Link href="/ug#community" className="inline-flex min-h-11 items-center px-2 text-sm font-semibold text-color-1 hover:underline">
            {isEn ? "Suggest a better term" : "تېخىمۇ ياخشى ئاتالغۇ تەكلىپ قىلىش"}
          </Link>
        </div>

        <nav
          aria-label={isEn ? "More words" : "باشقا ئاتالغۇلار"}
          className="mt-14 flex flex-wrap items-center justify-between gap-4 border-t border-n-1/10 pt-6 text-sm"
        >
          <Link href={wordPath(previous)} className="inline-flex min-h-11 items-center gap-2 text-n-3 hover:text-color-1">
            <span aria-hidden="true">{isEn ? "←" : "→"}</span>
            <span lang="ug" dir="rtl" className="font-uyghur">{previous.uy}</span>
          </Link>
          <Link href={GLOSSARY_ARTICLE_PATH} className="inline-flex min-h-11 items-center text-n-3 hover:text-color-1">
            {isEn ? `All ${glossaryWords.length} terms` : `بارلىق ${glossaryWords.length} ئاتالغۇ`}
          </Link>
          <Link href={wordPath(next)} className="inline-flex min-h-11 items-center gap-2 text-n-3 hover:text-color-1">
            <span lang="ug" dir="rtl" className="font-uyghur">{next.uy}</span>
            <span aria-hidden="true">{isEn ? "→" : "←"}</span>
          </Link>
        </nav>
      </main>
      <Footer />
    </div>
  );
}
