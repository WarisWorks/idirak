"use client";

import { useMemo, useState } from "react";
import {
  ArrowUpRight,
  Command,
  Grid2x2,
  Search,
  SlidersHorizontal,
  Sparkles,
  X,
} from "lucide-react";
import { projectRegistry } from "@/lib/project-registry";
import { useLanguage } from "@/lib/i18n/context";
import BorderGlow from "@/components/ui/BorderGlow";

const DIRECTORY_GLOW_COLORS = ["#7c5cff", "#22d3ee", "#34d399"];

const copy = {
  uy: {
    eyebrow: "مەھسۇلات مۇندەرىجىسى",
    title: "بارلىق ئىدراك قوراللىرى بىر جايدا",
    description:
      "AI، تىل، مائارىپ، لايىھە، ئويۇن ۋە كۈندىلىك ئىشلار ئۈچۈن ياسالغان بارلىق مۇلازىمەتلەرنى ئىزدەڭ ۋە سۈزۈڭ.",
    search: "قورال، ئىقتىدار ياكى تۈر ئىزدەڭ...",
    all: "ھەممىسى",
    results: "نەتىجە",
    open: "ئېچىش",
    new: "يېڭى",
    empty: "ماس كېلىدىغان قورال تېپىلمىدى.",
    clear: "سۈزگۈچنى تازىلاش",
    shortcut: "تېز ئىزدەش",
  },
  en: {
    eyebrow: "Product directory",
    title: "Every Idirak tool, in one place",
    description:
      "Search and filter the complete ecosystem of AI, language, education, design, games, and everyday productivity services.",
    search: "Search tools, capabilities, or categories...",
    all: "All",
    results: "results",
    open: "Open",
    new: "New",
    empty: "No matching tools found.",
    clear: "Clear filters",
    shortcut: "Quick search",
  },
};

export default function Projects() {
  const [query, setQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState("ALL");
  const { language, dir } = useLanguage();
  const content = copy[language];

  const categories = useMemo(() => {
    const map = new Map<string, { key: string; label: string }>();
    projectRegistry.forEach((tool) =>
      map.set(tool.category.key, {
        key: tool.category.key,
        label: tool.category.label[language],
      }),
    );
    return Array.from(map.values());
  }, [language]);

  const filteredTools = useMemo(() => {
    const normalized = query.trim().toLocaleLowerCase();
    return projectRegistry.filter((tool) => {
      const categoryMatch =
        activeCategory === "ALL" || tool.category.key === activeCategory;
      if (!categoryMatch) return false;
      if (!normalized) return true;
      return [
        tool.name.uy,
        tool.name.en,
        tool.description.uy,
        tool.description.en,
        tool.category.label.uy,
        tool.category.label.en,
      ]
        .join(" ")
        .toLocaleLowerCase()
        .includes(normalized);
    });
  }, [activeCategory, query]);

  const clear = () => {
    setQuery("");
    setActiveCategory("ALL");
  };

  return (
    <section
      id="products"
      className="relative overflow-hidden border-y border-n-1/10 bg-n-8 py-20 lg:py-28"
      dir={dir}
      aria-labelledby="tool-directory-title"
    >
      <div className="container">
        <header className="grid gap-8 lg:grid-cols-[1fr_0.72fr] lg:items-end">
          <div>
            <span className="v2-eyebrow">
              <Grid2x2 aria-hidden="true" className="h-4 w-4" />
              {content.eyebrow}
            </span>
            <h2 id="tool-directory-title" className="v2-section-title mt-6">
              {content.title}
            </h2>
            <p className="v2-section-copy mt-5">{content.description}</p>
          </div>

          <div className="v2-directory-search-wrap">
            <Search aria-hidden="true" className="h-5 w-5 shrink-0 text-n-3" />
            <label htmlFor="tool-directory-search" className="sr-only">
              {content.search}
            </label>
            <input
              id="tool-directory-search"
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder={content.search}
              className="min-w-0 flex-1 bg-transparent text-sm text-n-1 outline-none placeholder:text-n-4"
            />
            {query ? (
              <button
                type="button"
                onClick={() => setQuery("")}
                className="v2-icon-button h-8 min-h-8 w-8"
                aria-label="Clear search"
              >
                <X aria-hidden="true" className="h-4 w-4" />
              </button>
            ) : (
              <span className="hidden items-center gap-1 rounded-md border border-n-1/10 bg-n-8 px-2 py-1 font-code text-[0.625rem] text-n-4 sm:flex">
                <Command className="h-3 w-3" />K
              </span>
            )}
          </div>
        </header>

        <div
          className="mt-10 flex items-center gap-2 overflow-x-auto pb-3 no-scrollbar"
          role="group"
          aria-label="Tool categories"
        >
          <span className="me-1 flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-n-1/10 text-n-3">
            <SlidersHorizontal aria-hidden="true" className="h-4 w-4" />
          </span>
          <button
            type="button"
            onClick={() => setActiveCategory("ALL")}
            className={`v2-filter-chip ${activeCategory === "ALL" ? "v2-filter-chip-active" : ""}`}
          >
            {content.all}
          </button>
          {categories.map((category) => (
            <button
              key={category.key}
              type="button"
              onClick={() => setActiveCategory(category.key)}
              className={`v2-filter-chip ${activeCategory === category.key ? "v2-filter-chip-active" : ""}`}
            >
              {category.label}
            </button>
          ))}
        </div>

        <div className="mt-5 flex items-center justify-between gap-4">
          <p className="text-xs text-n-4">
            <strong className="font-semibold text-n-2">
              {filteredTools.length}
            </strong>{" "}
            {content.results}
          </p>
          {(query || activeCategory !== "ALL") && (
            <button
              type="button"
              onClick={clear}
              className="text-xs font-medium text-color-1 hover:underline"
            >
              {content.clear}
            </button>
          )}
        </div>

        <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filteredTools.map((tool) => {
            const Icon = tool.icon;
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
                        {tool.category.label[language]}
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

        {filteredTools.length === 0 && (
          <div className="mt-6 rounded-3xl border border-dashed border-n-1/15 bg-n-7/40 px-6 py-16 text-center">
            <Search aria-hidden="true" className="mx-auto h-8 w-8 text-n-4" />
            <p className="mt-4 text-n-3">{content.empty}</p>
            <button
              type="button"
              onClick={clear}
              className="v2-secondary-button mt-5"
            >
              {content.clear}
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
