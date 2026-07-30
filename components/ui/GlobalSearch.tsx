"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  BookOpen,
  Bot,
  FileText,
  FlaskConical,
  LayoutDashboard,
  Search,
  X,
} from "lucide-react";
import { tools } from "@/lib/constants";
import { useLanguage } from "@/lib/i18n/context";

const pages = [
  {
    href: "/workspace",
    uy: "ئىدراك خىزمەت بوشلۇقى",
    en: "Idirak Workspace",
    icon: LayoutDashboard,
  },
  {
    href: "#ecosystem",
    uy: "AI ئېكولوگىيە سىستېمىسى",
    en: "AI Ecosystem",
    icon: Bot,
  },
  { href: "#models", uy: "AI مودېللىرى", en: "AI Models", icon: FlaskConical },
  { href: "#research", uy: "تەتقىقات", en: "Research", icon: FileText },
  { href: "/articles", uy: "ماقالىلەر", en: "Articles", icon: BookOpen },
  {
    href: "/what-is-idirak",
    uy: "ئىدراك ھەققىدە",
    en: "About Idirak",
    icon: FileText,
  },
];

export function openGlobalSearch() {
  window.dispatchEvent(new CustomEvent("idirak:open-search"));
}

export default function GlobalSearch() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);
  const { language, dir } = useLanguage();
  const localeHomePath = language === "uy" ? "/ug" : "/en";

  useEffect(() => {
    const handleKeyboard = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setOpen(true);
      }
      if (event.key === "Escape") setOpen(false);
    };
    const handleOpen = () => setOpen(true);

    window.addEventListener("keydown", handleKeyboard);
    window.addEventListener("idirak:open-search", handleOpen);
    return () => {
      window.removeEventListener("keydown", handleKeyboard);
      window.removeEventListener("idirak:open-search", handleOpen);
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    const frame = window.requestAnimationFrame(() => inputRef.current?.focus());
    document.body.style.overflow = "hidden";
    return () => {
      window.cancelAnimationFrame(frame);
      document.body.style.overflow = "";
    };
  }, [open]);

  const normalizedQuery = query.trim().toLocaleLowerCase();
  const matchingTools = useMemo(() => {
    const list = normalizedQuery
      ? tools.filter((tool) => {
          const searchable = [
            tool.name.uy,
            tool.name.en,
            tool.description.uy,
            tool.description.en,
            tool.category.label.uy,
            tool.category.label.en,
          ]
            .join(" ")
            .toLocaleLowerCase();
          return searchable.includes(normalizedQuery);
        })
      : tools
          .filter((tool) => tool.isNew)
          .slice(-8)
          .reverse();
    return list.slice(0, 10);
  }, [normalizedQuery]);

  const matchingPages = useMemo(() => {
    if (!normalizedQuery) return pages;
    return pages.filter((page) =>
      `${page.uy} ${page.en}`.toLocaleLowerCase().includes(normalizedQuery),
    );
  }, [normalizedQuery]);

  const close = () => {
    setOpen(false);
    setQuery("");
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
        className="v2-search-dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby="global-search-title"
        dir={dir}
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
            onChange={(event) => setQuery(event.target.value)}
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
            aria-label="Close search"
          >
            <X aria-hidden="true" className="h-4 w-4" />
          </button>
        </div>

        <div className="v2-search-results no-scrollbar">
          {matchingPages.length > 0 && (
            <div>
              <p className="v2-search-label">
                {language === "uy" ? "بەتلەر" : "Pages"}
              </p>
              <div className="grid gap-1 sm:grid-cols-2">
                {matchingPages.map((page) => {
                  const Icon = page.icon;
                  return (
                    <Link
                      key={page.href}
                      href={
                        page.href.startsWith("#")
                          ? `${localeHomePath}${page.href}`
                          : page.href
                      }
                      onClick={close}
                      className="v2-search-result"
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

          <div className="mt-6">
            <p className="v2-search-label">
              {normalizedQuery
                ? language === "uy"
                  ? "قوراللار"
                  : "Tools"
                : language === "uy"
                  ? "يېڭى قوراللار"
                  : "New tools"}
            </p>
            <div className="grid gap-1">
              {matchingTools.map((tool) => {
                const Icon = tool.icon;
                return (
                  <a
                    key={tool.id}
                    href={tool.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={close}
                    className="v2-search-result group"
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
              {matchingTools.length === 0 && (
                <p className="rounded-2xl border border-n-1/10 bg-n-7/40 px-5 py-10 text-center text-sm text-n-3">
                  {language === "uy"
                    ? "ماس كېلىدىغان نەتىجە تېپىلمىدى."
                    : "No matching results found."}
                </p>
              )}
            </div>
          </div>
        </div>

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
