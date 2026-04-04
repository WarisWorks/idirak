"use client";

import type { CSSProperties } from "react";
import Link from "next/link";
import articleIndex from "@/public/article/index.json";
import { useLanguage } from "@/lib/i18n/context";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import Section from "@/components/ui/Section";
import ScrollReveal from "@/components/ui/ScrollReveal";
import {
  ArrowRight,
  BookOpen,
  Brain,
  Calendar,
  Cloud,
  Code,
  Cpu,
  Database,
  Globe,
  Shield,
  Smartphone,
  Zap,
  type LucideIcon,
} from "lucide-react";
import styles from "./articles.module.css";

interface ArticleData {
  id: string;
  file: string;
  title: { uy: string; en: string };
  description: { uy: string; en: string };
  category: { uy: string; en: string };
  icon: string;
  date: string;
}

interface ArticleTheme {
  badgeClass: string;
  iconClass: string;
  lineClass: string;
  chipClass: string;
  glow: string;
}

const articles = articleIndex as ArticleData[];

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

const defaultTheme: ArticleTheme = {
  badgeClass: "border-white/10 bg-white/5 text-n-2",
  iconClass: "from-color-1 to-color-5",
  lineClass: "from-color-1 via-color-5 to-color-2",
  chipClass: "border-white/10 bg-white/5 text-n-3",
  glow: "linear-gradient(135deg, rgba(172, 106, 255, 0.16), transparent 48%)",
};

const articleThemes: Record<string, ArticleTheme> = {
  "ai-encyclopedia": {
    badgeClass: "border-sky-400/25 bg-sky-400/10 text-sky-200",
    iconClass: "from-sky-300 to-cyan-400",
    lineClass: "from-sky-300 via-cyan-400 to-emerald-300",
    chipClass: "border-sky-400/20 bg-sky-400/10 text-sky-200",
    glow: "linear-gradient(135deg, rgba(96, 165, 250, 0.2), transparent 52%)",
  },
  aws: {
    badgeClass: "border-orange-400/25 bg-orange-400/10 text-orange-200",
    iconClass: "from-orange-300 to-amber-400",
    lineClass: "from-orange-300 via-amber-400 to-yellow-300",
    chipClass: "border-orange-400/20 bg-orange-400/10 text-orange-200",
    glow: "linear-gradient(135deg, rgba(255, 153, 0, 0.18), transparent 48%)",
  },
  azure: {
    badgeClass: "border-cyan-400/25 bg-cyan-400/10 text-cyan-200",
    iconClass: "from-cyan-300 to-blue-400",
    lineClass: "from-cyan-300 via-blue-400 to-indigo-300",
    chipClass: "border-cyan-400/20 bg-cyan-400/10 text-cyan-200",
    glow: "linear-gradient(135deg, rgba(80, 176, 240, 0.2), transparent 52%)",
  },
  huggingface: {
    badgeClass: "border-amber-300/25 bg-amber-300/10 text-amber-100",
    iconClass: "from-amber-200 to-orange-400",
    lineClass: "from-amber-200 via-orange-400 to-yellow-300",
    chipClass: "border-amber-300/20 bg-amber-300/10 text-amber-100",
    glow: "linear-gradient(135deg, rgba(255, 157, 0, 0.18), transparent 48%)",
  },
  "anthropic-claude": {
    badgeClass: "border-teal-300/25 bg-teal-300/10 text-teal-100",
    iconClass: "from-teal-300 to-orange-300",
    lineClass: "from-teal-300 via-cyan-300 to-orange-300",
    chipClass: "border-teal-300/20 bg-teal-300/10 text-teal-100",
    glow: "linear-gradient(135deg, rgba(58, 191, 191, 0.18), transparent 50%)",
  },
  "openai-chatgpt": {
    badgeClass: "border-emerald-300/25 bg-emerald-300/10 text-emerald-100",
    iconClass: "from-emerald-300 to-teal-300",
    lineClass: "from-emerald-300 via-teal-300 to-cyan-300",
    chipClass: "border-emerald-300/20 bg-emerald-300/10 text-emerald-100",
    glow: "linear-gradient(135deg, rgba(29, 200, 160, 0.18), transparent 50%)",
  },
  "rag-ai-algorithms": {
    badgeClass: "border-rose-400/25 bg-rose-400/10 text-rose-200",
    iconClass: "from-rose-300 to-purple-400",
    lineClass: "from-rose-300 via-purple-400 to-blue-300",
    chipClass: "border-rose-400/20 bg-rose-400/10 text-rose-200",
    glow: "linear-gradient(135deg, rgba(255, 59, 92, 0.18), transparent 50%)",
  },
  langchain: {
    badgeClass: "border-yellow-400/25 bg-yellow-400/10 text-yellow-200",
    iconClass: "from-yellow-300 to-blue-400",
    lineClass: "from-yellow-300 via-blue-400 to-cyan-300",
    chipClass: "border-yellow-400/20 bg-yellow-400/10 text-yellow-200",
    glow: "linear-gradient(135deg, rgba(245, 200, 66, 0.2), transparent 50%)",
  },
};

