"use client";

import { useMemo, useState } from "react";
import Section from "@/components/ui/Section";
import Heading from "@/components/ui/Heading";
import { tools } from "@/lib/constants";
import { useLanguage } from "@/lib/i18n/context";

const Projects: React.FC = () => {
  const [query, setQuery] = useState("");
  const [activeCat, setActiveCat] = useState("ALL");
  const { language } = useLanguage();

  const copy = useMemo(
    () =>
      ({
        uy: {
          title: "ئەسەرلىرىمىز",
          text: "تور بەتلەردىن سىزگە ئىھتىياجلىقنى تاللاپ زىيارەت قىلىڭ",
          placeholder: "قورال ياكى لايىھە ئىزدەڭ...",
          all: "ھەممىسى",
          open: "ئېچىش →",
          empty: "ھېچنېمە تېپىلمىدى. باشقا سۆز ياكى كاتېگورىيە سىناپ كۆرۈڭ.",
        },
        en: {
          title: "Our projects",
          text: "Browse the sites and tools that match what you need.",
          placeholder: "Search for a tool or project...",
          all: "All",
          open: "Open →",
          empty: "No results found. Try a different term or category.",
        },
      })[language] || {
        title: "ئەسەرلىرىمىز",
        text: "تور بەتلەردىن سىزگە ئىھتىياجلىقنى تاللاپ زىيارەت قىلىڭ",
        placeholder: "قورال ياكى لايىھە ئىزدەڭ...",
        all: "ھەممىسى",
        open: "ئېچىش →",
        empty: "ھېچنېمە تېپىلمىدى. باشقا سۆز ياكى كاتېگورىيە سىناپ كۆرۈڭ.",
      },
    [language]
  );

  const categoryOptions = useMemo(() => {
    const map = new Map<string, { key: string; label: string }>();
    tools.forEach((tool) => {
      if (!tool.category?.key) return;
      if (!map.has(tool.category.key)) {
        map.set(tool.category.key, {
          key: tool.category.key,
          label:
            tool.category.label?.[language] ??
            tool.category.label?.uy ??
            tool.category.key,
        });
      }
    });

    return [{ key: "ALL", label: copy.all }, ...Array.from(map.values())];
  }, [language, copy.all]);

  const counts = useMemo(() => {
    const map = new Map<string, number>();
    tools.forEach((tool) => {
      const key = tool.category?.key || "";
      map.set(key, (map.get(key) || 0) + 1);
    });
    return map;
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return tools.filter((tool) => {
      const categoryKey = tool.category?.key || "";
      const inCat = activeCat === "ALL" || categoryKey === activeCat;
      if (!inCat) return false;
      if (!q) return true;
      const hay = [
        tool.name?.uy,
        tool.name?.en,
        tool.description?.uy,
        tool.description?.en,
        tool.category?.label?.uy,
        tool.category?.label?.en,
      ]
        .filter(Boolean)
        .join(" ")
        .toLowerCase();
      return hay.includes(q);
    });
  }, [query, activeCat]);

  const dir = language === "uy" ? "rtl" : "ltr";

  return (
    <Section id="projects">
      <div className="container" dir={dir}>
        <Heading
          title={<span className="project-title-glow">{copy.title}</span>}
          text={copy.text}
        />

        {/* Filters */}
        <div className="flex flex-col gap-4 mb-6">
          <div className="relative">
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={copy.placeholder}
              className="w-full rounded-xl bg-n-7/60 border border-n-1/10 text-n-1 placeholder:text-n-3/60 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-color-1/40"
              dir={dir}
            />
          </div>
          <div className="flex gap-2 overflow-x-auto no-scrollbar" dir={dir}>
            {categoryOptions.map((cat) => {
              const selected = activeCat === cat.key;
              const total =
                cat.key === "ALL" ? tools.length : counts.get(cat.key) || 0;
              return (
                <button
                  key={cat.key}
                  onClick={() => setActiveCat(cat.key)}
                  aria-pressed={selected}
                  className={`whitespace-nowrap px-3 py-1.5 rounded-full border text-sm transition-colors ${
                    selected
                      ? "bg-color-1/20 border-color-1 text-n-1"
                      : "bg-n-7/40 border-n-1/10 text-n-3 hover:text-n-1/80 hover:border-n-1/30"
                  }`}
                >
                  <span className="align-middle">{cat.label}</span>
                  <span className="ml-2 text-xs opacity-70">{total}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filtered.map((tool) => (
            <a
              key={tool.id}
              href={tool.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group block border border-n-1/10 rounded-2xl p-5 hover:border-color-1 transition-colors bg-n-7/40"
            >
              <div className="flex items-center justify-between mb-2">
                <h4 className="text-n-1 font-semibold text-base md:text-lg truncate">
                  {tool.name?.[language] || tool.name?.uy}
                </h4>
                {tool.category && (
                  <span className="text-[11px] px-2 py-0.5 rounded-full bg-n-6 text-n-3 border border-n-1/10">
                    {tool.category.label?.[language] || tool.category.label?.uy}
                  </span>
                )}
              </div>
              {tool.description && (
                <p className="text-n-3 text-sm leading-relaxed">
                  {tool.description?.[language] || tool.description?.uy}
                </p>
              )}
              <div className="mt-4 text-color-1 text-sm opacity-80 group-hover:opacity-100">
                {copy.open}
              </div>
            </a>
          ))}
          {filtered.length === 0 && (
            <div className="col-span-full text-center text-n-3 py-10">
              {copy.empty}
            </div>
          )}
        </div>
      </div>
    </Section>
  );
};

export default Projects;
