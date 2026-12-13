"use client";

import { useState, useSyncExternalStore } from "react";
import Image from "next/image";
import Link from "@/components/ui/SiteLink";
import {
  ArrowRight,
  Check,
  Clock3,
  HeartHandshake,
  MessageCircle,
  Send,
  Share2,
  Sprout,
} from "lucide-react";
import CardFrame from "@/components/ui/CardFrame";
import { ArrowUpRight } from "@/components/ui/SpriteIcon";
import { useLanguage } from "@/lib/i18n/context";
import { projectRegistry, type ProjectRecord } from "@/lib/project-registry";
import { getProjectShot } from "@/lib/project-health";
import { SITE_URL } from "@/lib/seo";
import { LEARN_HUB_PATHS } from "@/lib/i18n/routes";
import {
  KEEP_GOING_TOOL_IDS,
  LEARNING_STAGES,
  isUpcoming,
  learningPathShareText,
  learningPathShareUrl,
  type LearningStage,
} from "@/lib/learning-path";

const copy = {
  uy: {
    eyebrow: "ئائىلە بىلەن ئۆگىنىش",
    title: "ئويناشتىن سۆزلىشىشكىچە: ئۇيغۇرچە ئۆگىنىش يولى",
    description:
      "بالىلىرىڭىز ياكى ئۆزىڭىز ئۈچۈن تۆت باسقۇچلۇق ھەقسىز يول. قەيەردە ياشىشىڭىزدىن قەتئىينەزەر، ئانا تىلىمىزنى ئويۇندىن باشلاپ ھەر كۈنلۈك سۆزلىشىشكىچە يەتكۈزۈڭ.",
    step: "باسقۇچ",
    ages: (age: number) => `${age} ياشتىن يۇقىرى`,
    open: "ئېچىش",
    details: "تەپسىلات",
    parentsTitle: "ئاتا-ئانىلار ئۈچۈن",
    parentsText:
      "كۈنىگە 15 مىنۇت بىللە ئولتۇرۇڭ. بالا بىر باسقۇچنى ياخشى ئۆزلەشتۈرگەندە كېيىنكىسىگە ئۆتۈڭ — چوڭلارمۇ ھەر باسقۇچتىن باشلىيالايدۇ.",
    shareTitle: "باشقا ئائىلىلەرگىمۇ ئەۋەتىڭ",
    share: "ھەمبەھىرلەش",
    copied: "ئۇلانما كۆچۈرۈلدى",
    whatsapp: "WhatsApp",
    telegram: "Telegram",
    keepGoing: "يولنى داۋاملاشتۇرۇڭ",
    guide: "تولۇق قوللانما: ئۇيغۇرچە ئۆگىنىش",
  },
  en: {
    eyebrow: "Learn as a family",
    title: "From play to conversation: a Uyghur learning path",
    description:
      "Four free steps for your children or for yourself. Wherever you live, take our mother tongue from the first game to everyday conversation.",
    step: "Step",
    ages: (age: number) => `Ages ${age}+`,
    open: "Open",
    details: "Details",
    parentsTitle: "For parents",
    parentsText:
      "Sit together for 15 minutes a day. Move on once a step feels easy — adults can start at any step.",
    shareTitle: "Send it to another family",
    share: "Share",
    copied: "Link copied",
    whatsapp: "WhatsApp",
    telegram: "Telegram",
    keepGoing: "Keep going",
    guide: "Full guide: Learn Uyghur",
  },
};

const projectsById = new Map(projectRegistry.map((project) => [project.id, project]));

const stages = LEARNING_STAGES.flatMap((stage) => {
  const project = projectsById.get(stage.toolId);
  return project ? [{ stage, project }] : [];
});

const keepGoing = KEEP_GOING_TOOL_IDS.flatMap((id) => {
  const project = projectsById.get(id);
  return project ? [project] : [];
});

// The day only matters to the "opens soon" badge, so the server renders
// without one and the client adds it after hydration when it applies.
const subscribeNever = () => () => {};
const readToday = () => new Date().toISOString().slice(0, 10);
const readNoDay = () => null;

