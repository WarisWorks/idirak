"use client";

import { useMemo } from "react";
import Link from "next/link";
import {
  ArrowDown,
  ArrowUpRight,
  AudioLines,
  Bot,
  Braces,
  ImageIcon,
  Languages,
  Mic2,
  Network,
  ScanText,
  Sparkles,
} from "lucide-react";
import { useLanguage } from "@/lib/i18n/context";
import { tools } from "@/lib/constants";
import { projectUrl } from "@/lib/project-registry";

const copy = {
  uy: {
    eyebrow: "ئۇيغۇر تىلى ئۈچۈن ياسالغان AI ئېكولوگىيە سىستېمىسى",
    titleA: "تىل، مەدەنىيەت ۋە بىلىم ئۈچۈن",
    titleB: "ئۇيغۇرچە سۈنئىي ئىدراك.",
    description:
      "Idirak بولسا تەرجىمە، ئاۋاز تونۇش، OCR، مائارىپ، ئىجادىيەت ۋە كۈندىلىك ئىشلەپچىقىرىشنى بىرلەشتۈرگەن ئۇيغۇرچە AI ئېكولوگىيە سىستېمىسى.",
    primary: "خىزمەت بوشلۇقىنى ئېچىش",
    secondary: "زامان AI نى سىناش",
    explore: "ئېكولوگىيە سىستېمىسىنى بايقاش",
    tools: "قورال ۋە مۇلازىمەت",
    languages: "ئۇيغۇرچە ئالدىن",
    access: "ھەممەيلەنگە ئېچىۋېتىلگەن",
    panelLabel: "ئىدراك ئەقلىي مەركىزى",
    panelTitle: "نېمە قىلماقچىسىز؟",
    prompt: "ئۇيغۇرچە ئاۋازنى تېكىستقا ئايلاندۇرۇپ، قىسقىچە خۇلاسىلەڭ...",
    processing: "ئۇيغۇرچە مەزمۇن تەھلىل قىلىنىۋاتىدۇ",
  },
  en: {
    eyebrow: "The AI ecosystem built for the Uyghur language",
    titleA: "Intelligence for language,",
    titleB: "culture, and knowledge.",
    description:
      "Idirak brings translation, speech, OCR, education, creativity, and everyday productivity into one connected Uyghur-first AI ecosystem.",
    primary: "Open Workspace",
    secondary: "Try Zaman AI",
    explore: "Discover the ecosystem",
    tools: "tools and services",
    languages: "Uyghur-first",
    access: "Open to everyone",
    panelLabel: "Idirak Intelligence Center",
    panelTitle: "What would you like to create?",
    prompt: "Transcribe this Uyghur audio and turn it into a clear summary...",
    processing: "Understanding Uyghur context",
  },
};

const capabilities = [
  { icon: Bot, uy: "پاراڭ", en: "Chat" },
  { icon: Languages, uy: "تەرجىمە", en: "Translate" },
  { icon: ScanText, uy: "OCR", en: "OCR" },
  { icon: Mic2, uy: "ئاۋاز", en: "Speech" },
  { icon: ImageIcon, uy: "كۆرۈش", en: "Vision" },
  { icon: Braces, uy: "كود", en: "Developer" },
];

