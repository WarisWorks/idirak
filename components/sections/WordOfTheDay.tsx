"use client";

import AwazReader from "@/components/ui/AwazReader";
import { useSyncExternalStore } from "react";
import Link from "@/components/ui/SiteLink";
import CardFrame from "@/components/ui/CardFrame";
import { ArrowUpRight, Sparkles } from "@/components/ui/SpriteIcon";
import { useLanguage } from "@/lib/i18n/context";
import {
  glossaryAnchorPath,
  tokyoDay,
  wordForDay,
  wordPath,
  type GlossaryWord,
} from "@/lib/word-of-the-day";

const copy = {
  uy: {
    tag: "بۈگۈنكى ئاتالغۇ",
    share: "ھەمبەھىرلەش",
    glossary: "ئاتالغۇ لۇغىتىدە كۆرۈش",
    suggest: "تېخىمۇ ياخشى ئاتالغۇ تەكلىپ قىلىش",
  },
  en: {
    tag: "Uyghur tech word of the day",
    share: "Share",
    glossary: "See it in the glossary",
    suggest: "Suggest a better term",
  },
} as const;

// The date only matters once per page view, so there is nothing to listen to.
const subscribe = () => () => {};

/**
 * One AI glossary term a day (lib/word-of-the-day.ts). The page is built
 * ahead of time: the server snapshot is the build day, and React switches to
 * the browser's day straight after hydrating, so the two never disagree.
 */
export default function WordOfTheDay({
  words,
  buildDay,
}: {
  words: readonly GlossaryWord[];
  buildDay: string;
}) {
  const { language, dir } = useLanguage();
  const text = copy[language];
  const day = useSyncExternalStore(subscribe, () => tokyoDay(), () => buildDay);

  if (!words.length) return null;
  const word = wordForDay(day, words);

  return (
    <section
      id="word"
      className="relative border-b border-n-1/10 py-14 lg:py-20"
      dir={dir}
      aria-labelledby="word-title"
    >
      <div className="container">
        <div className="relative mx-auto max-w-4xl rounded-3xl border border-color-1/20 bg-color-1/[0.05] p-6 sm:p-10">
          <CardFrame />
          <div className="flex flex-wrap items-center justify-between gap-3">
            <span className="v2-eyebrow">
              <Sparkles aria-hidden="true" className="h-4 w-4" />
              {text.tag}
            </span>
            <span lang="ug" dir="rtl" className="font-uyghur text-sm text-n-4">
              {word.topic}
            </span>
          </div>

          <h2 id="word-title" className="mt-6">
            <span lang="ug" dir="rtl" className="block font-uyghur text-4xl font-semibold leading-snug text-n-1 sm:text-5xl">
              {word.uy}
            </span>
            <span lang="en" dir="ltr" className="mt-2 block w-fit text-lg font-medium text-color-1 sm:text-xl">
              {word.en}
            </span>
          </h2>
          <p lang="ug" dir="rtl" className="mt-5 font-uyghur text-lg leading-9 text-n-3">
            {word.definition}
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <AwazReader key={word.id} source={`word/${word.id}`} title={word.uy} text={word.uy + ". " + word.definition} />
            <Link href={wordPath(word)} prefetch={false} className="v2-primary-button px-5 py-3">
              {text.share}
              <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
            </Link>
            <Link href={glossaryAnchorPath(word)} prefetch={false} className="v2-secondary-button px-5 py-3">
              {text.glossary}
            </Link>
            <Link href="#community" className="inline-flex min-h-11 items-center px-2 text-sm font-semibold text-color-1 hover:underline">
              {text.suggest}
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
