"use client";

import Link from "@/components/ui/SiteLink";
import { ArrowUpRight, Sparkles } from "@/components/ui/SpriteIcon";
import { useLanguage } from "@/lib/i18n/context";
import { TOOLS_INDEX_PATH } from "@/lib/categories";

const copy = {
  uy: {
    tag: "سۇپا ھەققىدە",
    title: "ئىدراك سۇپىسى قانداق ئىشلەيدۇ؟",
    text: "ئېكولوگىيە سىستېمىسى، ئالاھىدە مەھسۇلاتلار، AI مودېللىرى، كۆرسەتمە سىنلار ۋە باشلاش قەدەملىرى — ھەممىسى مۇشۇ بەتتە.",
    tools: "بارلىق قوراللار",
  },
  en: {
    tag: "Platform",
    title: "How the Idirak platform works",
    text: "The ecosystem, featured products, AI models, demo videos and getting-started steps, all on one page.",
    tools: "Browse all tools",
  },
} as const;

/** Opening of /platform; the sections below it are the homepage's former long tail. */
export default function PlatformIntro() {
  const { language, dir } = useLanguage();
  const text = copy[language];

  return (
    <section className="relative pb-6 pt-28 lg:pt-36" dir={dir}>
      <div className="container text-center">
        <span className="v2-eyebrow">
          <Sparkles aria-hidden="true" className="h-4 w-4" />
          {text.tag}
        </span>
        <h1 className="v2-section-title mx-auto mt-6">{text.title}</h1>
        <p className="v2-section-copy mx-auto mt-5">{text.text}</p>
        <Link href={TOOLS_INDEX_PATH} className="v2-primary-button mt-8 px-5 py-3">
          {text.tools}
          <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
        </Link>
      </div>
    </section>
  );
}
