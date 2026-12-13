"use client";

import { recordToolOpen } from "@/lib/workspace";

import {
  useEffect,
  useMemo,
  useRef,
  useState,
  type KeyboardEvent as ReactKeyboardEvent,
} from "react";
import Link from "@/components/ui/SiteLink";
import IntentLink from "@/components/ui/IntentLink";
import {
  BookOpen,
  Bot,
  FileText,
  FlaskConical,
  LayoutDashboard,
  Search,
  X,
} from "lucide-react";
import { ArrowUpRight } from "@/components/ui/SpriteIcon";
import { tools } from "@/lib/constants";
import { useLanguage } from "@/lib/i18n/context";
import { bindFocusTrap } from "@/lib/focus-trap";
import { searchTools } from "@/lib/tool-search";
import { searchContent } from "@/lib/search-content";
import { matchesSearch } from "@/lib/search-normalize";
import { OPEN_SEARCH_EVENT } from "@/lib/open-search";

type SearchArticle = (typeof import("@/public/articles/index.json"))[number];

const pages = [
  {
    href: "/workspace",
    uy: "ئىدراك خىزمەت بوشلۇقى",
    en: "Idirak Workspace",
    icon: LayoutDashboard,
  },
  {
    href: "/platform#ecosystem",
    uy: "AI ئېكولوگىيە سىستېمىسى",
    en: "AI Ecosystem",
    icon: Bot,
  },
  { href: "/platform#models", uy: "AI مودېللىرى", en: "AI Models", icon: FlaskConical },
  { href: "/platform#research", uy: "تەتقىقات", en: "Research", icon: FileText },
  { href: "/articles", uy: "ماقالىلەر", en: "Articles", icon: BookOpen },
  {
    href: "/what-is-idirak",
    uy: "ئىدراك ھەققىدە",
    en: "About Idirak",
    icon: FileText,
  },
];

const RESULTS_ID = "global-search-results";
const optionId = (index: number) => `global-search-option-${index}`;

