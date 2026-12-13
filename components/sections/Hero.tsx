"use client";

import { useMemo, useSyncExternalStore } from "react";
import Link from "@/components/ui/SiteLink";
import {
  ArrowDown,
  Bot,
  Gamepad2,
  ImageIcon,
  Languages,
  Mic2,
  Network,
  ScanText,
  Search,
} from "lucide-react";
import CardFrame from "@/components/ui/CardFrame";
import { ArrowUpRight, Sparkles } from "@/components/ui/SpriteIcon";
import { useLanguage } from "@/lib/i18n/context";
import { recordToolOpen, shortcutSnapshot, subscribeShortcuts } from "@/lib/workspace";
import { tools } from "@/lib/constants";
import { projectRegistry, projectUrl } from "@/lib/project-registry";
import {
  PERSONAS,
  PERSONA_STORAGE_KEY,
  QUICK_PERSONA_ID,
  findPersona,
} from "@/lib/start-here";
import { openGlobalSearch } from "@/lib/open-search";
import AnnouncementBar from "@/components/ui/AnnouncementBar";

const copy = {
  uy: {
    eyebrow: "ئۇيغۇر تىلى ئۈچۈن ياسالغان AI ئېكولوگىيە سىستېمىسى",
    titleA: "تىل، مەدەنىيەت ۋە بىلىم ئۈچۈن",
    titleB: "ئۇيغۇرچە سۈنئىي ئىدراك.",
    description:
      "Idirak بولسا تەرجىمە، ئاۋاز تونۇش، OCR، مائارىپ، ئىجادىيەت ۋە كۈندىلىك ئىشلەپچىقىرىشنى بىرلەشتۈرگەن ئۇيغۇرچە AI ئېكولوگىيە سىستېمىسى.",
    primary: "قورال تېپىش",
    secondary: "زامان AI نى سىناش",
    explore: "بارلىق قوراللارنى كۆرۈش",
    tools: "قورال ۋە مۇلازىمەت",
    languages: "ئۇيغۇرچە ئالدىن",
    access: "ھەممەيلەنگە ئېچىۋېتىلگەن",
    panelLabel: "قەيەردىن باشلايسىز؟",
    panelTitle: "قىلماقچى بولغان ئىشىڭىزنى تاللاڭ",
    search: "قورال ۋە ماقالە ئىزدەش",
    searchHint: "نامى ياكى ئىقتىدارى بويىچە ئىزدەڭ",
    shortcutHint: "قىسقا يولنى تاللاڭ ياكى بارلىق قوراللارنى ئىزدەڭ.",
    quickStart: "تېز باشلاش",
    whoAreYou: "سىز كىم؟ ئۆزىڭىزگە ماس قوراللارنى كۆرۈڭ",
  },
  en: {
    eyebrow: "The AI ecosystem built for the Uyghur language",
    titleA: "Intelligence for language,",
    titleB: "culture, and knowledge.",
    description:
      "Idirak brings translation, speech, OCR, education, creativity, and everyday productivity into one connected Uyghur-first AI ecosystem.",
    primary: "Find a tool",
    secondary: "Try Zaman AI",
    explore: "Browse all tools",
    tools: "tools and services",
    languages: "Uyghur-first",
    access: "Open to everyone",
    panelLabel: "Where would you like to start?",
    panelTitle: "Choose what you want to do",
    search: "Search tools and articles",
    searchHint: "Find a name, topic, or capability",
    shortcutHint: "Choose a shortcut or search the full directory.",
    quickStart: "Quick start",
    whoAreYou: "Who are you? See the tools that fit you",
  },
};

const capabilities = [
  { icon: Bot, uy: "پاراڭ", en: "Chat", href: projectUrl("zaman"), external: true },
  { icon: Languages, uy: "تەرجىمە", en: "Translate", href: projectUrl("terjime"), external: true },
  { icon: ScanText, uy: "رەسىمدىن تېكىست", en: "Read an image", href: projectUrl("aiocr"), external: true },
  { icon: Mic2, uy: "ئاۋازدىن تېكىست", en: "Transcribe", href: projectUrl("voice"), external: true },
  { icon: ImageIcon, uy: "نەقىش سىزىش", en: "Create patterns", href: projectUrl("neqish"), external: true },
  { icon: Gamepad2, uy: "ئويۇن ئويناش", en: "Play a game", href: "/tools/category/games", external: false },
];

const projectsById = new Map(projectRegistry.map((project) => [project.id, project]));

// The chosen persona is remembered per browser. Storage can be unavailable
// (private windows, blocked site data), so the choice also lives in memory.
const personaListeners = new Set<() => void>();
let memoryPersona: string | null = null;

function subscribePersona(listener: () => void) {
  personaListeners.add(listener);
  window.addEventListener("storage", listener);
  return () => {
    personaListeners.delete(listener);
    window.removeEventListener("storage", listener);
  };
}

