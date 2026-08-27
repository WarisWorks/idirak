"use client";

import { ArrowUpRight, Sparkles } from "lucide-react";
import { getCategoryLabel } from "@/lib/categories";
import type { ProjectRecord } from "@/lib/project-registry";
import { useLanguage } from "@/lib/i18n/context";
import BorderGlow from "@/components/ui/BorderGlow";

const DIRECTORY_GLOW_COLORS = ["#7c5cff", "#22d3ee", "#34d399"];

const copy = {
  uy: { open: "ئېچىش", new: "يېڭى" },
  en: { open: "Open", new: "New" },
};

interface ProjectGridProps {
  projects: readonly ProjectRecord[];
}

/**
 * The tool card grid, shared by the homepage directory and the category
 * landing pages so a card looks and behaves the same wherever it appears.
 */
export default function ProjectGrid({ projects }: ProjectGridProps) {
  const { language } = useLanguage();
  const content = copy[language];

  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {projects.map((tool) => {
        const Icon = tool.icon;
        const categoryLabel = getCategoryLabel(
          tool.category.key,
          tool.category.label,
        );

        return (
          <BorderGlow
            key={tool.id}
            className="h-full"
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
            <a
              href={tool.canonicalUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative flex min-h-60 h-full flex-col p-[1.1rem]"
            >
              <div className="flex items-start justify-between gap-3">
                <span className="v2-tool-icon">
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
                    {categoryLabel[language]}
                  </span>
                </div>
              </div>
              <h3 className="mt-5 text-lg font-semibold text-n-1 transition-colors group-hover:text-color-1">
                {tool.name[language]}
              </h3>
              <p className="mt-2 line-clamp-3 text-sm leading-6 text-n-3">
                {tool.description[language]}
              </p>
              <span className="mt-auto flex items-center gap-2 pt-5 text-xs font-semibold text-color-1">
                {content.open}
                <ArrowUpRight
                  aria-hidden="true"
                  className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 rtl:group-hover:-translate-x-0.5"
                />
              </span>
            </a>
          </BorderGlow>
        );
      })}
    </div>
  );
}
