"use client";

import { Heart } from "lucide-react";
import { useLanguage } from "@/lib/i18n/context";
import { SOCIAL_PROFILES } from "@/lib/seo";

const copy = {
  uy: {
    title: "ئىدراك ھەقسىز — سىزنىڭ قوللىشىڭىز بىلەن.",
    text: (count: number) =>
      `${count} قورال، كۈندىلىك خەۋەرلەر ۋە ماقالىلەرنىڭ ھەممىسى ھەقسىز ۋە ئېلانسىز. Ko-fi ئارقىلىق قىلغان كىچىككىنە ياردىمىڭىز مۇلازىمېتىر چىقىمىنى كۆتۈرۈشكە ۋە يېڭى قوراللارنىڭ داۋاملىق چىقىشىغا ياردەم بېرىدۇ.`,
    button: "Ko-fi دا قوللاش",
    note: "بىر قېتىملىق ياكى ئايلىق — خالىغان سوممىدا.",
  },
  en: {
    title: "Idirak is free — kept going by people like you.",
    text: (count: number) =>
      `All ${count} tools, the daily news and the articles are free and ad-free. A small contribution on Ko-fi helps cover hosting and keeps new tools coming.`,
    button: "Support on Ko-fi",
    note: "One-off or monthly, any amount.",
  },
} as const;

/**
 * The homepage's ask for support, with the reason next to the button: a
 * visitor who knows the tools are free and ad-free knows what they are
 * paying for. Links to the same Ko-fi page as the header and footer.
 */
export default function SupportBand({ projectCount }: { projectCount: number }) {
  const { language, dir } = useLanguage();
  const text = copy[language];

  return (
    <section
      id="support"
      className="relative border-t border-n-1/10 py-14 lg:py-20"
      dir={dir}
      aria-labelledby="home-support-title"
    >
      <div className="container">
        <div className="mx-auto flex max-w-4xl flex-col items-start gap-6 rounded-3xl border border-rose-500/20 bg-rose-500/[0.06] p-6 sm:p-10 md:flex-row md:items-center md:justify-between">
          <div className="max-w-xl">
            <h2 id="home-support-title" className="text-2xl font-semibold leading-snug text-n-1 sm:text-3xl">
              {text.title}
            </h2>
            <p className="mt-3 leading-8 text-n-3">{text.text(projectCount)}</p>
          </div>
          <div className="flex shrink-0 flex-col items-start gap-2 md:items-center">
            <a
              href={SOCIAL_PROFILES.koFi}
              target="_blank"
              rel="noopener noreferrer"
              className="v2-support-cta"
            >
              <Heart aria-hidden="true" className="h-4 w-4" fill="currentColor" />
              {text.button}
            </a>
            <span className="text-xs text-n-4">{text.note}</span>
          </div>
        </div>
      </div>
    </section>
  );
}