export default function Hero() {
  const { language, dir } = useLanguage();
  const content = useMemo(() => copy[language], [language]);

  return (
    <section id="hero" className="v2-hero" dir={dir}>
      <div aria-hidden="true" className="v2-aurora v2-aurora-one" />
      <div aria-hidden="true" className="v2-aurora v2-aurora-two" />
      <div aria-hidden="true" className="v2-neural-grid" />
      <div aria-hidden="true" className="v2-atlas-band" />

      <div className="container relative z-10">
        <div className="grid min-h-[calc(100svh-2rem)] items-center gap-14 pb-20 pt-28 lg:grid-cols-[minmax(0,1.04fr)_minmax(25rem,0.96fr)] lg:gap-10 lg:pb-24 lg:pt-32 xl:gap-20">
          <div className="max-w-[47rem]">
            <div className="v2-eyebrow">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
              </span>
              <span>{content.eyebrow}</span>
            </div>

            <h1 className="v2-hero-title mt-8">
              <span className="block text-n-1">{content.titleA}</span>
              <span className="v2-gradient-text block">{content.titleB}</span>
            </h1>

            <p className="mt-7 max-w-[41rem] text-base leading-8 text-n-3 sm:text-lg lg:text-xl lg:leading-9">
              {content.description}
            </p>

            <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <Link
                href="/workspace"
                className="v2-primary-button h-12 px-6 sm:w-auto"
              >
                <Network aria-hidden="true" className="h-4 w-4" />
                {content.primary}
                <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
              </Link>
              <Link
                href={projectUrl("zaman")}
                target="_blank"
                rel="noopener noreferrer"
                className="v2-secondary-button h-12 px-6 sm:w-auto"
              >
                {content.secondary}
                <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
              </Link>
            </div>

            <dl className="mt-10 grid max-w-[39rem] grid-cols-3 gap-2 border-t border-n-1/10 pt-6 sm:gap-3">
              <div>
                <dt className="text-2xl font-semibold tracking-tight text-n-1 sm:text-3xl">
                  {tools.length}+
                </dt>
                <dd className="mt-1 text-xs leading-5 text-n-3 sm:text-sm">
                  {content.tools}
                </dd>
              </div>
              <div className="border-s border-n-1/10 ps-4">
                <dt className="text-sm font-semibold text-n-1 sm:text-base">
                  ئۇيغۇرچە
                </dt>
                <dd className="mt-1 text-xs leading-5 text-n-3 sm:text-sm">
                  {content.languages}
                </dd>
              </div>
              <div className="border-s border-n-1/10 ps-4">
                <dt className="text-sm font-semibold text-n-1 sm:text-base">
                  24/7
                </dt>
                <dd className="mt-1 text-xs leading-5 text-n-3 sm:text-sm">
                  {content.access}
                </dd>
              </div>
            </dl>
          </div>

          <div className="relative mx-auto w-full max-w-[38rem] lg:mx-0">
            {/* Orbit rings + corner accent dots */}
            <div
              aria-hidden="true"
              className="v2-hero-orbit v2-hero-orbit-one"
            >
              <span className="absolute left-1/2 top-0 h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-violet-400/60 shadow-[0_0_6px_2px_rgba(139,92,246,0.5)]" />
              <span className="absolute bottom-0 right-0 h-1 w-1 translate-x-1/2 translate-y-1/2 rounded-full bg-cyan-400/50" />
            </div>
            <div
              aria-hidden="true"
              className="v2-hero-orbit v2-hero-orbit-two"
            >
              <span className="absolute right-0 top-1/2 h-1 w-1 translate-x-1/2 -translate-y-1/2 rounded-full bg-emerald-400/50 shadow-[0_0_4px_2px_rgba(52,211,153,0.4)]" />
            </div>

            <div className="v2-command-center">
              <div className="flex items-center justify-between border-b border-n-1/10 px-5 py-4">
                <div className="flex items-center gap-3">
                  <span className="v2-logo-mark h-9 w-9">
                    <Sparkles aria-hidden="true" className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-n-1">
                      {content.panelLabel}
                    </p>
                    <p className="mt-0.5 text-[0.68rem] uppercase tracking-[0.16em] text-n-3">
                      AI OS · V2.0
                    </p>
                  </div>
                </div>
                <span className="flex items-center gap-2 rounded-full border border-emerald-400/20 bg-emerald-400/10 px-2.5 py-1 text-[0.68rem] font-medium text-emerald-500 dark:text-emerald-300">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />{" "}
                  Live
                </span>
              </div>

              <div className="p-5 sm:p-7">
                <p className="v2-kicker">{content.panelTitle}</p>
                <div className="mt-5 grid grid-cols-3 gap-2">
                  {capabilities.map((item) => {
                    const Icon = item.icon;
                    return (
                      <div key={item.en} className="v2-capability-tile">
                        <Icon aria-hidden="true" className="h-5 w-5" />
                        <span>{item[language]}</span>
                      </div>
                    );
                  })}
                </div>

                <div className="v2-prompt-box mt-5">
                  <p className="min-h-[3rem] text-sm leading-6 text-n-2">
                    {content.prompt}
                  </p>
                  <div className="mt-5 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        className="v2-mini-button"
                        aria-label="Add audio"
                      >
                        <AudioLines className="h-4 w-4" />
                      </button>
                      <button
                        type="button"
                        className="v2-mini-button"
                        aria-label="Add image"
                      >
                        <ImageIcon className="h-4 w-4" />
                      </button>
                    </div>
                    <span className="flex h-9 w-9 items-center justify-center rounded-full bg-n-1 text-n-8 shadow-lg">
                      <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
                    </span>
                  </div>
                </div>

                <div className="mt-5 flex items-center gap-3 rounded-2xl border border-color-1/20 bg-color-1/5 px-4 py-3">
                  <span className="v2-ai-loader" aria-hidden="true" />
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between">
                      <p className="truncate text-xs font-medium text-n-2">
                        {content.processing}
                      </p>
                      <span className="font-code text-[0.6rem] text-color-1 opacity-80 tabular-nums">
                        {language === "uy" ? "٪٧٤" : "74%"}
                      </span>
                    </div>
                    <div className="mt-2 h-1 overflow-hidden rounded-full bg-n-1/10">
                      <div className="v2-progress-line h-full rounded-full" />
                    </div>
                    <div className="mt-2 flex gap-1" aria-hidden="true">
                      {Array.from({ length: 8 }).map((_, i) => (
                        <span
                          key={i}
                          className="h-0.5 flex-1 rounded-full bg-color-1/30"
                          style={{ opacity: i < 6 ? 1 : 0.25 }}
                        />
                      ))}
                    </div>
                  </div>
                  <AudioLines
                    aria-hidden="true"
                    className="h-4 w-4 text-color-1"
                  />
                </div>
              </div>
            </div>

            <div className="v2-floating-chip -start-3 top-[18%] sm:-start-8">
              <Languages
                aria-hidden="true"
                className="h-4 w-4 text-cyan-500 dark:text-cyan-300"
              />
              <span>RTL · Uyghur</span>
            </div>
            <div className="v2-floating-chip -end-2 bottom-[16%] sm:-end-8">
              <Mic2
                aria-hidden="true"
                className="h-4 w-4 text-violet-500 dark:text-violet-300"
              />
              <span>ASR · TTS</span>
            </div>
            <div className="v2-floating-chip start-1/2 -translate-x-1/2 -top-4 sm:-top-6">
              <Network
                aria-hidden="true"
                className="h-4 w-4 text-emerald-500 dark:text-emerald-300"
              />
              <span>NLP · AI</span>
            </div>
          </div>
        </div>

        <Link
          href="#ecosystem"
          className="absolute bottom-6 start-1/2 hidden -translate-x-1/2 items-center gap-3 text-xs font-medium text-n-3 transition-colors hover:text-n-1 lg:flex"
        >
          <span>{content.explore}</span>
          <ArrowDown aria-hidden="true" className="h-4 w-4 animate-bounce" />
        </Link>
      </div>
    </section>
  );
}

