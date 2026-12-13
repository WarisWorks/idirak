"use client";

import { useToolStatus } from "@/components/ui/use-tool-status";
import { recordToolOpen } from "@/lib/workspace";

import Image from "next/image";
import IntentLink from "@/components/ui/IntentLink";
import CardFrame from "@/components/ui/CardFrame";
import { ArrowUpRight, Sparkles } from "@/components/ui/SpriteIcon";
import { getCategoryLabel } from "@/lib/categories";
import { getProjectShot } from "@/lib/project-health";
import type { ProjectRecord } from "@/lib/project-registry";
import { useLanguage } from "@/lib/i18n/context";
import { pagePathFor } from "@/lib/i18n/routes";
import BorderGlow from "@/components/ui/BorderGlow";

const DIRECTORY_GLOW_COLORS = ["#7c5cff", "#22d3ee", "#34d399"];

const copy = {
  uy: { open: "ئېچىش", new: "يېڭى", details: "تەپسىلاتى" },
  en: { open: "Open", new: "New", details: "Details" },
};

interface ProjectGridProps {
  projects: readonly ProjectRecord[];
  /**
   * Cards past this many are hidden below the desktop breakpoint (`!` so it
   * wins over the card's own `display: grid`).
   */
  mobileLimit?: number;
  withFrame?: boolean;
}

/**
 * The tool card grid, shared by the homepage directory and the category
 * landing pages so a card looks and behaves the same wherever it appears.
 */
export default function ProjectGrid({ projects, mobileLimit, withFrame }: ProjectGridProps) {
  const { language } = useLanguage();
  const content = copy[language];
  const { grid, unavailable } = useToolStatus();

  return (
    <div ref={grid} className="grid gap-4 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3 xl:grid-cols-4">
      {projects.map((tool, index) => {
        const Icon = tool.icon;
        const categoryLabel = getCategoryLabel(
          tool.category.key,
          tool.category.label,
        );
        const shot = getProjectShot(tool.slug);

        return (
          <BorderGlow
            key={tool.id}
            className={
              mobileLimit !== undefined && index >= mobileLimit
                ? "h-full max-lg:!hidden"
                : "h-full"
            }
            edgeSensitivity={28}
            glowColor="263 92 72"
            backgroundColor="rgb(var(--n-7))"
            borderRadius={20}
            glowRadius={22}
            glowIntensity={0.72}
            coneSpread={22}
            colors={DIRECTORY_GLOW_COLORS}
            fillOpacity={0.18}
          >
            {withFrame && <CardFrame />}
            <div className="relative h-full">
              <a
                href={tool.canonicalUrl}
                onClick={() => recordToolOpen(tool.id)}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative flex min-h-60 h-full flex-col p-[1.1rem]"
              >
                {shot && (
                  <div className="-mx-[1.1rem] -mt-[1.1rem] mb-4 overflow-hidden rounded-t-[1.15rem] border-b border-n-1/10 bg-n-8">
                    {/* Decorative: the tool's name and description follow below. */}
                    <Image
                      src={shot}
                      alt=""
                      width={640}
                      height={400}
                      sizes="(min-width: 1280px) 20vw, (min-width: 1024px) 30vw, (min-width: 640px) 45vw, 90vw"
                      className="aspect-[2/1] w-full object-cover object-top sm:aspect-[16/10] transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  </div>
                )}
                <div className="flex items-start justify-between gap-3">
                  <span className="v2-tool-icon">
                    <Icon aria-hidden="true" className="h-5 w-5" />
                  </span>
                  <div className="flex flex-wrap justify-end gap-1.5">
                    {unavailable.includes(tool.id) ? (
                      <span className="v2-category-badge" role="status">
                        {language === "uy" ? "ئۇلانماسلىقى مۇمكىن" : "May be unavailable"}
                      </span>
                    ) : tool.isNew && (
                      <span className="v2-new-badge">
                        <Sparkles aria-hidden="true" className="h-3 w-3" />
                        {content.new}
                      </span>
                    )}
                    <span className="v2-category-badge">
                      {categoryLabel[language]}
                    </span>
                  </div>
                </div>
                <h3 className="mt-3 text-lg font-semibold sm:mt-5 text-n-1 transition-colors group-hover:text-color-1">
                  {tool.name[language]}
                </h3>
                <p className="mt-2 line-clamp-3 text-sm leading-6 text-n-3">
                  {tool.description[language]}
                </p>
                <span className="mt-auto flex items-center gap-2 pt-4 pe-24 text-xs sm:pt-5 font-semibold text-color-1">
                  {content.open}
                  <ArrowUpRight
                    aria-hidden="true"
                    className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 rtl:group-hover:-translate-x-0.5"
                  />
                </span>
              </a>
              <IntentLink
                href={pagePathFor(tool.directoryPath, language)}
                className="absolute bottom-[0.2rem] end-[0.5rem] inline-flex min-h-11 min-w-11 items-center justify-center rounded px-2.5 text-xs font-semibold text-n-3 underline-offset-4 hover:text-color-1 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-color-1"
              >
                {content.details}
                <span className="sr-only">: {tool.name[language]}</span>
              </IntentLink>
            </div>
          </BorderGlow>
        );
      })}
    </div>
  );
}