function StageCard({
  stage,
  project,
  index,
  upcoming,
  isLast,
}: {
  stage: LearningStage;
  project: ProjectRecord;
  index: number;
  upcoming: boolean;
  isLast: boolean;
}) {
  const { language } = useLanguage();
  const content = copy[language];
  const shot = getProjectShot(project.slug);
  const Icon = project.icon;
  const number = String(index + 1).padStart(2, "0");

  return (
    <li className="v2-path-step relative flex min-w-0">
      <article className="v2-product-card group relative w-full">
        <CardFrame />
        <div className="v2-product-preview aspect-[16/10]">
          {shot ? (
            <Image
              src={shot}
              alt=""
              fill
              sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
              className="object-cover opacity-80 transition duration-700 group-hover:scale-105 group-hover:opacity-95"
            />
          ) : null}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-n-7 via-n-7/10 to-transparent"
          />
          <div className="absolute inset-x-4 top-4 flex items-center justify-between gap-2">
            <span className="v2-path-number" aria-hidden="true">
              {number}
            </span>
            <span className="v2-path-age">{content.ages(stage.minAge)}</span>
          </div>
          {upcoming && stage.opensLabel ? (
            <span className="v2-path-soon absolute bottom-4 start-4">
              <Clock3 aria-hidden="true" className="h-3.5 w-3.5" />
              {stage.opensLabel[language]}
            </span>
          ) : null}
        </div>

        <div className="flex flex-1 flex-col p-5">
          <p className="v2-path-stage">
            <span className="sr-only">
              {content.step} {index + 1}:{" "}
            </span>
            {stage.stage[language]}
          </p>
          <h3 className="mt-2 flex items-center gap-2 text-lg font-semibold text-n-1">
            <Icon aria-hidden="true" className="h-5 w-5 shrink-0 text-color-1" />
            {project.name[language]}
          </h3>
          <p className="mt-3 flex-1 text-sm leading-7 text-n-3">{stage.text[language]}</p>
          <div className="mt-5 flex flex-wrap items-center gap-2">
            <a
              href={project.canonicalUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="v2-primary-button px-4 py-2"
            >
              {content.open}
              <span className="sr-only">{project.name[language]}</span>
              <ArrowUpRight aria-hidden="true" className="h-4 w-4 rtl:-scale-x-100" />
            </a>
            <Link
              href={project.directoryPath}
              prefetch={false}
              className="v2-secondary-button px-4 py-2"
            >
              {content.details}
              <span className="sr-only">{project.name[language]}</span>
            </Link>
          </div>
        </div>
      </article>
      {!isLast ? (
        <span aria-hidden="true" className="v2-path-connector">
          <ArrowRight className="h-4 w-4 rtl:-scale-x-100" />
        </span>
      ) : null}
    </li>
  );
}

export default function LearningPath() {
  const { language, dir } = useLanguage();
  const content = copy[language];
  const today = useSyncExternalStore(subscribeNever, readToday, readNoDay);
  const [copied, setCopied] = useState(false);

  const shareUrl = learningPathShareUrl(language, SITE_URL);
  const shareText = learningPathShareText(language);
  const whatsappUrl = `https://wa.me/?text=${encodeURIComponent(`${shareText}\n${shareUrl}`)}`;
  const telegramUrl = `https://t.me/share/url?url=${encodeURIComponent(shareUrl)}&text=${encodeURIComponent(shareText)}`;

  const share = async () => {
    if (typeof navigator.share === "function") {
      try {
        await navigator.share({ title: content.title, text: shareText, url: shareUrl });
        return;
      } catch (error) {
        // Closing the share sheet is not a failure worth a fallback.
        if (error instanceof DOMException && error.name === "AbortError") return;
      }
    }
    try {
      await navigator.clipboard.writeText(`${shareText}\n${shareUrl}`);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      window.open(whatsappUrl, "_blank", "noopener,noreferrer");
    }
  };

  return (
    <section
      id="learn"
      className="relative overflow-hidden border-y border-n-1/10 bg-n-8 py-20 lg:py-28"
      dir={dir}
      aria-labelledby="learning-path-title"
    >
      <div aria-hidden="true" className="v2-path-atlas" />
      <div className="container relative z-10">
        <header className="mx-auto max-w-3xl text-center">
          <span className="v2-eyebrow">
            <Sprout aria-hidden="true" className="h-4 w-4" />
            {content.eyebrow}
          </span>
          <h2 id="learning-path-title" className="v2-section-title mx-auto mt-6">
            {content.title}
          </h2>
          <p className="v2-section-copy mx-auto mt-5">{content.description}</p>
          <Link
            href={LEARN_HUB_PATHS[language]}
            className="mt-5 inline-flex min-h-10 items-center gap-2 text-sm font-semibold text-color-1 hover:underline"
          >
            {content.guide}
            <ArrowRight aria-hidden="true" className="h-4 w-4 rtl:-scale-x-100" />
          </Link>
        </header>

        <ol className="mt-12 grid gap-6 sm:grid-cols-2 lg:mt-16 lg:grid-cols-4 lg:gap-8">
          {stages.map(({ stage, project }, index) => (
            <StageCard
              key={stage.toolId}
              stage={stage}
              project={project}
              index={index}
              upcoming={isUpcoming(stage, today)}
              isLast={index === stages.length - 1}
            />
          ))}
        </ol>

        <div className="v2-path-family mt-10 grid gap-6 lg:grid-cols-[1.2fr_1fr] lg:items-center">
          <div className="flex gap-4">
            <span className="v2-path-family-icon" aria-hidden="true">
              <HeartHandshake className="h-5 w-5" />
            </span>
            <div>
              <h3 className="text-base font-semibold text-n-1">{content.parentsTitle}</h3>
              <p className="mt-1 text-sm leading-7 text-n-3">{content.parentsText}</p>
            </div>
          </div>
          <div>
            <p className="text-sm font-semibold text-n-2">{content.shareTitle}</p>
            <div className="mt-3 flex flex-wrap gap-2">
              <button type="button" onClick={share} className="v2-primary-button px-4 py-2">
                {copied ? (
                  <Check aria-hidden="true" className="h-4 w-4" />
                ) : (
                  <Share2 aria-hidden="true" className="h-4 w-4" />
                )}
                {copied ? content.copied : content.share}
              </button>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="v2-secondary-button px-4 py-2"
              >
                <MessageCircle aria-hidden="true" className="h-4 w-4" />
                {content.whatsapp}
              </a>
              <a
                href={telegramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="v2-secondary-button px-4 py-2"
              >
                <Send aria-hidden="true" className="h-4 w-4 rtl:-scale-x-100" />
                {content.telegram}
              </a>
            </div>
            <p className="sr-only" role="status" aria-live="polite">
              {copied ? content.copied : ""}
            </p>
          </div>
        </div>

        {keepGoing.length ? (
          <nav className="mt-8" aria-labelledby="learning-path-more">
            <h3 id="learning-path-more" className="v2-path-more text-center">
              {content.keepGoing}
            </h3>
            <ul className="mt-4 flex flex-wrap justify-center gap-2">
              {keepGoing.map((project) => {
                const Icon = project.icon;
                return (
                  <li key={project.id}>
                    <a
                      href={project.canonicalUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="v2-path-chip"
                    >
                      <Icon aria-hidden="true" className="h-4 w-4" />
                      {project.name[language]}
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>
        ) : null}
      </div>
    </section>
  );
}