export default function ArticlesPage() {
  const { language } = useLanguage();
  const featured = articles[0];
  const remainingArticles = articles.slice(1);
  const spotlightArticles = articles.slice(0, 3);
  const categories = Array.from(
    new Set(articles.map((article) => article.category[language]))
  );

  const content = {
    uy: {
      kicker: "ARTICLE LIBRARY",
      title: "6 پارچە HTML ماقالە ئۈچۈن تېخىمۇ جانلىق UI/UX",
      subtitle:
        "تېخنىكا ۋە سۈنئىي ئىدراكقا دائىر ئالتى پارچە ماقالە بىر يەرگە يىغىلدى. ھەر بىر بەت تولۇق HTML شەكلىدە ئېچىلىدۇ، RTL ئوقۇشقا ماسلاشقان ۋە تېز كۆرۈش ئۈچۈن تەرتىپلەنگەن.",
      stats: [
        { value: `${articles.length}`, label: "HTML ماقالە" },
        { value: `${categories.length}`, label: "تۈركۈم" },
        { value: "Motion UI", label: "ئوقۇش تەجرىبىسى" },
      ],
      panelEyebrow: "تېز باشلاش",
      panelTitle: "بۇ يەردىن تىك باشلاپ ئوقۇڭ",
      panelFooterLabel: "بارلىق ماقالىلەر",
      panelFooterText:
        "AI قامۇسى، بۇلۇت سۇپىلىرى ۋە ئالدىنقى AI شىركەتلىرى ھەققىدىكى 6 بەت بىر خىل كۆرۈنۈش تىلى بىلەن تەييارلاندى.",
      featuredLabel: "ئالاھىدە ماقالە",
      featuredAction: "ماقالىنى ئېچىش",
      queueLabel: "كېيىنكى ئوقۇش",
      liveLabel: "ھازىر تەييار",
      staticLabel: "Static HTML",
      note:
        "6 ماقالىنىڭ ھەممىسى بىرلا ئوقۇش تەجرىبىسىگە ماسلاشتۇرۇلدى: تېز يولباشچى، كۆرۈنۈش ھەرىكىتى ۋە تېخىمۇ پاكىز بەت قۇرۇلمىسى.",
    },
    en: {
      kicker: "ARTICLE LIBRARY",
      title: "A stronger UI/UX pass for all 6 HTML articles",
      subtitle:
        "The full article section now presents six technology and AI guides in a cleaner editorial layout. Each article opens as a full HTML page with improved motion, better hierarchy, and easier reading flow.",
      stats: [
        { value: `${articles.length}`, label: "HTML articles" },
        { value: `${categories.length}`, label: "categories" },
        { value: "Motion UI", label: "reading experience" },
      ],
      panelEyebrow: "Start Here",
      panelTitle: "Jump into the core reads",
      panelFooterLabel: "All articles",
      panelFooterText:
        "The library now groups the AI encyclopedia, cloud platforms, and major AI companies into one more consistent visual system.",
      featuredLabel: "Featured article",
      featuredAction: "Open article",
      queueLabel: "Read next",
      liveLabel: "Now live",
      staticLabel: "Static HTML",
      note:
        "All six articles now share a more coherent reading experience with faster scanning, clearer hierarchy, and richer motion.",
    },
  }[language];

  return (
    <div className="pt-[4.75rem] lg:pt-[5.25rem] overflow-hidden">
      <Header />

      <main>
        <Section className={`pt-10 pb-16 lg:pt-14 lg:pb-24 ${styles.page}`}>
          <div className={styles.backdrop} aria-hidden="true">
            <div className={styles.grid} />
            <div className={`${styles.orb} ${styles.orbA}`} />
            <div className={`${styles.orb} ${styles.orbB}`} />
            <div className={`${styles.orb} ${styles.orbC}`} />
          </div>

          <div className="container relative z-10">
            <ScrollReveal>
              <div className={styles.heroShell}>
                <div className="grid gap-10 lg:grid-cols-[minmax(0,1.1fr)_minmax(300px,0.9fr)] lg:items-start">
                  <div>
                    <span className={styles.kicker}>{content.kicker}</span>
                    <h1 className={`h1 mt-6 ${styles.heroTitle}`}>
                      {content.title}
                    </h1>
                    <p className="body-1 mt-5 max-w-3xl text-n-2/80">
                      {content.subtitle}
                    </p>

                    <div className="mt-8 grid gap-4 sm:grid-cols-3">
                      {content.stats.map((stat) => (
                        <div key={stat.label} className={styles.statCard}>
                          <div className="text-2xl font-semibold text-n-1">
                            {stat.value}
                          </div>
                          <div className="mt-1 text-sm text-n-3">
                            {stat.label}
                          </div>
                        </div>
                      ))}
                    </div>

                    <div className="mt-7 flex flex-wrap gap-3">
                      {categories.map((category) => (
                        <span key={category} className={styles.chip}>
                          {category}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className={styles.heroPanel}>
                    <span className={styles.kicker}>{content.panelEyebrow}</span>
                    <h2 className="mt-5 text-2xl font-semibold text-n-1">
                      {content.panelTitle}
                    </h2>

                    <div className="mt-6 grid gap-3">
                      {spotlightArticles.map((article) => {
                        const Icon = iconMap[article.icon] || Cloud;
                        const theme = articleThemes[article.id] || defaultTheme;

                        return (
                          <Link
                            key={article.id}
                            href={`/article/${article.file}`}
                            className={styles.panelItem}
                          >
                            <div className="flex items-start gap-4">
                              <div
                                className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br ${theme.iconClass}`}
                              >
                                <Icon className="h-5 w-5 text-n-8" />
                              </div>

                              <div className="min-w-0 flex-1">
                                <div
                                  className={`inline-flex rounded-full border px-3 py-1 text-[0.7rem] font-semibold uppercase tracking-[0.18em] ${theme.badgeClass}`}
                                >
                                  {article.category[language]}
                                </div>
                                <h3 className="mt-3 line-clamp-2 text-lg font-semibold text-n-1">
                                  {article.title[language]}
                                </h3>
                              </div>
                            </div>
                          </Link>
                        );
                      })}
                    </div>

                    <div className="mt-6 rounded-[1.4rem] border border-white/10 bg-white/5 p-4">
                      <div className="flex items-center justify-between text-[0.72rem] font-semibold uppercase tracking-[0.22em] text-n-3">
                        <span>{content.panelFooterLabel}</span>
                        <span>
                          {articles.length}/{articles.length}
                        </span>
                      </div>
                      <p className="mt-3 text-sm leading-6 text-n-2/75">
                        {content.panelFooterText}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={80}>
              <FeaturedArticleCard
                article={featured}
                queueArticles={remainingArticles.slice(0, 3)}
                language={language}
                content={content}
              />
            </ScrollReveal>

            <div className="mt-8 grid gap-6 lg:grid-cols-2">
              {remainingArticles.map((article, index) => (
                <ScrollReveal
                  key={article.id}
                  delay={120 + index * 70}
                  direction={index % 2 === 0 ? "up" : "left"}
                >
                  <ArticleCard
                    article={article}
                    language={language}
                    liveLabel={content.liveLabel}
                    staticLabel={content.staticLabel}
                  />
                </ScrollReveal>
              ))}
            </div>

            <div className={styles.bottomNote}>
              <p className="text-sm leading-6 text-n-2/80">{content.note}</p>
            </div>
          </div>
        </Section>
      </main>

      <Footer />
    </div>
  );
}

function FeaturedArticleCard({
  article,
  queueArticles,
  language,
  content,
}: {
  article: ArticleData;
  queueArticles: ArticleData[];
  language: "uy" | "en";
  content: {
    featuredLabel: string;
    featuredAction: string;
    queueLabel: string;
    liveLabel: string;
    staticLabel: string;
  };
}) {
  const Icon = iconMap[article.icon] || Cloud;
  const theme = articleThemes[article.id] || defaultTheme;

  return (
    <Link
      href={`/article/${article.file}`}
      className={`group mt-10 block ${styles.featureCard}`}
      style={{ "--card-glow": theme.glow } as CSSProperties}
    >
      <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(290px,0.88fr)] lg:items-center">
        <div>
          <div className="flex flex-wrap items-center gap-3">
            <span
              className={`inline-flex rounded-full border px-3 py-1 text-[0.72rem] font-semibold uppercase tracking-[0.18em] ${theme.badgeClass}`}
            >
              {content.featuredLabel}
            </span>
            <span className={styles.chip}>{content.liveLabel}</span>
          </div>

          <div className="mt-5 flex items-start gap-4">
            <div
              className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-[1.4rem] bg-gradient-to-br ${theme.iconClass}`}
            >
              <Icon className="h-7 w-7 text-n-8" />
            </div>

            <div className="min-w-0">
              <h2 className="text-3xl font-semibold text-n-1">
                {article.title[language]}
              </h2>
              <p className="mt-3 max-w-3xl text-base leading-7 text-n-2/75">
                {article.description[language]}
              </p>
            </div>
          </div>

          <div className="mt-6 flex flex-wrap gap-3">
            <span className={`inline-flex rounded-full border px-3 py-1 text-sm ${theme.chipClass}`}>
              {article.category[language]}
            </span>
            <span className={styles.chip}>
              <Calendar className="h-4 w-4" />
              {article.date}
            </span>
            <span className={styles.chip}>{content.staticLabel}</span>
          </div>

          <div className="mt-7 inline-flex items-center gap-2 text-sm font-semibold text-color-1 transition-transform duration-200 group-hover:translate-x-1">
            {content.featuredAction}
            <ArrowRight className="h-4 w-4" />
          </div>
        </div>

        <div className="rounded-[1.6rem] border border-white/10 bg-black/20 p-5">
          <div
            className={`h-1 w-full rounded-full bg-gradient-to-r ${theme.lineClass}`}
          />
          <div className="mt-4 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.22em] text-n-3">
            <BookOpen className="h-4 w-4" />
            {content.queueLabel}
          </div>

          <div className="mt-4 grid gap-3">
            {queueArticles.map((queuedArticle) => {
              const queuedTheme = articleThemes[queuedArticle.id] || defaultTheme;

              return (
                <div
                  key={queuedArticle.id}
                  className="rounded-2xl border border-white/8 bg-white/5 px-4 py-3"
                >
                  <div
                    className={`inline-flex rounded-full border px-3 py-1 text-[0.68rem] font-semibold uppercase tracking-[0.18em] ${queuedTheme.badgeClass}`}
                  >
                    {queuedArticle.category[language]}
                  </div>
                  <div className="mt-3 text-sm font-medium text-n-1">
                    {queuedArticle.title[language]}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </Link>
  );
}

function ArticleCard({
  article,
  language,
  liveLabel,
  staticLabel,
}: {
  article: ArticleData;
  language: "uy" | "en";
  liveLabel: string;
  staticLabel: string;
}) {
  const Icon = iconMap[article.icon] || Cloud;
  const theme = articleThemes[article.id] || defaultTheme;

  return (
    <Link
      href={`/article/${article.file}`}
      className={`group block ${styles.articleCard}`}
      style={{ "--card-glow": theme.glow } as CSSProperties}
    >
      <div className={`absolute inset-x-0 top-0 h-1 bg-gradient-to-r ${theme.lineClass}`} />

      <div className="flex items-start justify-between gap-4">
        <div
          className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br ${theme.iconClass}`}
        >
          <Icon className="h-5 w-5 text-n-8" />
        </div>

        <div className="flex flex-wrap justify-end gap-2">
          <span
            className={`inline-flex rounded-full border px-3 py-1 text-[0.68rem] font-semibold uppercase tracking-[0.18em] ${theme.badgeClass}`}
          >
            {article.category[language]}
          </span>
          <span className={styles.chip}>{liveLabel}</span>
        </div>
      </div>

      <h2 className="mt-5 line-clamp-2 text-2xl font-semibold text-n-1">
        {article.title[language]}
      </h2>
      <p className="mt-3 line-clamp-3 text-sm leading-6 text-n-2/75">
        {article.description[language]}
      </p>

      <div className="mt-6 flex flex-wrap items-center gap-3">
        <span className={styles.chip}>
          <Calendar className="h-4 w-4" />
          {article.date}
        </span>
        <span className={styles.chip}>{staticLabel}</span>
      </div>

      <div className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-color-1 transition-transform duration-200 group-hover:translate-x-1">
        <span>{language === "uy" ? "تولۇق ئوقۇش" : "Read article"}</span>
        <ArrowRight className="h-4 w-4" />
      </div>
    </Link>
  );
}
