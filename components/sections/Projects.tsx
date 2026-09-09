"use client";

import { useCallback, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  ArrowUpRight,
  Command,
  Grid2x2,
  Search,
  SlidersHorizontal,
  X,
} from "lucide-react";
import { projectRegistry } from "@/lib/project-registry";
import { categoryRegistry, getCategory } from "@/lib/categories";
import { useLanguage } from "@/lib/i18n/context";
import ProjectGrid from "@/components/sections/ProjectGrid";

const ALL_CATEGORIES = "ALL";
const CATEGORY_PARAM = "c";
const QUERY_PARAM = "q";
const PAGE_SIZE = 12;

/**
 * Filter state lives in the URL so a filtered view can be linked and shared.
 * It seeds the initial state through `useSearchParams`, which resolves the same
 * on the server and on the client, and is written back with
 * `history.replaceState` rather than a router navigation: the filtering is
 * client-side, so navigating per keystroke would cost a server round-trip and
 * buy nothing.
 */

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
    categoryPage: "بۇ تۈرنىڭ تولۇق بېتىنى كۆرۈش",
    previous: "ئالدىنقى",
    next: "كېيىنكى",
    pages: "قورال بەتلىرى",
    page: "بەت",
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
    categoryPage: "View this category page",
    previous: "Previous",
    next: "Next",
    pages: "Tool pages",
    page: "Page",
  },
};

export default function Projects() {
  const searchParams = useSearchParams();
  const [page, setPage] = useState(1);
  const resultsRef = useRef<HTMLDivElement>(null);
  const [query, setQuery] = useState(
    () => searchParams.get(QUERY_PARAM) ?? "",
  );
  const [activeCategory, setActiveCategory] = useState(() => {
    const requested = searchParams.get(CATEGORY_PARAM);
    return requested && getCategory(requested) ? requested : ALL_CATEGORIES;
  });
  const { language, dir } = useLanguage();
  const content = copy[language];

  const syncLocation = useCallback((category: string, search: string) => {
    if (typeof window === "undefined") return;

    const params = new URLSearchParams(window.location.search);

    if (category === ALL_CATEGORIES) params.delete(CATEGORY_PARAM);
    else params.set(CATEGORY_PARAM, category);

    if (search.trim()) params.set(QUERY_PARAM, search);
    else params.delete(QUERY_PARAM);

    const search_ = params.toString();
    window.history.replaceState(
      window.history.state,
      "",
      `${window.location.pathname}${search_ ? `?${search_}` : ""}${window.location.hash}`,
    );
  }, []);

  const applyCategory = useCallback(
    (category: string) => {
      setActiveCategory(category);
      setPage(1);
      syncLocation(category, query);
    },
    [query, syncLocation],
  );

  const applyQuery = useCallback(
    (search: string) => {
      setQuery(search);
      setPage(1);
      syncLocation(activeCategory, search);
    },
    [activeCategory, syncLocation],
  );

  const categories = useMemo(
    () =>
      categoryRegistry.map((category) => ({
        key: category.key,
        label: category.label[language],
        path: category.path,
      })),
    [language],
  );

  const activeCategoryPath = useMemo(
    () =>
      activeCategory === ALL_CATEGORIES
        ? undefined
        : getCategory(activeCategory)?.path,
    [activeCategory],
  );

  const filteredTools = useMemo(() => {
    const normalized = query.trim().toLocaleLowerCase();
    return projectRegistry.filter((tool) => {
      const categoryMatch =
        activeCategory === ALL_CATEGORIES ||
        tool.category.key === activeCategory;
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

  const pageCount = Math.max(1, Math.ceil(filteredTools.length / PAGE_SIZE));
  const visibleTools = filteredTools.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  const changePage = (nextPage: number) => {
    setPage(nextPage);
    resultsRef.current?.scrollIntoView({ block: "start", behavior: "instant" });
    resultsRef.current?.focus({ preventScroll: true });
  };

  const clear = () => {
    setQuery("");
    setPage(1);
    setActiveCategory(ALL_CATEGORIES);
    syncLocation(ALL_CATEGORIES, "");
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
              onChange={(event) => applyQuery(event.target.value)}
              placeholder={content.search}
              className="min-w-0 flex-1 bg-transparent text-sm text-n-1 outline-none placeholder:text-n-4"
            />
            {query ? (
              <button
                type="button"
                onClick={() => applyQuery("")}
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
            onClick={() => applyCategory(ALL_CATEGORIES)}
            className={`v2-filter-chip ${activeCategory === ALL_CATEGORIES ? "v2-filter-chip-active" : ""}`}
          >
            {content.all}
          </button>
          {categories.map((category) => (
            <button
              key={category.key}
              type="button"
              onClick={() => applyCategory(category.key)}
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
          <div className="flex items-center gap-4">
            {activeCategoryPath && (
              <Link
                href={activeCategoryPath}
                className="flex items-center gap-1 text-xs font-medium text-color-1 hover:underline"
              >
                {content.categoryPage}
                <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5" />
              </Link>
            )}
            {(query || activeCategory !== ALL_CATEGORIES) && (
              <button
                type="button"
                onClick={clear}
                className="text-xs font-medium text-color-1 hover:underline"
              >
                {content.clear}
              </button>
            )}
          </div>
        </div>

        <div
          id="tool-directory-results"
          ref={resultsRef}
          tabIndex={-1}
          className="mt-6 scroll-mt-28 rounded-xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-color-1"
          aria-label={`${content.results}: ${filteredTools.length}, ${content.page} ${page} / ${pageCount}`}
        >
          <ProjectGrid projects={visibleTools} />
        </div>

        {pageCount > 1 && (
          <nav className="mt-8 flex items-center justify-center gap-4" aria-label={content.pages}>
            <button
              type="button"
              disabled={page === 1}
              aria-controls="tool-directory-results"
              onClick={() => changePage(page - 1)}
              className="v2-secondary-button disabled:cursor-not-allowed disabled:opacity-40"
            >
              {content.previous}
            </button>
            <span className="text-sm text-n-3" role="status" aria-live="polite" aria-atomic="true">
              {content.page} <bdi>{page} / {pageCount}</bdi>
            </span>
            <button
              type="button"
              disabled={page === pageCount}
              aria-controls="tool-directory-results"
              onClick={() => changePage(page + 1)}
              className="v2-secondary-button disabled:cursor-not-allowed disabled:opacity-40"
            >
              {content.next}
            </button>
          </nav>
        )}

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
