"use client";

import {
  BrainCircuit,
  CircleDashed,
  FileSearch,
  FlaskConical,
  Gauge,
  Languages,
  Layers3,
  Mic2,
  Palette,
  Shapes,
  type LucideIcon,
} from "lucide-react";
import { Sparkles } from "@/components/ui/SpriteIcon";
import { useLanguage } from "@/lib/i18n/context";

type Localized = { uy: string; en: string };
type ModelConcept = {
  code: string;
  name: string;
  type: Localized;
  summary: Localized;
  speed: Localized;
  context: Localized;
  modalities: Localized;
  language: Localized;
  capabilities: Localized[];
  icon: LucideIcon;
  accent: string;
  dot: string;
};

const copy = {
  uy: {
    eyebrow: "ئىدراك مودېل تەجرىبىخانىسى",
    title: "ئۇيغۇرچە AI نىڭ كەلگۈسى مودېل ئائىلىسى",
    description:
      "Kiroran، Lopnur، Tarim ۋە Taklimakan — ئوخشىمىغان ئىشلىتىش شەكىللىرى ئۈچۈن تەسەۋۋۇر قىلىنغان ئۇيغۇرچە ئالدىنقى ئورۇندىكى مودېل يۆنىلىشلىرى.",
    concept: "ئۇقۇم / پىلان باسقۇچى",
    disclosureTitle: "تېخى ئېلان قىلىنمىغان ئۇقۇم مودېللىرى",
    disclosure:
      "تۆۋەندىكى ئىسىم ۋە ئىقتىدارلار كەلگۈسىدىكى يۆنىلىشنى چۈشەندۈرىدۇ. ئۇلار ھازىرچە ئېلان قىلىنغان مودېل، API، سىناق نەتىجىسى ياكى كاپالەتلىك تېخنىكىلىق ئۆلچەم ئەمەس.",
    fields: {
      speed: "سۈرئەت نىشانى",
      context: "مەزمۇن نىشانى",
      modalities: "ۋاستە",
      language: "تىل يۆنىلىشى",
      capabilities: "نىشان ئىقتىدارلىرى",
    },
    evidence: "ئاشكارا benchmark ياكى ئىشلەپچىقىرىش API سى تېخى يوق.",
    footer:
      "ھەقىقىي ئىقتىدار ۋە تېخنىكىلىق ئۆلچەملەر تەتقىقات، سىناق ۋە ئاشكارا باھالاش تاماملانغاندىن كېيىن بېكىتىلىدۇ.",
  },
  en: {
    eyebrow: "Idirak Model Lab",
    title: "A future model family for Uyghur AI",
    description:
      "Kiroran, Lopnur, Tarim, and Taklimakan are proposed model directions for different use cases, all sharing an Uyghur-first foundation.",
    concept: "Concept / Roadmap",
    disclosureTitle: "Unreleased model concepts",
    disclosure:
      "The names and target profiles below communicate a future direction. They are not released models, public APIs, benchmark results, or guaranteed technical specifications.",
    fields: {
      speed: "Speed target",
      context: "Context target",
      modalities: "Modalities",
      language: "Language direction",
      capabilities: "Target capabilities",
    },
    evidence: "No public benchmark or production API is available yet.",
    footer:
      "Actual capabilities and technical specifications will only be defined after research, evaluation, and transparent testing are complete.",
  },
};

