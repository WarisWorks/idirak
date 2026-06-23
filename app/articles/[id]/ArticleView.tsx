"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowLeft,
  Calendar,
  ExternalLink,
  Cloud,
  Brain,
  Code,
  BookOpen,
  Cpu,
  Globe,
  Smartphone,
  Database,
  Shield,
  Zap,
  type LucideIcon,
} from "lucide-react";
import { useLanguage } from "@/lib/i18n/context";
import ScrollReveal from "@/components/ui/ScrollReveal";

interface ArticleData {
  id: string;
  file: string;
  title: { uy: string; en: string };
  description: { uy: string; en: string };
  category: { uy: string; en: string };
  icon: string;
  image?: string;
  date: string;
}

const iconMap: Record<string, LucideIcon> = {
  cloud: Cloud,
  brain: Brain,
  code: Code,
  book: BookOpen,
  cpu: Cpu,
  globe: Globe,
  smartphone: Smartphone,
  database: Database,
  shield: Shield,
  zap: Zap,
};

const categoryColors: Record<string, { badge: string; gradient: string; glow: string }> = {
  AI: {
    badge: "border-sky-400/25 bg-sky-400/10 text-sky-200",
    gradient: "from-sky-300 to-cyan-400",
    glow: "rgba(96,165,250,0.15)",
  },
  Technology: {
    badge: "border-cyan-400/25 bg-cyan-400/10 text-cyan-200",
    gradient: "from-cyan-300 to-blue-400",
    glow: "rgba(80,176,240,0.15)",
  },
};

function resolveColor(category: string) {
  return (
    categoryColors[category] ?? {
      badge: "border-color-1/25 bg-color-1/10 text-color-1",
      gradient: "from-color-1 to-color-5",
      glow: "rgba(172,106,255,0.15)",
    }
  );
}

function ArticleIframe({ src }: { src: string }) {
  const iframeRef = useRef<HTMLIFrameElement>(null);

  useEffect(() => {
    const iframe = iframeRef.current;
    if (!iframe) return;

    function onLoad() {
      try {
        const doc = iframe!.contentDocument;
        if (!doc) return;

        // Hide the article's own header to avoid duplication with site Header
        const hideHeader = doc.createElement("style");
        hideHeader.textContent =
          ".site-header { display: none !important; } body { margin-top: 0 !important; }";
        doc.head.appendChild(hideHeader);

        // Auto-resize iframe to full content height
        const setHeight = () => {
          const h = doc.documentElement.scrollHeight || doc.body.scrollHeight;
          if (h > 0) iframe!.style.height = h + "px";
        };

        setHeight();

        // Recheck after images / fonts settle
        const ro = new ResizeObserver(setHeight);
        ro.observe(doc.body);
        return () => ro.disconnect();
      } catch {
        // cross-origin guard (shouldn't happen on same domain)
      }
    }

    iframe.addEventListener("load", onLoad);
    return () => iframe.removeEventListener("load", onLoad);
  }, [src]);

  return (
    <iframe
      ref={iframeRef}
      src={src}
      title="Article content"
      className="w-full border-0 block"
      style={{ minHeight: "60vh" }}
      loading="lazy"
    />
  );
}

