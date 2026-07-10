"use client";

import Link from "next/link";
import { ArrowUpRight, Brain, Grid2x2, Sparkles } from "lucide-react";
import { useLanguage } from "@/lib/i18n/context";
import { tools } from "@/lib/constants";

type ToolItem = (typeof tools)[number];

const copy = {
  uy: {
    eyebrow: "Idirak V2 · تۇتاشقان ئېكولوگىيە",
    title: "ئۇيغۇرچە AI مۇلازىمەتلىرىنىڭ بىر ئەقلىي مەركىزى",
    description:
      "تىل، ئاۋاز، OCR، مائارىپ، ئىجادىيەت ۋە كۈندىلىك قوراللارنى بىر تۇتاش Idirak تەجرىبىسىدە بايقاڭ.",
    core: "ئىدراك مەركىزى",
    coreCopy:
      "ئۇيغۇرچە AI مەھسۇلاتلىرى، بىلىم ۋە ئىجادىيەتنىڭ ئورتاق كىرىش ئېغىزى.",
    open: "قورالنى ئېچىش",
    all: "بارلىق قوراللار",
    new: "يېڭى",
    note: "بۇ كۆرۈنۈش مۇناسىۋەتلىك مۇلازىمەتلەرنى تەشكىللەيدۇ؛ بارلىق قوراللار ئۆزئارا سانلىق مەلۇمات ئالماشتۇرىدۇ دېگەنلىك ئەمەس.",
  },
  en: {
    eyebrow: "Idirak V2 · Connected ecosystem",
    title: "One intelligent home for Uyghur AI services",
    description:
      "Discover language, speech, OCR, education, creativity, and everyday tools through one coherent Idirak experience.",
    core: "Idirak Core",
    coreCopy:
      "A shared entry point for Uyghur AI products, knowledge, learning, and creativity.",
    open: "Open tool",
    all: "Browse all tools",
    new: "New",
    note: "This view organizes related services; it does not imply that every tool exchanges data with every other tool.",
  },
};

const featuredIds = [28, 27, 49, 50, 52, 31, 60, 63];
const positions = [
  "left-0 top-0",
  "left-3 top-[25%]",
  "left-3 top-[50%]",
  "left-0 top-[75%]",
  "right-0 top-0",
  "right-3 top-[25%]",
  "right-3 top-[50%]",
  "right-0 top-[75%]",
];

function ToolCard({
  tool,
  language,
}: {
  tool: ToolItem;
  language: "uy" | "en";
}) {
  const Icon = tool.icon;
  const content = copy[language];

  return (
    <a
      href={tool.url}
      target="_blank"
      rel="noopener noreferrer"
      className="v2-ecosystem-card group"
    >
      <div className="flex items-start justify-between gap-3">
        <span className="v2-ecosystem-icon">
          <Icon aria-hidden="true" className="h-5 w-5" />
        </span>
        <div className="flex flex-wrap justify-end gap-1.5">
          {tool.isNew && (
            <span className="v2-new-badge">
              <Sparkles aria-hidden="true" className="h-3 w-3" />
              {content.new}
            </span>
          )}
          <span className="v2-category-badge">
            {tool.category.label[language]}
          </span>
        </div>
      </div>
      <h3 className="mt-5 font-semibold text-n-1 transition-colors group-hover:text-color-1">
        {tool.name[language]}
      </h3>
      <p className="mt-2 line-clamp-2 text-sm leading-6 text-n-3">
        {tool.description[language]}
      </p>
      <span className="mt-auto flex items-center gap-2 pt-4 text-xs font-semibold text-color-1">
        {content.open}
        <ArrowUpRight
          aria-hidden="true"
          className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
        />
      </span>
    </a>
  );
}

