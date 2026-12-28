"use client";

import {
  Suspense,
  useCallback,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import Link from "@/components/ui/SiteLink";
import { useSearchParams } from "next/navigation";
import {
  Command,
  Grid2x2,
  Search,
  SlidersHorizontal,
  X,
} from "lucide-react";
import { ArrowUpRight } from "@/components/ui/SpriteIcon";
import { projectRegistry } from "@/lib/project-registry";
import {
  buildPageItems,
  clampPage,
  getPageCount,
  DESKTOP_PAGE_QUERY,
  DESKTOP_PAGE_SIZE,
  MOBILE_PAGE_SIZE,
} from "@/lib/directory-pagination";
import {
  categoryRegistry,
  getCategory,
  TOOLS_INDEX_PATH,
} from "@/lib/categories";
import { useLanguage } from "@/lib/i18n/context";
import { featuredDirectoryOrder, HOME_TOOL_COUNT } from "@/lib/directory-order";
import { searchTools } from "@/lib/tool-search";
import ProjectGrid from "@/components/sections/ProjectGrid";

const ALL_CATEGORIES = "ALL";
const featuredProjects = featuredDirectoryOrder(projectRegistry);
const CATEGORY_PARAM = "c";
const QUERY_PARAM = "q";
const PAGE_PARAM = "p";

/**
 * The page size follows the viewport rather than the grid: a phone keeps the
 * small page that bounds its memory use, a desktop takes twice as many cards so
 * the catalogue spans a few pages instead of a long "Next" chain. Reading it
 * through `useSyncExternalStore` keeps the server and the first client render on
 * the same size (see readServerPageSize), so hydration matches, and re-renders
 * when the viewport crosses the breakpoint.
 */
function subscribeToDesktopQuery(onChange: () => void) {
  if (typeof window === "undefined" || !window.matchMedia) return () => {};
  const query = window.matchMedia(DESKTOP_PAGE_QUERY);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
}

function readPageSize() {
  if (typeof window === "undefined" || !window.matchMedia) return MOBILE_PAGE_SIZE;
  return window.matchMedia(DESKTOP_PAGE_QUERY).matches
    ? DESKTOP_PAGE_SIZE
    : MOBILE_PAGE_SIZE;
}

// The server renders a desktop page, and ProjectGrid hides the cards past a
// phone's page below the desktop breakpoint, so a phone lays out the same 12
// it will keep. Rendering the phone page instead made a desktop's directory
// grow three rows once it hydrated, after a link to a section below it
// (/ug#learn) had already been scrolled: the jump landed three rows short.
function readServerPageSize() {
  return DESKTOP_PAGE_SIZE;
}

/**
 * Filter state lives in the URL so a filtered view can be linked and shared.
 * It seeds the initial state from the query string and is written back with
 * `history.replaceState` rather than a router navigation: the filtering is
 * client-side, so navigating per keystroke would cost a server round-trip and
 * buy nothing.
 *
 * The homepage is prerendered, and a prerendered page has no query string, so
 * `useSearchParams` sits behind a Suspense boundary whose fallback is the
 * same directory, unfiltered. The static HTML therefore still carries every
 * tool link; the browser then renders the URL's filters over it.
 */

const copy = {
  uy: {
    eyebrow: "مەھسۇلات مۇندەرىجىسى",
    title: "ئالدى بىلەن مۇشۇ ئالتە قورالنى سىناڭ",
    description:
      "ئۇيغۇرچە ئۆگىنىش، ئوقۇش ۋە يېزىش ئۈچۈن. باشقا قوراللارنى ئىزدەڭ ياكى تۈر بويىچە تاللاڭ.",
    search: "قورال، ئىقتىدار ياكى تۈر ئىزدەڭ...",
    all: "ھەممىسى",
    results: "نەتىجە",
    open: "ئېچىش",
    new: "يېڭى",
    empty: "ماس كېلىدىغان قورال تېپىلمىدى.",
    clear: "سۈزگۈچنى تازىلاش",
    shortcut: "تېز ئىزدەش",
    categoryPage: "بۇ تۈرنىڭ تولۇق بېتىنى كۆرۈش",
    allTools: (count: number) => `بارلىق ${count} قورالنى كۆرۈش`,
    previous: "ئالدىنقى",
    next: "كېيىنكى",
    pages: "قورال بەتلىرى",
    page: "بەت",
  },
  en: {
    eyebrow: "Product directory",
    title: "Six tools to start with",
    description:
      "For learning, reading and writing Uyghur. Search or pick a category to find the rest.",
    search: "Search tools, capabilities, or categories...",
    all: "All",
    results: "results",
    open: "Open",
    new: "New",
    empty: "No matching tools found.",
    clear: "Clear filters",
    shortcut: "Quick search",
    categoryPage: "View this category page",
    allTools: (count: number) => `See all ${count} tools`,
    previous: "Previous",
    next: "Next",
    pages: "Tool pages",
    page: "Page",
  },
};

type ParamReader = Pick<URLSearchParams, "get">;
const NO_PARAMS: ParamReader = new URLSearchParams();

export default function Projects() {
  return (
    <Suspense fallback={<ProjectDirectory searchParams={NO_PARAMS} />}>
      <ProjectsFromUrl />
    </Suspense>
  );
}

function ProjectsFromUrl() {
  return <ProjectDirectory searchParams={useSearchParams()} />;
}

function ProjectDirectory({ searchParams }: { searchParams: ParamReader }) {
  const [page, setPage] = useState(() => {
    const requested = Number.parseInt(searchParams.get(PAGE_PARAM) ?? "", 10);
    return Number.isFinite(requested) ? Math.max(requested, 1) : 1;
  });
  const pageSize = useSyncExternalStore(
    subscribeToDesktopQuery,
    readPageSize,
    readServerPageSize,
  );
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

  const syncLocation = useCallback(
    (category: string, search: string, nextPage: number) => {
      if (typeof window === "undefined") return;

      const params = new URLSearchParams(window.location.search);

      if (category === ALL_CATEGORIES) params.delete(CATEGORY_PARAM);
      else params.set(CATEGORY_PARAM, category);

      if (search.trim()) params.set(QUERY_PARAM, search);
      else params.delete(QUERY_PARAM);

      if (nextPage > 1) params.set(PAGE_PARAM, String(nextPage));
      else params.delete(PAGE_PARAM);

      const search_ = params.toString();
      window.history.replaceState(
        window.history.state,
        "",
        `${window.location.pathname}${search_ ? `?${search_}` : ""}${window.location.hash}`,
      );
    },
    [],
  );

  const applyCategory = useCallback(
    (category: string) => {
      setActiveCategory(category);
      setPage(1);
      syncLocation(category, query, 1);
    },
    [query, syncLocation],
  );

  const applyQuery = useCallback(
    (search: string) => {
      setQuery(search);
      setPage(1);
      syncLocation(activeCategory, search, 1);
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

  // Unfiltered: featured tools first. A category keeps the catalogue order.
  // A search ranks name matches above description matches.
  const filteredTools = useMemo(() => {
    const scope =
      activeCategory === ALL_CATEGORIES
        ? featuredProjects
        : projectRegistry.filter((tool) => tool.category.key === activeCategory);
    if (!query.trim()) return scope;
    return searchTools(scope, query);
  }, [activeCategory, query]);

  // Until someone searches or picks a category, only the first six show.
  const browsing = query.trim() !== "" || activeCategory !== ALL_CATEGORIES;
  const pageCount = !browsing ? 1 : getPageCount(filteredTools.length, pageSize);
  // The page size follows the viewport, so a page seeded from the URL — or one
  // held across a rotation — can fall past the end of the list.
  const currentPage = clampPage(page, pageCount);
  const visibleTools = browsing
    ? filteredTools.slice((currentPage - 1) * pageSize, currentPage * pageSize)
    : filteredTools.slice(0, HOME_TOOL_COUNT);
  const pageItems = useMemo(
    () => buildPageItems(currentPage, pageCount),
    [currentPage, pageCount],
  );

  const changePage = (nextPage: number) => {
    const target = clampPage(nextPage, pageCount);
    setPage(target);
    syncLocation(activeCategory, query, target);
    resultsRef.current?.scrollIntoView({ block: "start", behavior: "instant" });
    resultsRef.current?.focus({ preventScroll: true });
  };

  const clear = () => {
    setQuery("");
    setPage(1);
    setActiveCategory(ALL_CATEGORIES);
    syncLocation(ALL_CATEGORIES, "", 1);
  };

  return (
    <section
      id="products"
      // OffscreenMotion can mark this section `data-offscreen` before the
      // Suspense boundary around it hydrates; that attribute is not React's.
      suppressHydrationWarning
      className="relative overflow-hidden border-y border-n-1/10 bg-n-8 py-12 lg:py-16"
      dir={dir}
      aria-labelledby="tool-directory-title"
    >
      <div className="container">
        <header className="grid gap-5 lg:grid-cols-[1fr_0.72fr] lg:items-end lg:gap-10">
          <div>
            <span className="v2-eyebrow">
              <Grid2x2 aria-hidden="true" className="h-4 w-4" />
              {content.eyebrow}
            </span>
            <h2 id="tool-directory-title" className="v2-section-title mt-4">
              {content.title}
            </h2>
            <p className="v2-section-copy mt-3">{content.description}</p>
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
              className="min-w-0 flex-1 bg-transparent text-base text-n-1 outline-none placeholder:text-n-4"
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
          className="mt-6 flex items-center gap-2 overflow-x-auto pb-2 no-scrollbar lg:flex-wrap"
          role="group"
          aria-label="Tool categories"
        >
          <span className="me-1 flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-n-1/10 text-n-3">
            <SlidersHorizontal aria-hidden="true" className="h-4 w-4" />
          </span>
          <button
            type="button"
            onClick={() => applyCategory(ALL_CATEGORIES)}
            aria-pressed={activeCategory === ALL_CATEGORIES}
            className={`v2-filter-chip ${activeCategory === ALL_CATEGORIES ? "v2-filter-chip-active" : ""}`}
          >
            {content.all}
          </button>
          {categories.map((category) => (
            <button
              key={category.key}
              type="button"
              onClick={() => applyCategory(category.key)}
              aria-pressed={activeCategory === category.key}
              className={`v2-filter-chip ${activeCategory === category.key ? "v2-filter-chip-active" : ""}`}
            >
              {category.label}
            </button>
          ))}
        </div>

        {browsing && (
          <div className="mt-3 flex flex-wrap items-center justify-between gap-x-4 gap-y-1">
            <p className="text-sm text-n-3 rtl:text-base">
              <strong className="font-semibold text-n-2">
                {filteredTools.length}
              </strong>{" "}
              {content.results}
            </p>
            <div className="flex flex-wrap items-center gap-x-4">
              {activeCategoryPath && (
                <Link
                  href={activeCategoryPath}
                  className="flex min-h-11 items-center gap-1 text-sm font-medium text-color-1 hover:underline rtl:text-base"
                >
                  {content.categoryPage}
                  <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5" />
                </Link>
              )}
              {(query || activeCategory !== ALL_CATEGORIES) && (
                <button
                  type="button"
                  onClick={clear}
                  className="min-h-11 text-sm font-medium text-color-1 hover:underline rtl:text-base"
                >
                  {content.clear}
                </button>
              )}
            </div>
          </div>
        )}

        <div
          id="tool-directory-results"
          ref={resultsRef}
          tabIndex={-1}
          className="mt-6 scroll-mt-28 rounded-xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-color-1"
          aria-label={`${content.results}: ${browsing ? filteredTools.length : visibleTools.length}, ${content.page} ${currentPage} / ${pageCount}`}
        >
          <ProjectGrid projects={visibleTools} mobileLimit={MOBILE_PAGE_SIZE} withFrame />
        </div>

        {!browsing && (
          <div className="mt-8 flex flex-col items-center gap-4">
            <Link href={TOOLS_INDEX_PATH} className="v2-primary-button h-12 px-8">
              {content.allTools(projectRegistry.length)}
              <ArrowUpRight aria-hidden="true" className="h-4 w-4 rtl:-scale-x-100" />
            </Link>
            <div className="flex flex-wrap items-center justify-center gap-x-5">
              {[
                { id: 37, uy: "ئۇيغۇرچە كىتابلار — كىتابخۇمار", en: "Uyghur books — Kitabhumar" },
                { id: 101, uy: "ئۇيغۇرچە خاتىرە ئەپى — پۈتۈك", en: "Uyghur notes — Pütük" },
                { id: 15, uy: "ئۇيغۇر ئالىم — رەسىم ۋە تەرجىمىھال", en: "Uyghur Scholar — portraits and biographies" },
              ].map((entry) => {
                const project = projectRegistry.find(({ id }) => id === entry.id);
                return project && (
                  <a
                    key={entry.id}
                    href={project.canonicalUrl}
                    lang={language === "uy" ? "ug" : "en"}
                    dir={dir}
                    className="flex min-h-11 items-center gap-1 text-sm font-medium text-color-1 hover:underline rtl:text-base"
                  >
                    {entry[language]}
                    <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5" />
                  </a>
                );
              })}
            </div>
          </div>
        )}

        {pageCount > 1 && (
          <nav
            className="v2-pager mt-8"
            aria-label={content.pages}
          >
            <button
              type="button"
              disabled={currentPage === 1}
              aria-controls="tool-directory-results"
              onClick={() => changePage(currentPage - 1)}
              className="v2-pager-prev v2-secondary-button disabled:cursor-not-allowed disabled:opacity-40"
            >
              {content.previous}
            </button>
            <ol className="v2-pager-pages flex flex-wrap items-center justify-center gap-1.5">
              {pageItems.map((item, index) =>
                item === "gap" ? (
                  <li
                    key={`gap-${index}`}
                    aria-hidden="true"
                    className="px-0.5 text-sm text-n-4"
                  >
                    …
                  </li>
                ) : (
                  <li key={item}>
                    <button
                      type="button"
                      aria-controls="tool-directory-results"
                      aria-current={item === currentPage ? "page" : undefined}
                      aria-label={`${content.page} ${item}`}
                      onClick={() => changePage(item)}
                      className={`v2-page-chip ${item === currentPage ? "v2-page-chip-active" : ""}`}
                    >
                      <bdi>{item}</bdi>
                    </button>
                  </li>
                ),
              )}
            </ol>
            <button
              type="button"
              disabled={currentPage === pageCount}
              aria-controls="tool-directory-results"
              onClick={() => changePage(currentPage + 1)}
              className="v2-pager-next v2-secondary-button disabled:cursor-not-allowed disabled:opacity-40"
            >
              {content.next}
            </button>
            <p className="sr-only" role="status" aria-live="polite" aria-atomic="true">
              {content.page} <bdi>{currentPage} / {pageCount}</bdi>
            </p>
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