export default function ArticleView({
  article,
  related,
}: {
  article: ArticleData;
  related: ArticleData[];
}) {
  const { language, dir } = useLanguage();
  const color = resolveColor(article.category.en);
  const Icon = iconMap[article.icon] ?? Cloud;

  const copy = {
    back: language === "uy" ? "ماقالىلەر" : "Articles",
    readFull: language === "uy" ? "بەتتە ئوقۇ" : "Open full page",
    related: language === "uy" ? "مۇناسىۋەتلىك ماقالىلەر" : "Related Articles",
    readMore: language === "uy" ? "ئوقۇش" : "Read",
  };

  return (
    <div dir={dir}>
      {/* ── Metadata strip ── */}
      <div className="border-b border-n-1/10 bg-n-8/80 backdrop-blur-sm">
        <div className="container py-6">
          <ScrollReveal>
            {/* Breadcrumb */}
            <nav className="mb-5 flex items-center gap-2 text-sm text-n-4">
              <Link href="/" className="hover:text-n-1 transition-colors">
                Idirak
              </Link>
              <span className="opacity-40">/</span>
              <Link href="/articles" className="hover:text-n-1 transition-colors">
                {copy.back}
              </Link>
              <span className="opacity-40">/</span>
              <span className="text-n-2 truncate max-w-[220px]">
                {article.title[language]}
              </span>
            </nav>

            {/* Header */}
            <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
              <div className="flex items-start gap-4">
                <div
                  className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br ${color.gradient}`}
                >
                  <Icon className="h-7 w-7 text-n-8" />
                </div>
                <div>
                  <div className="mb-2 flex flex-wrap gap-2">
                    <span
                      className={`inline-flex rounded-full border px-3 py-1 text-[0.7rem] font-semibold uppercase tracking-widest ${color.badge}`}
                    >
                      {article.category[language]}
                    </span>
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-n-1/10 bg-n-7/60 px-3 py-1 text-[0.7rem] text-n-3">
                      <Calendar className="h-3.5 w-3.5" />
                      {article.date}
                    </span>
                  </div>
                  <h1 className="text-2xl font-bold text-n-1 lg:text-3xl">
                    {article.title[language]}
                  </h1>
                  <p className="mt-2 max-w-2xl text-sm text-n-3 leading-relaxed">
                    {article.description[language]}
                  </p>
                  {article.image ? (
                    <div className="relative mt-5 aspect-[16/9] max-w-3xl overflow-hidden rounded-2xl border border-n-1/10 bg-n-7/60">
                      <Image
                        src={article.image}
                        alt={article.title[language]}
                        fill
                        sizes="(min-width: 1024px) 52rem, 100vw"
                        className="object-cover"
                      />
                    </div>
                  ) : null}
                </div>
              </div>

              <div className="flex shrink-0 flex-wrap gap-3">
                <a
                  href={`/articles/${article.file}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-n-1/10 px-5 py-2.5 text-sm font-semibold text-n-1 hover:border-n-1/30 transition-colors"
                >
                  {copy.readFull}
                  <ExternalLink className="h-4 w-4" />
                </a>
                <Link
                  href="/articles"
                  className="inline-flex items-center gap-2 rounded-xl border border-n-1/10 px-5 py-2.5 text-sm font-semibold text-n-1 hover:border-n-1/30 transition-colors"
                >
                  <ArrowLeft className="h-4 w-4" />
                  {copy.back}
                </Link>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>

      {/* ── Embedded article ── */}
      <div className="w-full overflow-hidden">
        <ArticleIframe src={`/articles/${article.file}`} />
      </div>

      {/* ── Related articles ── */}
      {related.length > 0 && (
        <div className="border-t border-n-1/10 bg-n-8/60">
          <div className="container py-12">
            <ScrollReveal>
              <h2 className="mb-6 text-xl font-bold text-n-1">{copy.related}</h2>
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {related.map((rel) => {
                  const relColor = resolveColor(rel.category.en);
                  const RelIcon = iconMap[rel.icon] ?? Cloud;
                  return (
                    <a
                      key={rel.id}
                      href={`/articles/${rel.file}`}
                      className="group block rounded-2xl border border-n-1/10 bg-n-7/40 p-5 transition-colors hover:border-color-1"
                    >
                      <div className="mb-3 flex items-center gap-3">
                        <div
                          className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br ${relColor.gradient}`}
                        >
                          <RelIcon className="h-5 w-5 text-n-8" />
                        </div>
                        <span
                          className={`inline-flex rounded-full border px-2 py-0.5 text-[0.65rem] font-semibold uppercase tracking-wider ${relColor.badge}`}
                        >
                          {rel.category[language]}
                        </span>
                      </div>
                      <p className="font-semibold text-n-1 transition-colors group-hover:text-color-1 line-clamp-2">
                        {rel.title[language]}
                      </p>
                      <p className="mt-1 text-sm text-n-4 line-clamp-2">
                        {rel.description[language]}
                      </p>
                      <div className="mt-3 text-sm font-semibold text-color-1 opacity-0 transition-opacity group-hover:opacity-100">
                        {copy.readMore} →
                      </div>
                    </a>
                  );
                })}
              </div>
            </ScrollReveal>
          </div>
        </div>
      )}
    </div>
  );
}