const models: ModelConcept[] = [
  {
    code: "K-01",
    name: "Kiroran",
    type: { uy: "ئومۇمىي تەپەككۇر مودېلى", en: "General reasoning model" },
    summary: {
      uy: "كۈندىلىك ياردەم، پىلانلاش، كود ۋە قورال خىزمەتلىرىنى ماسلاشتۇرۇش ئۈچۈن تەسەۋۋۇر قىلىنغان باشلامچى مودېل ئۇقۇمى.",
      en: "A proposed flagship model for everyday assistance, structured reasoning, planning, coding, and tool-oriented work.",
    },
    speed: { uy: "نىشان: تەڭپۇڭ", en: "Target: balanced" },
    context: { uy: "پىلان: كېڭەيتىلگەن", en: "Planned: extended" },
    modalities: { uy: "تېكىست · رەسىم · كود", en: "Text · Image · Code" },
    language: {
      uy: "ئۇيغۇرچە ئالدىن · كۆپ تىللىق",
      en: "Uyghur-first · Multilingual",
    },
    capabilities: [
      {
        uy: "كۈندىلىك ۋە كەسپىي AI ياردەمچى",
        en: "Everyday and professional assistance",
      },
      {
        uy: "قەدەممۇ-قەدەم تەپەككۇر ۋە پىلانلاش",
        en: "Structured reasoning and planning",
      },
      {
        uy: "كود، قورال ۋە ۋەزىپە ماسلاشتۇرۇش",
        en: "Coding, tools, and task coordination",
      },
    ],
    icon: BrainCircuit,
    accent: "from-color-1/30 to-color-5/15 text-color-1",
    dot: "bg-color-1",
  },
  {
    code: "L-02",
    name: "Lopnur",
    type: { uy: "ئىخچام ۋە تېز مودېل", en: "Compact and fast model" },
    summary: {
      uy: "تېز سۆھبەت، ئاۋازلىق ياردەم ۋە كۈندىلىك قىسقا ۋەزىپىلەرگە يۈزلەنگەن ئۈنۈملۈك مودېل ئۇقۇمى.",
      en: "A compact model direction for responsive conversations, voice assistance, and efficient everyday tasks.",
    },
    speed: { uy: "نىشان: تۆۋەن كېچىكىش", en: "Target: low latency" },
    context: { uy: "پىلان: ئىخچام", en: "Planned: compact" },
    modalities: { uy: "تېكىست · ئاۋاز", en: "Text · Speech" },
    language: { uy: "ئۇيغۇرچە ئالدىن", en: "Uyghur-first" },
    capabilities: [
      {
        uy: "تېز سۆھبەت ۋە ئاۋازلىق ياردەم",
        en: "Responsive chat and voice assistance",
      },
      {
        uy: "تۆۋەن بايلىق سەرپىياتىغا يۈزلەنگەن",
        en: "Efficiency-oriented design",
      },
      { uy: "كۈندىلىك قىسقا ۋەزىپىلەر", en: "Short everyday task support" },
    ],
    icon: Mic2,
    accent: "from-cyan-400/30 to-color-5/15 text-cyan-500 dark:text-cyan-300",
    dot: "bg-cyan-400",
  },
  {
    code: "T-03",
    name: "Tarim",
    type: {
      uy: "بىلىم ۋە ئۇزۇن مەزمۇن مودېلى",
      en: "Knowledge and long-context model",
    },
    summary: {
      uy: "ئۇزۇن ھۆججەت، تەتقىقات، ئىزدەش ۋە مەنبەگە تايانغان جاۋابلارغا يۈزلەنگەن بىلىم مودېل ئۇقۇمى.",
      en: "A knowledge-work model concept for long documents, research, retrieval, and source-grounded responses.",
    },
    speed: { uy: "نىشان: تەپسىلىي", en: "Target: deliberate" },
    context: { uy: "پىلان: ئۇزۇن مەزمۇن", en: "Planned: long-form" },
    modalities: {
      uy: "تېكىست · ھۆججەت · ئىزدەش",
      en: "Text · Documents · Retrieval",
    },
    language: {
      uy: "ئۇيغۇرچە ئالدىن · كۆپ تىللىق",
      en: "Uyghur-first · Multilingual",
    },
    capabilities: [
      { uy: "ئۇزۇن ھۆججەتلەرنى تەھلىل قىلىش", en: "Long-document analysis" },
      {
        uy: "مەنبەگە تايانغان ئىزدەش ۋە جاۋاب",
        en: "Source-grounded search and answers",
      },
      {
        uy: "تەتقىقات ۋە بىلىم خىزمەتلىرى",
        en: "Research and knowledge workflows",
      },
    ],
    icon: FileSearch,
    accent: "from-color-4/30 to-emerald-500/15 text-color-4",
    dot: "bg-color-4",
  },
  {
    code: "TK-04",
    name: "Taklimakan",
    type: { uy: "ئىجادىي كۆپ ۋاستىلىك مودېل", en: "Creative multimodal model" },
    summary: {
      uy: "ئۇيغۇر مەدەنىي مەزمۇنى، مائارىپ، ھېكايە ۋە كۆپ ۋاستىلىك ئىجادىيەت ئۈچۈن تەسەۋۋۇر قىلىنغان مودېل ئۇقۇمى.",
      en: "A creative model direction for cultural content, education, storytelling, and multimodal workflows.",
    },
    speed: { uy: "نىشان: ئۆزئارا تەسىرلىك", en: "Target: interactive" },
    context: { uy: "پىلان: تۈر كۆلىمى", en: "Planned: project-scale" },
    modalities: { uy: "تېكىست · رەسىم · ئاۋاز", en: "Text · Image · Audio" },
    language: {
      uy: "ئۇيغۇرچە ۋە مەدەنىي مەزمۇن ئالدىن",
      en: "Uyghur and cultural context first",
    },
    capabilities: [
      {
        uy: "مەدەنىي مەزمۇن ۋە ھېكايە ئىجاد قىلىش",
        en: "Cultural content and storytelling",
      },
      {
        uy: "رەسىم، ئاۋاز ۋە تېكىست خىزمەت ئېقىمى",
        en: "Image, audio, and text workflows",
      },
      {
        uy: "مائارىپ ۋە ئىجادىي تۈرلەر",
        en: "Education and creative projects",
      },
    ],
    icon: Palette,
    accent: "from-color-2/30 to-color-3/15 text-color-2",
    dot: "bg-color-2",
  },
];

const fieldIcons = {
  speed: Gauge,
  context: Layers3,
  modalities: Shapes,
  language: Languages,
};