export default function GlobalSearch() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const [articles, setArticles] = useState<SearchArticle[] | null>(null);
  const [articleLoadError, setArticleLoadError] = useState(false);
  // Articles whose body mentions the query, from /api/articles/search.
  const [bodyHits, setBodyHits] = useState<{ query: string; ids: string[] } | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const dialogRef = useRef<HTMLElement>(null);
  const optionRefs = useRef<(HTMLAnchorElement | null)[]>([]);
  const { language, dir } = useLanguage();
  const localeHomePath = language === "uy" ? "/ug" : "/en";

  const openSearch = () => {
    setOpen(true);
    setActiveIndex(0);
    setArticleLoadError(false);
  };

  const close = () => {
    setOpen(false);
    setQuery("");
    setActiveIndex(0);
  };

  // The highlight belongs to the current result list, so a new query restarts it.
  const search = (value: string) => {
    setQuery(value);
    setActiveIndex(0);
  };

  useEffect(() => {
    const handleKeyboard = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        openSearch();
      }
    };
    const handleOpen = () => openSearch();

    window.addEventListener("keydown", handleKeyboard);
    window.addEventListener(OPEN_SEARCH_EVENT, handleOpen);
    return () => {
      window.removeEventListener("keydown", handleKeyboard);
      window.removeEventListener(OPEN_SEARCH_EVENT, handleOpen);
    };
  }, []);

  // The article catalogue is fetched only when search is opened, not on every
  // homepage visit. Never pull full article bodies into the search bundle.
  useEffect(() => {
    if (!open || articles) return;
    let active = true;
    import("@/public/articles/index.json")
      .then((module) => { if (active) setArticles(module.default); })
      .catch(() => { if (active) setArticleLoadError(true); });
    return () => { active = false; };
  }, [open, articles]);

  // Article text is searched on the server (bodies never ship to the browser),
  // after a short pause in typing so each keystroke does not send a request.
  useEffect(() => {
    const trimmed = query.trim();
    if (!open || trimmed.length < 2) return;
    const controller = new AbortController();
    const timer = window.setTimeout(() => {
      fetch(`/api/articles/search?q=${encodeURIComponent(trimmed)}`, { signal: controller.signal })
        .then((response) => (response.ok ? response.json() : { hits: [] }))
        .then((data: { hits?: { id: string }[] }) =>
          setBodyHits({ query: trimmed, ids: (data.hits ?? []).map((hit) => hit.id) }),
        )
        .catch(() => { /* Title matches still show; body hits are a bonus. */ });
    }, 250);
    return () => {
      window.clearTimeout(timer);
      controller.abort();
    };
  }, [open, query]);

  /**
   * The dialog covers the page, so Tab stays inside it and Escape closes it,
   * returning focus to whatever opened it — the header trigger or the page.
   */
  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = "hidden";
    const release = bindFocusTrap({
      containers: [dialogRef.current],
      initialFocus: inputRef.current,
      onEscape: () => close(),
    });
    return () => {
      release();
      document.body.style.overflow = "";
    };
  }, [open]);

  const normalizedQuery = query.trim().toLocaleLowerCase();
  const matchingTools = useMemo(() => {
    const list = normalizedQuery
      ? searchTools(tools, normalizedQuery, 10)
      : tools
          .filter((tool) => tool.isNew)
          .slice(-8)
          .reverse();
    return list.slice(0, 10);
  }, [normalizedQuery]);

  const matchingArticles = useMemo(() => {
    const byMetadata = searchContent(articles ?? [], normalizedQuery, (article) => ({
      titles: [article.title.uy, article.title.en],
      details: [article.id.replaceAll("-", " "), article.description.uy, article.description.en, article.category.uy, article.category.en],
    }), 8);
    // Then articles that only mention the query in their text, for this query.
    if (!articles || !bodyHits || bodyHits.query !== query.trim()) return byMetadata;
    const listed = new Set(byMetadata.map((article) => article.id));
    const byText = bodyHits.ids
      .filter((id) => !listed.has(id))
      .map((id) => articles.find((article) => article.id === id))
      .filter((article): article is SearchArticle => Boolean(article));
    return [...byMetadata, ...byText].slice(0, 8);
  }, [articles, normalizedQuery, bodyHits, query]);

  const matchingPages = useMemo(() => {
    if (!normalizedQuery) return pages;
    return pages.filter((page) => matchesSearch(`${page.uy} ${page.en}`, normalizedQuery));
  }, [normalizedQuery]);

  const resultCount = matchingPages.length + matchingTools.length + matchingArticles.length;
  const activeOption = Math.min(activeIndex, Math.max(resultCount - 1, 0));

  useEffect(() => {
    if (!open) return;
    optionRefs.current[activeOption]?.scrollIntoView({ block: "nearest" });
  }, [activeOption, open]);

  /**
   * Arrow keys move a highlight through the flattened result list and Enter
   * activates it, which is what the dialog's footer promises. Activating the
   * anchor itself keeps each result's own behavior: pages navigate in place,
   * tools open in a new tab.
   */
  const handleResultKeys = (event: ReactKeyboardEvent<HTMLElement>) => {
    // Buttons and links keep their native keyboard activation (including Close).
    if (event.target !== inputRef.current || event.nativeEvent.isComposing || resultCount === 0) return;

    const step = (delta: number) => {
      event.preventDefault();
      setActiveIndex((index) => {
        const current = Math.min(index, resultCount - 1);
        return (current + delta + resultCount) % resultCount;
      });
    };

    if (event.key === "ArrowDown") return step(1);
    if (event.key === "ArrowUp") return step(-1);
    if (event.key === "Home") {
      event.preventDefault();
      return setActiveIndex(0);
    }
    if (event.key === "End") {
      event.preventDefault();
      return setActiveIndex(resultCount - 1);
    }
    if (event.key === "Enter") {
      event.preventDefault();
      optionRefs.current[activeOption]?.click();
    }
  };

  if (!open) return null;

  return (
    <div
      className="v2-search-backdrop"
      role="presentation"
      onPointerDown={(event) => {
        if (event.currentTarget === event.target) close();
      }}
    >
      <section
        ref={dialogRef}
        className="v2-search-dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby="global-search-title"
        dir={dir}
        onKeyDown={handleResultKeys}
      >
        <h2 id="global-search-title" className="sr-only">
          {language === "uy" ? "ئىدراكتىن ئىزدەش" : "Search Idirak"}
        </h2>

        <div className="v2-search-input-wrap">
          <Search aria-hidden="true" className="h-5 w-5 shrink-0 text-n-3" />
          <label htmlFor="idirak-global-search" className="sr-only">
            {language === "uy"
              ? "قورال، ماقالە ياكى بەت ئىزدەڭ"
              : "Search tools, articles, or pages"}
          </label>
          <input
            ref={inputRef}
            id="idirak-global-search"
            value={query}
            onChange={(event) => search(event.target.value)}
            role="combobox"
            aria-expanded={resultCount > 0}
            aria-controls={RESULTS_ID}
            aria-activedescendant={
              resultCount > 0 ? optionId(activeOption) : undefined
            }
            placeholder={
              language === "uy"
                ? "قورال، ماقالە ياكى بەت ئىزدەڭ..."
                : "Search tools, articles, or pages..."
            }
            className="v2-search-input"
            autoComplete="off"
          />
          <button
            type="button"
            onClick={close}
            className="v2-icon-button"
            aria-label={language === "uy" ? "ئىزدەشنى تاقاش" : "Close search"}
          >
            <X aria-hidden="true" className="h-4 w-4" />
          </button>
        </div>

        <div
          id={RESULTS_ID}
          role="listbox"
          aria-label={language === "uy" ? "ئىزدەش نەتىجىسى" : "Search results"}
          className="v2-search-results no-scrollbar"
        >
          {matchingPages.length > 0 && (
            <div role="group" aria-labelledby="global-search-pages-label">
              <p id="global-search-pages-label" className="v2-search-label">
                {language === "uy" ? "بەتلەر" : "Pages"}
              </p>
              <div className="grid gap-1 sm:grid-cols-2">
                {matchingPages.map((page, index) => {
                  const Icon = page.icon;
                  const active = index === activeOption;
                  return (
                    <Link
                      key={page.href}
                      ref={(element) => {
                        optionRefs.current[index] = element;
                      }}
                      id={optionId(index)}
                      role="option"
                      aria-selected={active}
                      tabIndex={-1}
                      href={
                        page.href.startsWith("#")
                          ? `${localeHomePath}${page.href}`
                          : page.href
                      }
                      onClick={close}
                      onPointerMove={() => setActiveIndex(index)}
                      className={`v2-search-result ${active ? "v2-search-result-active" : ""}`}
                    >
                      <span className="v2-search-result-icon">
                        <Icon aria-hidden="true" className="h-4 w-4" />
                      </span>
                      <span>{page[language]}</span>
                    </Link>
                  );
                })}
              </div>
            </div>
          )}

          {matchingTools.length > 0 && <div className="mt-6" role="group" aria-labelledby="global-search-tools-label">
            <p id="global-search-tools-label" className="v2-search-label">
              {normalizedQuery
                ? language === "uy"
                  ? "قوراللار"
                  : "Tools"
                : language === "uy"
                  ? "يېڭى قوراللار"
                  : "New tools"}
            </p>
            <div className="grid gap-1">
              {matchingTools.map((tool, position) => {
                const Icon = tool.icon;
                const index = matchingPages.length + position;
                const active = index === activeOption;
                return (
                  <a
                    key={tool.id}
                    ref={(element) => {
                      optionRefs.current[index] = element;
                    }}
                    id={optionId(index)}
                    role="option"
                    aria-selected={active}
                    tabIndex={-1}
                    href={tool.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => { recordToolOpen(tool.id); close(); }}
                    onPointerMove={() => setActiveIndex(index)}
                    className={`v2-search-result group ${active ? "v2-search-result-active" : ""}`}
                  >
                    <span className="v2-search-result-icon">
                      <Icon aria-hidden="true" className="h-4 w-4" />
                    </span>
                    <span className="min-w-0 flex-1">
                      <strong className="block truncate font-medium text-n-1">
                        {tool.name[language]}
                      </strong>
                      <span className="block truncate text-xs text-n-3">
                        {tool.description[language]}
                      </span>
                    </span>
                    <span className="hidden rounded-full border border-n-1/10 px-2 py-1 text-[0.6875rem] text-n-3 sm:block">
                      {tool.category.label[language]}
                    </span>
                    <ArrowUpRight
                      aria-hidden="true"
                      className="h-4 w-4 text-n-3 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    />
                  </a>
                );
              })}
            </div>
          </div>}

          {matchingArticles.length > 0 && (
            <div className="mt-6" role="group" aria-labelledby="global-search-articles-label">
              <p id="global-search-articles-label" className="v2-search-label">
                {language === "uy" ? "ماقالىلەر" : "Articles"}
              </p>
              <div className="grid gap-1">
                {matchingArticles.map((article, position) => {
                  const index = matchingPages.length + matchingTools.length + position;
                  const active = index === activeOption;
                  return (
                    <IntentLink key={article.id} href={`/articles/${article.id}`}
                      ref={(element) => { optionRefs.current[index] = element; }}
                      id={optionId(index)} role="option" aria-selected={active} tabIndex={-1}
                      onClick={close} onPointerMove={() => setActiveIndex(index)}
                      className={`v2-search-result ${active ? "v2-search-result-active" : ""}`}>
                      <span className="v2-search-result-icon"><BookOpen aria-hidden="true" className="h-4 w-4" /></span>
                      <span className="min-w-0 flex-1">
                        <strong className="block truncate font-medium text-n-1">{article.title[language]}</strong>
                        <span className="block truncate text-xs text-n-3">{article.description[language]}</span>
                      </span>
                    </IntentLink>
                  );
                })}
              </div>
            </div>
          )}
          {resultCount === 0 && (articles || articleLoadError) && (
            <p className="rounded-2xl border border-n-1/10 bg-n-7/40 px-5 py-10 text-center text-sm text-n-3" role="status">
              {language === "uy" ? "ماس كېلىدىغان نەتىجە تېپىلمىدى." : "No matching results found."}
            </p>
          )}
        </div>

        {!articles && <p className="px-5 py-3 text-sm text-n-3" role="status">
          {articleLoadError ? <>
            {language === "uy" ? "ماقالە ئىزدەشنى يۈكلىگىلى بولمىدى. " : "Article search couldn't load. "}
            <Link href="/articles" onClick={close} className="text-color-1 underline">{language === "uy" ? "ماقالىلەرنى كۆرۈش" : "Browse articles"}</Link>
          </> : language === "uy" ? "ماقالىلەر يۈكلىنىۋاتىدۇ…" : "Loading articles…"}
        </p>}

        <footer className="v2-search-footer">
          <span>
            {language === "uy" ? "تاللاش ئۈچۈن Enter" : "Enter to open"}
          </span>
          <span className="flex items-center gap-2">
            <kbd>ESC</kbd>
            {language === "uy" ? "تاقاش" : "Close"}
          </span>
        </footer>
      </section>
    </div>
  );
}
