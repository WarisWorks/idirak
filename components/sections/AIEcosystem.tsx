"use client";

import Link from "next/link";
import type { CSSProperties } from "react";
import { ArrowUpRight, Brain, Grid2x2, Sparkles } from "lucide-react";
import BilingualBlobNameLoop from "@/components/ui/BilingualBlobNameLoop";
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

const featuredIds = [28, 27, 49, 50, 52, 31, 85, 63];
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
  signalIndex = 0,
}: {
  tool: ToolItem;
  language: "uy" | "en";
  signalIndex?: number;
}) {
  const Icon = tool.icon;
  const content = copy[language];

  return (
    <a
      href={tool.url}
      target="_blank"
      rel="noopener noreferrer"
      className="v2-ecosystem-card group"
      style={{ "--signal-delay": signalIndex * 0.62 + "s" } as CSSProperties}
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
        <span className="v2-core-brain mx-auto flex h-20 w-20 items-center justify-center rounded-full border border-color-1/30 bg-gradient-to-br from-color-1/20 via-n-8 to-cyan-400/10 shadow-[0_0_60px_rgba(124,92,255,0.2)]">
          <Brain aria-hidden="true" className="h-9 w-9 text-color-1" />
        </span>
        <span className="v2-concept-badge mt-5 inline-flex">
          {content.core}
        </span>
        <BilingualBlobNameLoop />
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

const connectionPaths = [
  "M600 420C490 290 410 80 260 60",
  "M600 420C500 360 400 270 270 270",
  "M600 420C500 470 400 490 270 500",
  "M600 420C490 570 410 710 260 730",
  "M600 420C710 290 790 80 940 60",
  "M600 420C700 360 800 270 930 270",
  "M600 420C700 470 800 490 930 500",
  "M600 420C710 570 790 710 940 730",
];

const connectionNodes = [
  [260, 60],
  [270, 270],
  [270, 500],
  [260, 730],
  [940, 60],
  [930, 270],
  [930, 500],
  [940, 730],
];

const PACKET_COLORS = [
  { id: "v2-streak-emerald", hex: "#34D399" },
  { id: "v2-streak-cyan", hex: "#36D8FF" },
  { id: "v2-streak-violet", hex: "#A78BFA" },
];

function packetTiming(index: number, phase: 0 | 1) {
  const duration = 3.8 + (index % 3) * 0.55;
  const begin = index * -0.57 - (phase * duration) / 2;
  return { duration, begin };
}

function DataPacket({
  path,
  index,
  phase,
}: {
  path: string;
  index: number;
  phase: 0 | 1;
}) {
  const reverse = index % 2 === 1;
  const { duration, begin: beginValue } = packetTiming(index, phase);
  const { hex: color, id: streakId } = PACKET_COLORS[index % 3];
  const begin = beginValue + "s";

  return (
    <>
      <line
        className="v2-data-streak"
        x1="-18"
        y1="0"
        x2="0"
        y2="0"
        stroke={`url(#${streakId})`}
        strokeWidth="2.8"
        strokeLinecap="round"
        filter="url(#v2-packet-glow)"
      >
        <animateMotion
          dur={duration + "s"}
          begin={begin}
          repeatCount="indefinite"
          path={path}
          rotate="auto"
          keyPoints={reverse ? "1;0" : "0;1"}
          keyTimes="0;1"
          calcMode="linear"
        />
        <animate
          attributeName="opacity"
          values="0;1;1;0"
          keyTimes="0;0.14;0.86;1"
          dur={duration + "s"}
          begin={begin}
          repeatCount="indefinite"
        />
      </line>
      <circle className="v2-data-packet" r="5.5" fill={color} filter="url(#v2-packet-glow)">
        <animateMotion
          dur={duration + "s"}
          begin={begin}
          repeatCount="indefinite"
          path={path}
          keyPoints={reverse ? "1;0" : "0;1"}
          keyTimes="0;1"
          calcMode="linear"
        />
        <animate
          attributeName="opacity"
          values="0;1;1;0"
          keyTimes="0;0.14;0.86;1"
          dur={duration + "s"}
          begin={begin}
          repeatCount="indefinite"
        />
      </circle>
    </>
  );
}

function ConnectionLines() {
  return (
    <svg
      aria-hidden="true"
      className="v2-connection-map pointer-events-none absolute inset-0 h-full w-full"
      viewBox="0 0 1200 840"
      preserveAspectRatio="none"
    >
      <defs>
        <linearGradient id="v2-ecosystem-line" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#36D8FF" stopOpacity="0.12" />
          <stop offset="48%" stopColor="#7C5CFF" stopOpacity="0.82" />
          <stop offset="100%" stopColor="#16B8A6" stopOpacity="0.12" />
        </linearGradient>
        <linearGradient id="v2-ecosystem-flow" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#36D8FF" stopOpacity="0" />
          <stop offset="48%" stopColor="#A78BFA" stopOpacity="1" />
          <stop offset="100%" stopColor="#34D399" stopOpacity="0" />
        </linearGradient>
        {PACKET_COLORS.map(({ id, hex }) => (
          <linearGradient key={id} id={id} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor={hex} stopOpacity="0" />
            <stop offset="100%" stopColor={hex} stopOpacity="0.95" />
          </linearGradient>
        ))}
        <filter id="v2-packet-glow" x="-300%" y="-300%" width="700%" height="700%">
          <feGaussianBlur stdDeviation="4" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      <g className="v2-connection-base" fill="none">
        {connectionPaths.map((path, index) => (
          <path key={index} d={path} />
        ))}
      </g>

      <g className="v2-connection-flow" fill="none">
        {connectionPaths.map((path, index) => (
          <path
            key={index}
            d={path}
            style={{ "--flow-delay": index * -0.42 + "s" } as CSSProperties}
          />
        ))}
      </g>

      <g className="v2-connection-nodes">
        {connectionNodes.map(([x, y], index) => {
          const { hex: color } = PACKET_COLORS[index % 3];
          return (
            <g
              key={index}
              className="v2-endpoint"
              style={{ "--node-delay": index * -0.48 + "s" } as CSSProperties}
            >
              <circle className="v2-endpoint-halo" cx={x} cy={y} r="10" />
              <circle className="v2-endpoint-dot" cx={x} cy={y} r="3.5" />
              {([0, 1] as const).map((phase) => {
                const { duration, begin } = packetTiming(index, phase);
                return (
                  <circle
                    key={phase}
                    className="v2-endpoint-arrival"
                    cx={x}
                    cy={y}
                    r="3.5"
                    stroke={color}
                  >
                    <animate
                      attributeName="r"
                      values="3.5;3.5;10;3.5"
                      keyTimes="0;0.83;0.9;1"
                      dur={duration + "s"}
                      begin={begin + "s"}
                      repeatCount="indefinite"
                    />
                    <animate
                      attributeName="opacity"
                      values="0;0;0.85;0"
                      keyTimes="0;0.83;0.9;1"
                      dur={duration + "s"}
                      begin={begin + "s"}
                      repeatCount="indefinite"
                    />
                  </circle>
                );
              })}
            </g>
          );
        })}
        <circle className="v2-hub-wave v2-hub-wave-one" cx="600" cy="420" r="22" />
        <circle className="v2-hub-wave v2-hub-wave-two" cx="600" cy="420" r="22" />
        <circle className="v2-hub-dot" cx="600" cy="420" r="5" />
      </g>

      <g className="v2-data-packets">
        {connectionPaths.map((path, index) => (
          <g key={index}>
            <DataPacket path={path} index={index} phase={0} />
            <DataPacket path={path} index={index} phase={1} />
          </g>
        ))}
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
            className="v2-mobile-data-link mx-auto h-14 w-px"
          />
          <div className="grid gap-4 sm:grid-cols-2">
            {featured.map((tool, index) => (
              <ToolCard
                key={tool.id}
                tool={tool}
                language={language}
                signalIndex={index}
              />
            ))}
          </div>
        </div>

        <div className="relative mt-16 hidden min-h-[63rem] xl:block">
          <ConnectionLines />
          <div className="absolute left-1/2 top-1/2 z-10 w-[22rem] -translate-x-1/2 -translate-y-1/2">
            <Core language={language} count={featured.length} />
          </div>
          {featured.map((tool, index) => (
            <div
              key={tool.id}
              className={`absolute z-10 w-[20rem] ${positions[index]}`}
            >
              <ToolCard tool={tool} language={language} signalIndex={index} />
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