function Core({ language, count }: { language: "uy" | "en"; count: number }) {
  const content = copy[language];
  return (
    <div className="v2-ecosystem-core">
      <div aria-hidden="true" className="v2-core-rings" />
      <div className="relative z-10">
        <span className="mx-auto flex h-20 w-20 items-center justify-center rounded-full border border-color-1/30 bg-gradient-to-br from-color-1/20 via-n-8 to-cyan-400/10 shadow-[0_0_60px_rgba(124,92,255,0.2)]">
          <Brain aria-hidden="true" className="h-9 w-9 text-color-1" />
        </span>
        <span className="v2-concept-badge mt-5 inline-flex">
          {content.core}
        </span>
        <h3
          className="mt-4 text-3xl font-semibold tracking-tight text-n-1"
          dir="ltr"
        >
          Idirak
        </h3>
        <p className="mt-1 text-lg text-color-1" dir="rtl">
          ئىدراك
        </p>
        <p className="mx-auto mt-4 max-w-[17rem] text-sm leading-6 text-n-3">
          {content.coreCopy}
        </p>
        <p className="mt-4 text-xs text-n-4">{count} connected entry points</p>
        <Link href="#projects" className="v2-primary-button mt-6">
          <Grid2x2 aria-hidden="true" className="h-4 w-4" />
          {content.all}
        </Link>
      </div>
    </div>
  );
}

function ConnectionLines() {
  return (
    <svg
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full"
      viewBox="0 0 1200 840"
      preserveAspectRatio="none"
    >
      <defs>
        <linearGradient id="v2-ecosystem-line" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#36D8FF" stopOpacity="0.1" />
          <stop offset="50%" stopColor="#7C5CFF" stopOpacity="0.7" />
          <stop offset="100%" stopColor="#16B8A6" stopOpacity="0.1" />
        </linearGradient>
      </defs>
      <g
        fill="none"
        stroke="url(#v2-ecosystem-line)"
        strokeWidth="1.5"
        strokeDasharray="7 11"
      >
        <path d="M600 420C490 290 410 80 260 60" />
        <path d="M600 420C500 360 400 270 270 270" />
        <path d="M600 420C500 470 400 490 270 500" />
        <path d="M600 420C490 570 410 710 260 730" />
        <path d="M600 420C710 290 790 80 940 60" />
        <path d="M600 420C700 360 800 270 930 270" />
        <path d="M600 420C700 470 800 490 930 500" />
        <path d="M600 420C710 570 790 710 940 730" />
      </g>
    </svg>
  );
}

export default function AIEcosystem() {
  const { language, dir } = useLanguage();
  const content = copy[language];
  const featured = featuredIds
    .map((id) => tools.find((tool) => tool.id === id))
    .filter((tool): tool is ToolItem => Boolean(tool));

  return (
    <section
      id="ecosystem"
      className="v2-ecosystem-section"
      dir={dir}
      aria-labelledby="ecosystem-title"
    >
      <div aria-hidden="true" className="v2-atlas-field" />
      <div className="container relative">
        <header className="mx-auto max-w-3xl text-center">
          <span className="v2-eyebrow">
            <Sparkles aria-hidden="true" className="h-4 w-4" />
            {content.eyebrow}
          </span>
          <h2 id="ecosystem-title" className="v2-section-title mt-6">
            {content.title}
          </h2>
          <p className="v2-section-copy mx-auto mt-5">{content.description}</p>
        </header>

        <div className="mt-12 xl:hidden">
          <div className="mx-auto max-w-md">
            <Core language={language} count={featured.length} />
          </div>
          <div
            aria-hidden="true"
            className="mx-auto h-14 w-px bg-gradient-to-b from-color-1 to-transparent"
          />
          <div className="grid gap-4 sm:grid-cols-2">
            {featured.map((tool) => (
              <ToolCard key={tool.id} tool={tool} language={language} />
            ))}
          </div>
        </div>

        <div className="relative mt-16 hidden min-h-[52.5rem] xl:block">
          <ConnectionLines />
          <div className="absolute left-1/2 top-1/2 z-10 w-[22rem] -translate-x-1/2 -translate-y-1/2">
            <Core language={language} count={featured.length} />
          </div>
          {featured.map((tool, index) => (
            <div
              key={tool.id}
              className={`absolute z-10 w-[20rem] ${positions[index]}`}
            >
              <ToolCard tool={tool} language={language} />
            </div>
          ))}
        </div>

        <p className="mx-auto mt-10 max-w-3xl text-center text-xs leading-5 text-n-4">
          {content.note}
        </p>
      </div>
    </section>
  );
}
