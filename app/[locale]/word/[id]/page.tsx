import AwazReader from "@/components/ui/AwazReader";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Link from "@/components/ui/SiteLink";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import ShareButton from "@/components/ui/ShareButton";
import { tools } from "@/lib/constants";
import {
  GLOSSARY_ARTICLE_PATH,
  getWord,
  glossaryAnchorPath,
  glossaryWords,
  wordPath,
  type GlossaryWord,
} from "@/lib/glossary-words";
import { toolIdsForWord } from "@/lib/glossary-tools";
import { toCyrillic, toLatin } from "@/lib/uyghur-script";
import { TWITTER_SITE, DEFAULT_HOMEPAGE_URL, absoluteUrl, faqPageJsonLd, serializeJsonLd } from "@/lib/seo";

interface Props {
  params: Promise<{ id: string; locale?: string }>;
}

/** How many other terms from the same glossary section the page links to. */
const SAME_TOPIC_LIMIT = 8;

export function generateStaticParams() {
  return glossaryWords.map((word) => ({ id: word.id }));
}

/**
 * The questions a reader searches with ("RAG نېمە؟", "RAG ئۇيغۇرچە نېمە
 * دېيىلىدۇ؟"), answered on the page and, from the same list, as FAQ data.
 */
function wordQuestions(word: GlossaryWord) {
  return [
    { question: `${word.uy} نېمە؟`, answer: word.definition },
    {
      question: `${word.en} ئۇيغۇرچە نېمە دېيىلىدۇ؟`,
      // The Latin and Cyrillic spellings are shown in their own boxes above:
      // inside a right-to-left sentence they would break the line order.
      answer: `${word.en} ئۇيغۇرچە «${word.uy}» دېيىلىدۇ.`,
    },
  ];
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const word = getWord(id);
  if (!word) return {};
  // The question form is how people search: "RAG نېمە", "مودېل نېمە".
  const title = `${word.uy} نېمە؟ — ${word.en}`;
  const description = `${word.definition} ${word.en} ئۇيغۇرچە «${word.uy}» دېيىلىدۇ.`;
  const url = absoluteUrl(wordPath(word));
  return {
    title,
    description,
    keywords: [word.uy, word.en, toLatin(word.uy), "ئۇيغۇرچە AI ئاتالغۇلىرى", "Uyghur AI terms"],
    alternates: { canonical: url },
    robots: { index: true, follow: true },
    // `images` comes from opengraph-image.tsx in this directory.
    openGraph: {
      type: "article",
      siteName: "Idirak",
      title: `${title} | Idirak`,
      description,
      url,
      locale: "ug_CN",
    },
    twitter: {
      site: TWITTER_SITE,
      card: "summary_large_image",
      title: `${title} | Idirak`,
      description,
    },
  };
}

