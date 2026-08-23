"use client";

import Link from "next/link";
import { ExternalLink, ArrowLeft, Sparkles } from "lucide-react";
import { useLanguage } from "@/lib/i18n/context";
import Section from "@/components/ui/Section";
import ScrollReveal from "@/components/ui/ScrollReveal";

type SerializableTool = {
  id: number;
  name: { uy: string; en: string };
  description: { uy: string; en: string };
  url: string;
  category: { key: string; label: { uy: string; en: string } };
  isNew?: boolean;
};

const categoryGradients: Record<string, string> = {
  faith: "from-yellow-400 to-amber-500",
  graphics: "from-pink-400 to-rose-500",
  recipe: "from-orange-400 to-amber-500",
  utility: "from-blue-400 to-cyan-500",
  education: "from-green-400 to-emerald-500",
  games: "from-purple-400 to-violet-500",
  tools: "from-color-1 to-color-5",
  ai: "from-color-1 to-color-3",
  service: "from-color-4 to-color-6",
  culture: "from-rose-400 to-pink-500",
  research: "from-blue-400 to-indigo-500",
  technology: "from-cyan-400 to-blue-500",
  finance: "from-green-400 to-teal-500",
  crypto: "from-yellow-400 to-orange-500",
  software: "from-indigo-400 to-purple-500",
  language: "from-teal-400 to-cyan-500",
  intelligence: "from-color-1 to-color-2",
  health: "from-red-400 to-rose-500",
  productivity: "from-violet-400 to-indigo-500",
  design: "from-color-5 to-color-6",
  hero: "from-amber-400 to-yellow-500",
};