export default function AIModels() {
  const { language, dir } = useLanguage();
  const content = copy[language];

  return (
    <section
      id="models"
      aria-labelledby="models-heading"
      className="v2-models-section"
      dir={dir}
    >
      <div aria-hidden="true" className="v2-neural-grid opacity-40" />
      <div className="container relative">
        <div className="grid gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:items-end">
          <div>
            <div className="v2-eyebrow">
              <FlaskConical aria-hidden="true" className="h-4 w-4" />
              {content.eyebrow}
            </div>
            <h2 id="models-heading" className="v2-section-title mt-6">
              {content.title}
            </h2>
            <p className="v2-section-copy mt-5">{content.description}</p>
          </div>
          {/* A note inside the section, not a page-level landmark. */}
          <div
            role="note"
            className="rounded-3xl border border-color-2/25 bg-n-7/70 p-6 backdrop-blur-xl"
            aria-label={content.disclosureTitle}
          >
            <div className="flex items-start gap-3">
              <CircleDashed
                aria-hidden="true"
                className="mt-0.5 h-5 w-5 shrink-0 text-color-2"
              />
              <div>
                <h3 className="font-semibold text-n-1">
                  {content.disclosureTitle}
                </h3>
                <p className="mt-2 text-sm leading-6 text-n-3">
                  {content.disclosure}
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 grid gap-5 lg:mt-16 lg:grid-cols-2">
          {models.map((model) => {
            const Icon = model.icon;
            const metadata = [
              {
                key: "speed",
                label: content.fields.speed,
                value: model.speed[language],
                icon: fieldIcons.speed,
              },
              {
                key: "context",
                label: content.fields.context,
                value: model.context[language],
                icon: fieldIcons.context,
              },
              {
                key: "modalities",
                label: content.fields.modalities,
                value: model.modalities[language],
                icon: fieldIcons.modalities,
              },
              {
                key: "language",
                label: content.fields.language,
                value: model.language[language],
                icon: fieldIcons.language,
              },
            ];
            return (
              <article key={model.name} className="v2-model-card">
                <header className="flex items-start gap-4">
                  <div
                    className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br ${model.accent}`}
                  >
                    <Icon aria-hidden="true" className="h-7 w-7" />
                  </div>
                  <div className="min-w-0">
                    <div className="mb-2 flex flex-wrap items-center gap-2">
                      <span className="v2-concept-badge">
                        {content.concept}
                      </span>
                      <span className="font-code text-xs text-n-4">
                        {model.code}
                      </span>
                    </div>
                    <h3
                      className="text-2xl font-semibold text-n-1 sm:text-3xl"
                      dir="ltr"
                    >
                      {model.name}
                    </h3>
                    <p className="mt-1 text-sm text-n-3">
                      {model.type[language]}
                    </p>
                  </div>
                </header>
                <p className="mt-6 text-sm leading-7 text-n-3 sm:text-base">
                  {model.summary[language]}
                </p>
                <dl className="mt-6 grid gap-2 sm:grid-cols-2">
                  {metadata.map((item) => {
                    const MetaIcon = item.icon;
                    return (
                      <div key={item.key} className="v2-model-meta">
                        <dt className="flex items-center gap-2 text-xs text-n-4">
                          <MetaIcon aria-hidden="true" className="h-4 w-4" />
                          {item.label}
                        </dt>
                        <dd className="mt-2 text-sm font-semibold text-n-2">
                          {item.value}
                        </dd>
                      </div>
                    );
                  })}
                </dl>
                <div className="mt-6 rounded-2xl border border-n-1/10 bg-n-8/30 p-5">
                  <h4 className="flex items-center gap-2 text-sm font-semibold text-n-1">
                    <Sparkles
                      aria-hidden="true"
                      className="h-4 w-4 text-color-1"
                    />
                    {content.fields.capabilities}
                  </h4>
                  <ul className="mt-4 space-y-3">
                    {model.capabilities.map((capability) => (
                      <li
                        key={capability.en}
                        className="flex items-start gap-3 text-sm leading-6 text-n-3"
                      >
                        <span
                          aria-hidden="true"
                          className={`mt-2 h-1.5 w-1.5 shrink-0 rounded-full ${model.dot}`}
                        />
                        {capability[language]}
                      </li>
                    ))}
                  </ul>
                </div>
                <p className="mt-5 flex items-start gap-2 border-t border-n-1/10 pt-4 text-xs leading-5 text-n-4">
                  <CircleDashed
                    aria-hidden="true"
                    className="mt-0.5 h-3.5 w-3.5 shrink-0"
                  />
                  {content.evidence}
                </p>
              </article>
            );
          })}
        </div>

        <p className="mx-auto mt-8 max-w-3xl rounded-2xl border border-n-1/10 bg-n-7/40 px-5 py-4 text-center text-sm leading-6 text-n-3">
          {content.footer}
        </p>
      </div>
    </section>
  );
}