export default async function WordPage({ params }: Props) {
  const { id, locale } = await params;
  const word = getWord(id);
  if (!word) notFound();
  const isEn = locale === "en";
  const url = absoluteUrl(wordPath(word));
  const index = glossaryWords.indexOf(word);
  const next = glossaryWords[(index + 1) % glossaryWords.length];
  const previous = glossaryWords[(index - 1 + glossaryWords.length) % glossaryWords.length];
  const sameTopic = glossaryWords
    .filter((other) => other.topic === word.topic && other.id !== word.id)
    .slice(0, SAME_TOPIC_LIMIT);
  const wordTools = toolIdsForWord(word.id)
    .map((toolId) => tools.find((tool) => tool.id === toolId))
    .filter((tool) => tool !== undefined);
  const questions = wordQuestions(word);
  const spellings = [
    { label: isEn ? "Uyghur" : "ئۇيغۇرچە", text: word.uy, lang: "ug", dir: "rtl" as const },
    { label: isEn ? "Latin script" : "لاتىن يېزىقى", text: toLatin(word.uy), lang: "ug-Latn", dir: "ltr" as const },
    { label: isEn ? "Cyrillic script" : "كىرىل يېزىقى", text: toCyrillic(word.uy), lang: "ug-Cyrl", dir: "ltr" as const },
    { label: isEn ? "English" : "ئىنگلىزچە", text: word.en, lang: "en", dir: "ltr" as const },
  ];

  const glossaryUrl = absoluteUrl(GLOSSARY_ARTICLE_PATH);
  const termLd = {
    "@context": "https://schema.org",
    "@type": "DefinedTerm",
    "@id": `${url}#term`,
    name: word.uy,
    alternateName: [word.en, toLatin(word.uy), toCyrillic(word.uy)],
    description: word.definition,
    inLanguage: "ug",
    url,
    inDefinedTermSet: {
      "@type": "DefinedTermSet",
      "@id": `${glossaryUrl}#glossary`,
      name: "ئۇيغۇرچە سۈنئىي ئىدراك ئاتالغۇلىرى",
      alternateName: "Uyghur AI glossary",
      url: glossaryUrl,
    },
  };
  const breadcrumbLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Idirak", item: DEFAULT_HOMEPAGE_URL },
      { "@type": "ListItem", position: 2, name: "ئاتالغۇ لۇغىتى", item: glossaryUrl },
      { "@type": "ListItem", position: 3, name: word.uy, item: url },
    ],
  };
  const faqLd = faqPageJsonLd(url, questions, "ug");

  return (
    <div className="pt-[4.75rem] lg:pt-[5.25rem] overflow-hidden">
      {[termLd, breadcrumbLd, faqLd].map((data, ldIndex) =>
        data ? (
          <script key={ldIndex} type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(data) }} />
        ) : null,
      )}
      <Header />
      <main className="container max-w-3xl py-14 lg:py-20" dir={isEn ? "ltr" : "rtl"}>
        <nav aria-label={isEn ? "Breadcrumb" : "يول كۆرسەتكۈچ"} className="flex flex-wrap items-center gap-2 text-sm text-n-4">
          <Link href={isEn ? "/en" : "/ug"} className="hover:text-n-1">Idirak</Link>
          <span aria-hidden="true" className="opacity-40">/</span>
          <Link href={GLOSSARY_ARTICLE_PATH} className={isEn ? "hover:text-n-1" : "font-uyghur hover:text-n-1"}>
            {isEn ? "Uyghur AI glossary" : "ئاتالغۇ لۇغىتى"}
          </Link>
          <span aria-hidden="true" className="opacity-40">/</span>
          <span lang="ug" dir="rtl" className="font-uyghur text-color-1">{word.topic}</span>
        </nav>

        <h1 className="mt-8">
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

        <AwazReader key={word.id} source={`word/${word.id}`} title={word.uy} text={word.uy + ". " + word.definition} />
        <section aria-labelledby="word-spellings" className="mt-12">
          <h2 id="word-spellings" className={isEn ? "text-lg font-bold text-n-1" : "font-uyghur text-lg font-bold text-n-1"}>
            {isEn ? "How it is written" : "يېزىلىشى"}
          </h2>
          <dl className="mt-4 grid gap-3 sm:grid-cols-2">
            {spellings.map((spelling) => (
              <div key={spelling.label} className="rounded-2xl border border-n-1/10 bg-n-7/40 px-5 py-4">
                <dt className={isEn ? "text-xs text-n-4" : "font-uyghur text-xs text-n-4"}>{spelling.label}</dt>
                <dd lang={spelling.lang} dir={spelling.dir} className="mt-1 font-uyghur text-lg font-semibold text-n-1">
                  {spelling.text}
                </dd>
              </div>
            ))}
          </dl>
        </section>

        {wordTools.length > 0 && (
          <section aria-labelledby="word-tools" className="mt-12">
            <h2 id="word-tools" className={isEn ? "text-lg font-bold text-n-1" : "font-uyghur text-lg font-bold text-n-1"}>
              {isEn ? "Try it in Uyghur" : "ئۇيغۇرچە سىناپ بېقىڭ"}
            </h2>
            <ul className="mt-4 grid gap-3 sm:grid-cols-2">
              {wordTools.map((tool) => (
                <li key={tool.id}>
                  <Link
                    href={`/tools/${tool.id}`}
                    className="block h-full rounded-2xl border border-n-1/10 bg-n-7/40 px-5 py-4 transition-colors hover:border-color-1"
                  >
                    <span lang="ug" dir="rtl" className="block font-uyghur font-semibold text-n-1">{tool.name.uy}</span>
                    <span lang="ug" dir="rtl" className="mt-1 block font-uyghur text-sm leading-7 text-n-4">{tool.description.uy}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        )}

        <section aria-labelledby="word-questions" className="mt-12">
          <h2 id="word-questions" className={isEn ? "text-lg font-bold text-n-1" : "font-uyghur text-lg font-bold text-n-1"}>
            {isEn ? "Questions" : "سوئاللار"}
          </h2>
          <dl lang="ug" dir="rtl" className="mt-4 space-y-3">
            {questions.map((entry) => (
              <div key={entry.question} className="rounded-2xl border border-n-1/10 bg-n-7/40 px-5 py-4">
                <dt className="font-uyghur font-semibold text-n-1">{entry.question}</dt>
                <dd className="mt-2 font-uyghur leading-8 text-n-3">{entry.answer}</dd>
              </div>
            ))}
          </dl>
        </section>

        {sameTopic.length > 0 && (
          <section aria-labelledby="word-topic" className="mt-12">
            <h2 id="word-topic" className={isEn ? "text-lg font-bold text-n-1" : "font-uyghur text-lg font-bold text-n-1"}>
              {isEn ? "More terms in " : ""}
              <span lang="ug" dir="rtl" className="font-uyghur">{word.topic}</span>
            </h2>
            <ul className="mt-4 flex flex-wrap gap-2">
              {sameTopic.map((other) => (
                <li key={other.id}>
                  <Link
                    href={wordPath(other)}
                    className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-n-1/10 px-4 py-2 text-sm transition-colors hover:border-color-1"
                  >
                    <span lang="ug" dir="rtl" className="font-uyghur font-semibold text-n-1">{other.uy}</span>
                    <span lang="en" dir="ltr" className="text-n-4">{other.en}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        )}

        <div className="mt-12 flex flex-wrap items-center gap-3">
          <ShareButton
            url={url}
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