function readPersona() {
  if (memoryPersona) return memoryPersona;
  try {
    return window.localStorage.getItem(PERSONA_STORAGE_KEY) ?? QUICK_PERSONA_ID;
  } catch {
    return QUICK_PERSONA_ID;
  }
}

const readServerPersona = () => QUICK_PERSONA_ID;

function choosePersona(id: string) {
  memoryPersona = id;
  try {
    window.localStorage.setItem(PERSONA_STORAGE_KEY, id);
  } catch {
    // The in-memory choice still applies for this visit.
  }
  personaListeners.forEach((listener) => listener());
}

export default function Hero() {
  const { language, dir } = useLanguage();
  const content = useMemo(() => copy[language], [language]);
  const personaId = useSyncExternalStore(subscribePersona, readPersona, readServerPersona);
  const persona = findPersona(personaId);
  const snapshot = useSyncExternalStore(subscribeShortcuts, shortcutSnapshot, () => "");
  const personal = snapshot.split(",").flatMap(id => {
    const project = projectsById.get(Number(id));
    return project ? [{ icon: project.icon, key: id, label: project.name[language], href: project.canonicalUrl, external: true }] : [];
  });
  const defaults = capabilities.filter(item => !personal.some(tool => tool.href === item.href))
    .map(item => ({ key: item.en, icon: item.icon, label: item[language], href: item.href, external: item.external }));
  const personaTiles = persona
    ? persona.tiles.flatMap((tile) => {
        const project = projectsById.get(tile.toolId);
        return project
          ? [{ key: `${persona.id}-${tile.toolId}`, icon: project.icon, label: tile.label[language], href: project.canonicalUrl, external: true }]
          : [];
      })
    : [...personal, ...defaults].slice(0, capabilities.length);
  const personaChoices = [
    { id: QUICK_PERSONA_ID, label: content.quickStart },
    ...PERSONAS.map((item) => ({ id: item.id, label: item.label[language] })),
  ];

  return (
    <section id="hero" className="v2-hero" dir={dir}>
      <div aria-hidden="true" className="v2-aurora v2-aurora-one" />
      <div aria-hidden="true" className="v2-aurora v2-aurora-two" />
      <div aria-hidden="true" className="v2-neural-grid" />
      <div aria-hidden="true" className="v2-atlas-band" />

      <div className="container relative z-10">
        <div className="grid items-center gap-9 pb-12 pt-20 sm:pt-24 lg:min-h-[calc(100svh-2rem)] lg:grid-cols-[minmax(0,1fr)_minmax(25rem,1fr)] lg:gap-12 lg:pb-24 lg:pt-28 xl:gap-16">
          <div className="mx-auto w-full max-w-[38rem] lg:mx-0 lg:max-w-none">
            <AnnouncementBar />
            <div className="v2-eyebrow">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
              </span>
              <span>{content.eyebrow}</span>
            </div>

            <h1 className="v2-hero-title mt-4 sm:mt-6">
              <span className="block text-n-1">{content.titleA}</span>
              <span className="v2-gradient-text block">{content.titleB}</span>
            </h1>

            <p className="mt-4 max-w-[38rem] text-pretty text-base leading-7 text-n-3 sm:mt-5 sm:text-lg sm:leading-8 rtl:leading-8 sm:rtl:leading-9">
              {content.description}
            </p>

            <div className="mt-5 flex flex-wrap gap-2.5 sm:mt-7 sm:gap-3">
              <Link
                href="#products"
                className="v2-primary-button h-12 grow px-6 sm:grow-0"
              >
                <Search aria-hidden="true" className="h-4 w-4" />
                {content.primary}
                <ArrowUpRight aria-hidden="true" className="h-4 w-4 rtl:-scale-x-100" />
              </Link>
              <Link
                href={projectUrl("zaman")}
                target="_blank"
                rel="noopener noreferrer"
                className="v2-secondary-button h-12 grow px-6 sm:grow-0"
              >
                {content.secondary}
                <ArrowUpRight aria-hidden="true" className="h-4 w-4 rtl:-scale-x-100" />
              </Link>
            </div>

            <dl className="v2-hero-stats mt-6 grid max-w-[39rem] grid-cols-3 gap-2 border-t border-n-1/10 pt-4 sm:mt-8 sm:gap-3 sm:pt-5">
              <div>
                <dt className="text-xl font-semibold tracking-tight text-n-1 sm:text-2xl">
                  {tools.length}
                </dt>
                <dd className="mt-1 text-xs leading-5 text-n-3 sm:text-sm">
                  {content.tools}
                </dd>
              </div>
              <div className="border-s border-n-1/10 ps-2 sm:ps-4">
                <dt className="text-base font-semibold text-n-1 sm:text-lg">
                  ئۇيغۇرچە
                </dt>
                <dd className="mt-1 text-xs leading-5 text-n-3 sm:text-sm">
                  {content.languages}
                </dd>
              </div>
              <div className="border-s border-n-1/10 ps-2 sm:ps-4">
                <dt className="text-base font-semibold text-n-1 sm:text-lg">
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
              <CardFrame />
              <div className="flex items-center justify-between border-b border-n-1/10 px-5 py-4">
                <div className="flex items-center gap-3">
                  <span className="v2-logo-mark h-9 w-9">
                    <Sparkles aria-hidden="true" className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="text-base font-semibold leading-6 text-n-1 rtl:text-lg">
                      {content.panelLabel}
                    </p>
                    <p className="mt-0.5 text-xs uppercase tracking-[0.12em] text-n-3 rtl:text-sm rtl:tracking-normal">
                      {content.quickStart}
                    </p>
                  </div>
                </div>
              </div>

              <div className="p-4 sm:p-6">
                <p id="hero-persona-label" className="v2-kicker">{content.whoAreYou}</p>
                <div
                  role="group"
                  aria-labelledby="hero-persona-label"
                  className="mt-3 grid grid-cols-3 gap-2"
                >
                  {personaChoices.map((choice) => (
                    <button
                      key={choice.id}
                      type="button"
                      aria-pressed={choice.id === (persona?.id ?? QUICK_PERSONA_ID)}
                      onClick={() => choosePersona(choice.id)}
                      className="v2-persona-chip"
                    >
                      {choice.label}
                    </button>
                  ))}
                </div>
                <p className="mt-4 text-sm leading-6 text-n-3 rtl:text-base" aria-live="polite">
                  {persona ? persona.hint[language] : content.panelTitle}
                </p>
                <div className="mt-3 grid grid-cols-3 gap-2">
                  {personaTiles.map((item) => {
                    const Icon = item.icon;
                    return (
                      <Link key={item.key} href={item.href} onClick={() => {
                        const tool = projectRegistry.find(project => project.canonicalUrl === item.href);
                        if (tool) recordToolOpen(tool.id);
                      }} target={item.external ? "_blank" : undefined} rel={item.external ? "noopener noreferrer" : undefined} className="v2-capability-tile relative focus-visible:outline focus-visible:outline-2 focus-visible:outline-color-1">
                        <Icon aria-hidden="true" className="h-5 w-5" />
                        <span className="max-w-full truncate" title={item.label}>{item.label}</span>
                        <CardFrame />
                      </Link>
                    );
                  })}
                </div>
                {persona ? (
                  <Link
                    href={persona.more.href}
                    className="mt-3 inline-flex min-h-10 items-center gap-1.5 text-xs font-semibold text-color-1 hover:underline"
                  >
                    {persona.more.label[language]}
                    <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5 rtl:-scale-x-100" />
                  </Link>
                ) : null}

                <button
                  type="button"
                  onClick={openGlobalSearch}
                  className="v2-prompt-box mt-5 flex w-full items-center gap-3 text-start transition-colors hover:border-color-1 focus-visible:outline focus-visible:outline-2 focus-visible:outline-color-1"
                >
                  <Search aria-hidden="true" className="h-5 w-5 shrink-0 text-color-1" />
                  <span className="min-w-0 flex-1">
                    <span className="block text-sm font-semibold text-n-1 rtl:text-base">{content.search}</span>
                    <span className="mt-1 block text-xs leading-5 text-n-3 rtl:text-sm">{content.searchHint}</span>
                  </span>
                  <ArrowUpRight aria-hidden="true" className="h-4 w-4 shrink-0 text-n-3 rtl:-scale-x-100" />
                </button>
                <p className="mt-3 text-xs leading-5 text-n-3 rtl:text-sm">{content.shortcutHint}</p>
              </div>
            </div>

            <div className="v2-floating-chip -start-3 -bottom-5 sm:-start-8">
              <Languages
                aria-hidden="true"
                className="h-4 w-4 text-cyan-500 dark:text-cyan-300"
              />
              <span>RTL · Uyghur</span>
            </div>
            <div className="v2-floating-chip -end-2 -bottom-5 sm:-end-8">
              <Mic2
                aria-hidden="true"
                className="h-4 w-4 text-violet-500 dark:text-violet-300"
              />
              <span>ASR · TTS</span>
            </div>
            <div className="v2-floating-chip left-1/2 -top-4 sm:-top-7">
              <Network
                aria-hidden="true"
                className="h-4 w-4 text-emerald-500 dark:text-emerald-300"
              />
              <span>NLP · AI</span>
            </div>
          </div>
        </div>

        <Link
          href="#products"
          className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 items-center gap-3 text-xs font-medium text-n-3 transition-colors hover:text-n-1 lg:flex"
        >
          <span>{content.explore}</span>
          <ArrowDown aria-hidden="true" className="h-4 w-4 animate-bounce" />
        </Link>
      </div>
    </section>
  );
}