export default function ToolView({
  tool,
  related,
}: {
  tool: SerializableTool;
  related: SerializableTool[];
}) {
  const { language, dir } = useLanguage();
  const gradient = categoryGradients[tool.category.key] ?? "from-color-1 to-color-5";
  const initial = (tool.name.en[0] ?? "T").toUpperCase();
  const localizedProjectsHref = `${language === "uy" ? "/ug" : "/en"}#projects`;

  const copy = {
    back: language === "uy" ? "ھەممە قوراللار" : "All Tools",
    category: language === "uy" ? "تۈركۈم" : "Category",
    visit: language === "uy" ? "قورالنى ئاچ" : "Open Tool",
    related: language === "uy" ? "مۇناسىۋەتلىك قوراللار" : "Related Tools",
    urlLabel: language === "uy" ? "ئادرېس" : "URL",
    newBadge: language === "uy" ? "يېڭى" : "New",
  };

  return (
    <Section customPaddings="py-12 lg:py-20">
      <div className="container" dir={dir}>
        {/* Breadcrumb */}
        <ScrollReveal>
          <nav className="mb-10 flex items-center gap-2 text-sm text-n-4">
            <Link
              href={language === "uy" ? "/ug" : "/en"}
              className="hover:text-n-1 transition-colors"
            >
              Idirak
            </Link>
            <span className="opacity-40">/</span>
            <Link
              href={`${language === "uy" ? "/ug" : "/en"}#products`}
              className="hover:text-n-1 transition-colors"
            >
              {copy.back}
            </Link>
            <span className="opacity-40">/</span>
            <span className="text-n-2 truncate max-w-[200px]">
              {tool.name[language]}
            </span>
          </nav>
        </ScrollReveal>

        {/* Hero card */}
        <ScrollReveal delay={60}>
          <div className="rounded-3xl border border-n-1/10 bg-n-7/40 p-8 lg:p-12">
            <div className="flex flex-col lg:flex-row gap-10 lg:items-start">
              {/* Left */}
              <div className="flex-1 min-w-0">
                <div className="flex items-start gap-5">
                  <div
                    className={`flex h-20 w-20 shrink-0 items-center justify-center rounded-3xl bg-gradient-to-br ${gradient} text-n-8 text-3xl font-black select-none`}
                  >
                    {initial}
                  </div>

                  <div className="min-w-0">
                    <div className="flex flex-wrap gap-2 mb-3">
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-n-1/10 bg-n-6 px-3 py-1 text-xs text-n-3">
                        {tool.category.label[language]}
                      </span>
                      {tool.isNew && (
                        <span className="inline-flex items-center gap-1 rounded-full border border-color-1/30 bg-color-1/10 px-3 py-1 text-xs font-semibold text-color-1">
                          <Sparkles className="h-3 w-3" />
                          {copy.newBadge}
                        </span>
                      )}
                    </div>
                    <h1 className="text-3xl lg:text-4xl font-bold text-n-1 leading-tight">
                      {tool.name[language]}
                    </h1>
                  </div>
                </div>

                <p className="mt-7 text-lg text-n-3 leading-relaxed max-w-2xl">
                  {tool.description[language]}
                </p>

                <div className="mt-8 flex flex-wrap gap-4">
                  <a
                    href={tool.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl bg-color-1 px-7 py-3.5 text-sm font-semibold text-n-8 transition-opacity hover:opacity-90"
                  >
                    {copy.visit}
                    <ExternalLink className="h-4 w-4" />
                  </a>
                  <Link
                    href={localizedProjectsHref}
                    className="inline-flex items-center gap-2 rounded-xl border border-n-1/10 px-7 py-3.5 text-sm font-semibold text-n-1 transition-colors hover:border-n-1/30"
                  >
                    <ArrowLeft className="h-4 w-4" />
                    {copy.back}
                  </Link>
                </div>
              </div>

              {/* Right: info card */}
              <div className="lg:w-64 shrink-0 space-y-4">
                <div className="rounded-2xl border border-n-1/10 bg-n-8/60 p-5">
                  <p className="mb-1.5 text-[0.7rem] font-semibold uppercase tracking-widest text-n-4">
                    {copy.urlLabel}
                  </p>
                  <a
                    href={tool.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="break-all text-sm text-color-1 hover:underline"
                  >
                    {tool.url}
                  </a>
                </div>

                <div className="rounded-2xl border border-n-1/10 bg-n-8/60 p-5">
                  <p className="mb-1.5 text-[0.7rem] font-semibold uppercase tracking-widest text-n-4">
                    {copy.category}
                  </p>
                  <span
                    className={`inline-block rounded-lg bg-gradient-to-r ${gradient} px-3 py-1 text-sm font-semibold text-n-8`}
                  >
                    {tool.category.label[language]}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </ScrollReveal>

        {/* Related tools */}
        {related.length > 0 && (
          <ScrollReveal delay={120}>
            <div className="mt-14">
              <h2 className="mb-6 text-xl font-bold text-n-1">
                {copy.related}
              </h2>
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {related.map((rel) => {
                  const relGradient =
                    categoryGradients[rel.category.key] ?? "from-color-1 to-color-5";
                  const relInitial = (rel.name.en[0] ?? "T").toUpperCase();
                  return (
                    <Link
                      key={rel.id}
                      href={`/tools/${rel.id}`}
                      className="group block rounded-2xl border border-n-1/10 bg-n-7/40 p-5 transition-colors hover:border-color-1"
                    >
                      <div className="mb-3 flex items-center gap-3">
                        <div
                          className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br ${relGradient} text-n-8 text-sm font-bold`}
                        >
                          {relInitial}
                        </div>
                        <span className="text-xs text-n-4">
                          {rel.category.label[language]}
                        </span>
                      </div>
                      <p className="font-semibold text-n-1 transition-colors group-hover:text-color-1">
                        {rel.name[language]}
                      </p>
                      <p className="mt-1 line-clamp-2 text-sm text-n-4">
                        {rel.description[language]}
                      </p>
                    </Link>
                  );
                })}
              </div>
            </div>
          </ScrollReveal>
        )}
      </div>
    </Section>
  );
}
