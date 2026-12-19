"use client";

import { articlePublishedDate } from "@/lib/articles/metadata";

import { useEffect, useState, type CSSProperties } from "react";
import Image from "next/image";
import articleIndex from "@/public/articles/index.json";
import { useLanguage } from "@/lib/i18n/context";
import {
  IDIRAK_PUBLISHER,
  DEFAULT_HOMEPAGE_URL,
  SITE_URL,
  absoluteUrl,
} from "@/lib/seo";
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
  Search,
  Shield,
  Smartphone,
  Zap,
  type LucideIcon,
} from "lucide-react";
import styles from "./articles.module.css";
import { LEARNING_PATH } from "@/lib/articles/path";
import { matchesSearch } from "@/lib/search-normalize";

interface ArticleData {
  id: string;
  title: { uy: string; en: string };
  description: { uy: string; en: string };
  category: { uy: string; en: string };
  icon: string;
  logo?: string;
  image?: string;
  date: string;
  updatedAt?: string;
  keywords?: string[];
}

interface ArticleTheme {
  badgeClass: string;
  iconClass: string;
  lineClass: string;
  chipClass: string;
  glow: string;
}

const articles = articleIndex as ArticleData[];
const ARTICLES_URL = absoluteUrl("/articles");

const articlesCollectionJsonLd = {
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  name: "Idirak Articles",
  alternateName: "ماقالىلەر",
  url: ARTICLES_URL,
  inLanguage: ["ug", "en"],
  description:
    "Uyghur articles about artificial intelligence, cloud platforms, Python, hosting, and software engineering from Idirak.",
  isPartOf: {
    "@type": "WebSite",
    name: "Idirak",
    url: DEFAULT_HOMEPAGE_URL,
    publisher: IDIRAK_PUBLISHER,
  },
  mainEntity: {
    "@type": "ItemList",
    itemListOrder: "https://schema.org/ItemListOrderAscending",
    numberOfItems: articles.length,
    itemListElement: articles.map((article, index) => ({
      "@type": "ListItem",
      position: index + 1,
      url: `${ARTICLES_URL}/${article.id}`,
      item: {
        "@type": "Article",
        headline: article.title.en,
        alternateName: article.title.uy,
        description: article.description.en,
        image: article.image ? `${SITE_URL}${article.image}` : undefined,
        inLanguage: "ug",
        articleSection: article.category.en,
        datePublished: articlePublishedDate(article.date),
        dateModified: article.updatedAt,
        author: {
          "@type": "Organization",
          name: "Idirak",
        },
      },
    })),
  },
};

const articlesBreadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    {
      "@type": "ListItem",
      position: 1,
      name: "Idirak",
      item: DEFAULT_HOMEPAGE_URL,
    },
    {
      "@type": "ListItem",
      position: 2,
      name: "Articles",
      item: ARTICLES_URL,
    },
  ],
};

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
  badgeClass: "border-fuchsia-400/25 bg-fuchsia-400/10 text-fuchsia-200",
  iconClass: "from-color-1 to-color-5",
  lineClass: "from-color-1 via-color-5 to-color-2",
  chipClass: "border-fuchsia-400/20 bg-fuchsia-400/10 text-fuchsia-200",
  glow: "linear-gradient(135deg, rgba(172, 106, 255, 0.16), transparent 48%)",
};

const articleThemes: Record<string, ArticleTheme> = {
  "andrew-ng-deeplearning-ai": {
    badgeClass: "border-cyan-300/25 bg-cyan-300/10 text-cyan-100",
    iconClass: "from-cyan-400 to-amber-300",
    lineClass: "from-cyan-400 via-blue-400 to-amber-300",
    chipClass: "border-cyan-300/20 bg-cyan-300/10 text-cyan-100",
    glow: "linear-gradient(135deg, rgba(34, 211, 238, 0.18), transparent 50%)",
  },
  "yoshua-bengio-lawzero": {
    badgeClass: "border-sky-300/25 bg-sky-300/10 text-sky-100",
    iconClass: "from-sky-400 to-amber-300",
    lineClass: "from-sky-400 via-indigo-300 to-amber-300",
    chipClass: "border-sky-300/20 bg-sky-300/10 text-sky-100",
    glow: "linear-gradient(135deg, rgba(56, 189, 248, 0.18), transparent 50%)",
  },
  "sundar-pichai-google-ai": {
    badgeClass: "border-blue-300/25 bg-blue-300/10 text-blue-100",
    iconClass: "from-blue-400 to-emerald-300",
    lineClass: "from-blue-400 via-rose-300 to-emerald-300",
    chipClass: "border-blue-300/20 bg-blue-300/10 text-blue-100",
    glow: "linear-gradient(135deg, rgba(96, 165, 250, 0.18), transparent 50%)",
  },
  "mira-murati-thinking-machines": {
    badgeClass: "border-cyan-300/25 bg-cyan-300/10 text-cyan-100",
    iconClass: "from-cyan-400 to-amber-300",
    lineClass: "from-cyan-400 via-teal-300 to-amber-300",
    chipClass: "border-cyan-300/20 bg-cyan-300/10 text-cyan-100",
    glow: "linear-gradient(135deg, rgba(34, 211, 238, 0.18), transparent 50%)",
  },
  "andrej-karpathy-ai-education": {
    badgeClass: "border-teal-300/25 bg-teal-300/10 text-teal-100",
    iconClass: "from-teal-400 to-amber-300",
    lineClass: "from-teal-400 via-sky-300 to-amber-300",
    chipClass: "border-teal-300/20 bg-teal-300/10 text-teal-100",
    glow: "linear-gradient(135deg, rgba(45, 212, 191, 0.18), transparent 50%)",
  },
  "mustafa-suleyman-microsoft-ai": {
    badgeClass: "border-indigo-300/25 bg-indigo-300/10 text-indigo-100",
    iconClass: "from-indigo-400 to-amber-300",
    lineClass: "from-indigo-400 via-violet-300 to-amber-300",
    chipClass: "border-indigo-300/20 bg-indigo-300/10 text-indigo-100",
    glow: "linear-gradient(135deg, rgba(129, 140, 248, 0.18), transparent 50%)",
  },
  "ai-cyberattacks-defense": {
    badgeClass: "border-cyan-300/25 bg-cyan-300/10 text-cyan-100",
    iconClass: "from-cyan-400 to-orange-400",
    lineClass: "from-cyan-400 via-sky-300 to-orange-400",
    chipClass: "border-cyan-300/20 bg-cyan-300/10 text-cyan-100",
    glow: "linear-gradient(135deg, rgba(34, 211, 238, 0.18), transparent 50%)",
  },
  "ilya-sutskever-safe-superintelligence": {
    badgeClass: "border-violet-300/25 bg-violet-300/10 text-violet-100",
    iconClass: "from-violet-400 to-amber-300",
    lineClass: "from-violet-400 via-indigo-300 to-amber-300",
    chipClass: "border-violet-300/20 bg-violet-300/10 text-violet-100",
    glow: "linear-gradient(135deg, rgba(167, 139, 250, 0.18), transparent 50%)",
  },
  "yann-lecun-world-models": {
    badgeClass: "border-teal-300/25 bg-teal-300/10 text-teal-100",
    iconClass: "from-teal-400 to-amber-300",
    lineClass: "from-teal-400 via-sky-300 to-amber-300",
    chipClass: "border-teal-300/20 bg-teal-300/10 text-teal-100",
    glow: "linear-gradient(135deg, rgba(45, 212, 191, 0.18), transparent 50%)",
  },
  "geoffrey-hinton-deep-learning": {
    badgeClass: "border-amber-300/25 bg-amber-300/10 text-amber-100",
    iconClass: "from-amber-400 to-cyan-300",
    lineClass: "from-amber-400 via-orange-300 to-cyan-300",
    chipClass: "border-amber-300/20 bg-amber-300/10 text-amber-100",
    glow: "linear-gradient(135deg, rgba(251, 191, 36, 0.18), transparent 50%)",
  },
  "liang-wenfeng-deepseek": {
    badgeClass: "border-cyan-300/25 bg-cyan-300/10 text-cyan-100",
    iconClass: "from-cyan-400 to-emerald-300",
    lineClass: "from-cyan-400 via-sky-300 to-emerald-300",
    chipClass: "border-cyan-300/20 bg-cyan-300/10 text-cyan-100",
    glow: "linear-gradient(135deg, rgba(34, 211, 238, 0.18), transparent 50%)",
  },
  "fei-fei-li-world-labs": {
    badgeClass: "border-orange-300/25 bg-orange-300/10 text-orange-100",
    iconClass: "from-orange-400 to-teal-300",
    lineClass: "from-orange-400 via-amber-300 to-teal-300",
    chipClass: "border-orange-300/20 bg-orange-300/10 text-orange-100",
    glow: "linear-gradient(135deg, rgba(251, 146, 60, 0.18), transparent 50%)",
  },
  "mark-zuckerberg-meta": {
    badgeClass: "border-blue-300/25 bg-blue-300/10 text-blue-100",
    iconClass: "from-blue-400 to-cyan-300",
    lineClass: "from-blue-400 via-cyan-300 to-violet-300",
    chipClass: "border-blue-300/20 bg-blue-300/10 text-blue-100",
    glow: "linear-gradient(135deg, rgba(96, 165, 250, 0.18), transparent 50%)",
  },
  "satya-nadella-microsoft": {
    badgeClass: "border-sky-300/25 bg-sky-300/10 text-sky-100",
    iconClass: "from-sky-300 to-emerald-300",
    lineClass: "from-sky-300 via-emerald-300 to-amber-300",
    chipClass: "border-sky-300/20 bg-sky-300/10 text-sky-100",
    glow: "linear-gradient(135deg, rgba(125, 211, 252, 0.18), transparent 50%)",
  },
  "elon-musk-xai": {
    badgeClass: "border-orange-300/25 bg-orange-300/10 text-orange-100",
    iconClass: "from-orange-300 to-sky-400",
    lineClass: "from-orange-300 via-rose-300 to-sky-400",
    chipClass: "border-orange-300/20 bg-orange-300/10 text-orange-100",
    glow: "linear-gradient(135deg, rgba(253, 186, 116, 0.18), transparent 50%)",
  },
  "demis-hassabis-deepmind": {
    badgeClass: "border-cyan-400/25 bg-cyan-400/10 text-cyan-100",
    iconClass: "from-teal-300 to-blue-400",
    lineClass: "from-teal-300 via-cyan-400 to-blue-400",
    chipClass: "border-cyan-400/20 bg-cyan-400/10 text-cyan-100",
    glow: "linear-gradient(135deg, rgba(45, 212, 191, 0.18), transparent 50%)",
  },
  "dario-amodei-anthropic": {
    badgeClass: "border-amber-300/25 bg-amber-300/10 text-amber-100",
    iconClass: "from-amber-300 to-orange-400",
    lineClass: "from-amber-300 via-orange-300 to-rose-300",
    chipClass: "border-amber-300/20 bg-amber-300/10 text-amber-100",
    glow: "linear-gradient(135deg, rgba(252, 211, 77, 0.18), transparent 50%)",
  },
  "sam-altman-openai": {
    badgeClass: "border-violet-300/25 bg-violet-300/10 text-violet-100",
    iconClass: "from-violet-300 to-pink-400",
    lineClass: "from-violet-300 via-fuchsia-300 to-pink-300",
    chipClass: "border-violet-300/20 bg-violet-300/10 text-violet-100",
    glow: "linear-gradient(135deg, rgba(196, 181, 253, 0.18), transparent 50%)",
  },
  "jensen-huang-nvidia": {
    badgeClass: "border-lime-300/25 bg-lime-300/10 text-lime-100",
    iconClass: "from-lime-300 to-cyan-400",
    lineClass: "from-lime-300 via-emerald-300 to-cyan-300",
    chipClass: "border-lime-300/20 bg-lime-300/10 text-lime-100",
    glow: "linear-gradient(135deg, rgba(190, 242, 100, 0.18), transparent 50%)",
  },
  "ai-chat-privacy": {
    badgeClass: "border-emerald-300/25 bg-emerald-300/10 text-emerald-100",
    iconClass: "from-emerald-300 to-indigo-400",
    lineClass: "from-emerald-300 via-teal-300 to-indigo-300",
    chipClass: "border-emerald-300/20 bg-emerald-300/10 text-emerald-100",
    glow: "linear-gradient(135deg, rgba(110, 231, 183, 0.18), transparent 50%)",
  },
  "ai-deepfakes": {
    badgeClass: "border-pink-300/25 bg-pink-300/10 text-pink-100",
    iconClass: "from-pink-300 to-cyan-300",
    lineClass: "from-pink-300 via-violet-300 to-cyan-300",
    chipClass: "border-pink-300/20 bg-pink-300/10 text-pink-100",
    glow: "linear-gradient(135deg, rgba(244, 114, 182, 0.2), transparent 50%)",
  },
  "ai-hallucinations": {
    badgeClass: "border-rose-300/25 bg-rose-300/10 text-rose-100",
    iconClass: "from-rose-300 to-amber-300",
    lineClass: "from-rose-300 via-fuchsia-300 to-amber-300",
    chipClass: "border-rose-300/20 bg-rose-300/10 text-rose-100",
    glow: "linear-gradient(135deg, rgba(251, 113, 133, 0.2), transparent 50%)",
  },
  "context-window": {
    badgeClass: "border-teal-300/25 bg-teal-300/10 text-teal-100",
    iconClass: "from-teal-300 to-sky-400",
    lineClass: "from-teal-300 via-sky-400 to-amber-300",
    chipClass: "border-teal-300/20 bg-teal-300/10 text-teal-100",
    glow: "linear-gradient(135deg, rgba(45, 212, 191, 0.2), transparent 50%)",
  },
  "reasoning-models-chain-of-thought": {
    badgeClass: "border-indigo-300/25 bg-indigo-300/10 text-indigo-100",
    iconClass: "from-indigo-300 to-violet-400",
    lineClass: "from-indigo-300 via-violet-400 to-fuchsia-300",
    chipClass: "border-indigo-300/20 bg-indigo-300/10 text-indigo-100",
    glow: "linear-gradient(135deg, rgba(129, 140, 248, 0.2), transparent 50%)",
  },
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
  "ollama-local-llm": {
    badgeClass: "border-green-400/25 bg-green-400/10 text-green-200",
    iconClass: "from-green-300 to-emerald-400",
    lineClass: "from-green-300 via-emerald-400 to-cyan-300",
    chipClass: "border-green-400/20 bg-green-400/10 text-green-200",
    glow: "linear-gradient(135deg, rgba(0, 255, 65, 0.18), transparent 50%)",
  },
  "python-ai": {
    badgeClass: "border-indigo-400/25 bg-indigo-400/10 text-indigo-200",
    iconClass: "from-sky-300 to-violet-400",
    lineClass: "from-sky-300 via-indigo-400 to-violet-300",
    chipClass: "border-indigo-400/20 bg-indigo-400/10 text-indigo-200",
    glow: "linear-gradient(135deg, rgba(99, 102, 241, 0.18), transparent 50%)",
  },
  "prompt-engineering": {
    badgeClass: "border-orange-400/25 bg-orange-400/10 text-orange-200",
    iconClass: "from-orange-300 to-rose-400",
    lineClass: "from-orange-300 via-amber-300 to-rose-400",
    chipClass: "border-orange-400/20 bg-orange-400/10 text-orange-200",
    glow: "linear-gradient(135deg, rgba(249, 115, 22, 0.18), transparent 50%)",
  },
  gcp: {
    badgeClass: "border-blue-400/25 bg-blue-400/10 text-blue-200",
    iconClass: "from-blue-400 to-green-400",
    lineClass: "from-blue-400 via-yellow-400 to-red-400",
    chipClass: "border-blue-400/20 bg-blue-400/10 text-blue-200",
    glow: "linear-gradient(135deg, rgba(66, 133, 244, 0.18), transparent 50%)",
  },
  "fastapi-langchain": {
    badgeClass: "border-orange-400/25 bg-orange-400/10 text-orange-200",
    iconClass: "from-orange-400 to-yellow-400",
    lineClass: "from-orange-400 via-amber-400 to-yellow-300",
    chipClass: "border-orange-400/20 bg-orange-400/10 text-orange-200",
    glow: "linear-gradient(135deg, rgba(255, 107, 0, 0.18), transparent 50%)",
  },
  "hosting-platforms": {
    badgeClass: "border-lime-400/25 bg-lime-400/10 text-lime-200",
    iconClass: "from-lime-400 to-green-400",
    lineClass: "from-lime-400 via-green-400 to-teal-300",
    chipClass: "border-lime-400/20 bg-lime-400/10 text-lime-200",
    glow: "linear-gradient(135deg, rgba(163, 230, 53, 0.18), transparent 50%)",
  },
  "build-your-own-agent": {
    badgeClass: "border-amber-300/25 bg-amber-300/10 text-amber-100",
    iconClass: "from-amber-300 to-cyan-300",
    lineClass: "from-amber-300 via-cyan-300 to-violet-300",
    chipClass: "border-amber-300/20 bg-amber-300/10 text-amber-100",
    glow: "linear-gradient(135deg, rgba(251, 191, 36, 0.18), transparent 50%)",
  },
  "ai-agents": {
    badgeClass: "border-teal-400/25 bg-teal-400/10 text-teal-100",
    iconClass: "from-teal-300 to-emerald-400",
    lineClass: "from-teal-300 via-cyan-300 to-emerald-300",
    chipClass: "border-teal-400/20 bg-teal-400/10 text-teal-100",
    glow: "linear-gradient(135deg, rgba(20, 184, 166, 0.18), transparent 50%)",
  },
  "vllm-high-speed-inference": {
    badgeClass: "border-cyan-400/25 bg-cyan-400/10 text-cyan-100",
    iconClass: "from-cyan-300 to-sky-400",
    lineClass: "from-cyan-300 via-sky-400 to-blue-300",
    chipClass: "border-cyan-400/20 bg-cyan-400/10 text-cyan-100",
    glow: "linear-gradient(135deg, rgba(56, 189, 248, 0.18), transparent 50%)",
  },
  "fine-tuning": {
    badgeClass: "border-fuchsia-400/25 bg-fuchsia-400/10 text-fuchsia-100",
    iconClass: "from-fuchsia-300 to-amber-300",
    lineClass: "from-fuchsia-300 via-rose-300 to-amber-300",
    chipClass: "border-fuchsia-400/20 bg-fuchsia-400/10 text-fuchsia-100",
    glow: "linear-gradient(135deg, rgba(217, 70, 239, 0.18), transparent 50%)",
  },
  "vector-database": {
    badgeClass: "border-cyan-400/25 bg-cyan-400/10 text-cyan-100",
    iconClass: "from-cyan-300 to-teal-300",
    lineClass: "from-cyan-300 via-teal-300 to-emerald-300",
    chipClass: "border-cyan-400/20 bg-cyan-400/10 text-cyan-100",
    glow: "linear-gradient(135deg, rgba(34, 211, 238, 0.18), transparent 50%)",
  },
  "fine-tuning-vs-rag": {
    badgeClass: "border-rose-400/25 bg-rose-400/10 text-rose-100",
    iconClass: "from-rose-300 to-amber-300",
    lineClass: "from-rose-300 via-fuchsia-300 to-amber-300",
    chipClass: "border-rose-400/20 bg-rose-400/10 text-rose-100",
    glow: "linear-gradient(135deg, rgba(251, 113, 133, 0.18), transparent 50%)",
  },
  "docker-containers": {
    badgeClass: "border-sky-400/25 bg-sky-400/10 text-sky-100",
    iconClass: "from-sky-300 to-blue-400",
    lineClass: "from-sky-300 via-blue-400 to-cyan-300",
    chipClass: "border-sky-400/20 bg-sky-400/10 text-sky-100",
    glow: "linear-gradient(135deg, rgba(56, 189, 248, 0.18), transparent 50%)",
  },
  "vibe-coding": {
    badgeClass: "border-pink-400/25 bg-pink-400/10 text-pink-200",
    iconClass: "from-pink-400 via-purple-400 to-cyan-400",
    lineClass: "from-pink-400 via-purple-400 to-cyan-300",
    chipClass: "border-pink-400/20 bg-pink-400/10 text-pink-200",
    glow: "linear-gradient(135deg, rgba(255, 0, 110, 0.18), transparent 50%)",
  },
  "mcp-model-context-protocol": {
    badgeClass: "border-purple-400/25 bg-purple-400/10 text-purple-200",
    iconClass: "from-purple-400 to-fuchsia-400",
    lineClass: "from-purple-400 via-fuchsia-400 to-pink-300",
    chipClass: "border-purple-400/20 bg-purple-400/10 text-purple-200",
    glow: "linear-gradient(135deg, rgba(168, 85, 247, 0.18), transparent 50%)",
  },
  "google-gemini": {
    badgeClass: "border-blue-400/25 bg-blue-400/10 text-blue-200",
    iconClass: "from-blue-400 via-red-400 to-yellow-400",
    lineClass: "from-blue-400 via-red-400 to-green-400",
    chipClass: "border-blue-400/20 bg-blue-400/10 text-blue-200",
    glow: "linear-gradient(135deg, rgba(66, 133, 244, 0.18), transparent 50%)",
  },
  "open-source-llms": {
    badgeClass: "border-orange-400/25 bg-orange-400/10 text-orange-200",
    iconClass: "from-orange-400 to-amber-400",
    lineClass: "from-orange-400 via-amber-400 to-yellow-300",
    chipClass: "border-orange-400/20 bg-orange-400/10 text-orange-200",
    glow: "linear-gradient(135deg, rgba(249, 115, 22, 0.18), transparent 50%)",
  },
  "ai-safety-alignment": {
    badgeClass: "border-red-400/25 bg-red-400/10 text-red-200",
    iconClass: "from-red-400 to-rose-400",
    lineClass: "from-red-400 via-rose-400 to-orange-300",
    chipClass: "border-red-400/20 bg-red-400/10 text-red-200",
    glow: "linear-gradient(135deg, rgba(239, 68, 68, 0.18), transparent 50%)",
  },
  "perplexity-ai": {
    badgeClass: "border-teal-400/25 bg-teal-400/10 text-teal-200",
    iconClass: "from-teal-400 to-cyan-400",
    lineClass: "from-teal-400 via-cyan-400 to-emerald-300",
    chipClass: "border-teal-400/20 bg-teal-400/10 text-teal-200",
    glow: "linear-gradient(135deg, rgba(20, 184, 166, 0.18), transparent 50%)",
  },
  "grok-xai": {
    badgeClass: "border-sky-400/25 bg-sky-400/10 text-sky-200",
    iconClass: "from-sky-400 to-blue-400",
    lineClass: "from-sky-400 via-blue-400 to-indigo-300",
    chipClass: "border-sky-400/20 bg-sky-400/10 text-sky-200",
    glow: "linear-gradient(135deg, rgba(56, 189, 248, 0.18), transparent 50%)",
  },
  "ai-search-engines": {
    badgeClass: "border-violet-400/25 bg-violet-400/10 text-violet-200",
    iconClass: "from-violet-400 to-purple-400",
    lineClass: "from-violet-400 via-purple-400 to-fuchsia-300",
    chipClass: "border-violet-400/20 bg-violet-400/10 text-violet-200",
    glow: "linear-gradient(135deg, rgba(139, 92, 246, 0.18), transparent 50%)",
  },
  "object-detection": {
    badgeClass: "border-emerald-400/25 bg-emerald-400/10 text-emerald-200",
    iconClass: "from-emerald-400 to-teal-400",
    lineClass: "from-emerald-400 via-teal-400 to-sky-300",
    chipClass: "border-emerald-400/20 bg-emerald-400/10 text-emerald-200",
    glow: "linear-gradient(135deg, rgba(16, 185, 129, 0.18), transparent 50%)",
  },
  "detection-models-yolo": {
    badgeClass: "border-orange-400/25 bg-orange-400/10 text-orange-200",
    iconClass: "from-orange-400 to-amber-400",
    lineClass: "from-orange-400 via-amber-400 to-red-400",
    chipClass: "border-orange-400/20 bg-orange-400/10 text-orange-200",
    glow: "linear-gradient(135deg, rgba(249, 115, 22, 0.18), transparent 50%)",
  },
  "openai-gpt-6-astra": {
    badgeClass: "border-emerald-300/25 bg-emerald-300/10 text-emerald-100",
    iconClass: "from-emerald-300 to-sky-400",
    lineClass: "from-emerald-300 via-sky-400 to-indigo-300",
    chipClass: "border-emerald-300/20 bg-emerald-300/10 text-emerald-100",
    glow: "linear-gradient(135deg, rgba(16, 185, 129, 0.18), transparent 50%)",
  },
  "claude-fable-mythos-5-1": {
    badgeClass: "border-orange-300/25 bg-orange-300/10 text-orange-100",
    iconClass: "from-orange-300 to-teal-300",
    lineClass: "from-orange-300 via-amber-300 to-teal-300",
    chipClass: "border-orange-300/20 bg-orange-300/10 text-orange-100",
    glow: "linear-gradient(135deg, rgba(217, 119, 87, 0.18), transparent 50%)",
  },
  "uyghur-ai-glossary": {
    badgeClass: "border-amber-300/25 bg-amber-300/10 text-amber-100",
    iconClass: "from-amber-300 to-orange-400",
    lineClass: "from-amber-300 via-orange-300 to-rose-300",
    chipClass: "border-amber-300/20 bg-amber-300/10 text-amber-100",
    glow: "linear-gradient(135deg, rgba(251, 191, 36, 0.18), transparent 50%)",
  },
  "speech-ai-asr-tts": {
    badgeClass: "border-cyan-400/25 bg-cyan-400/10 text-cyan-100",
    iconClass: "from-cyan-300 to-emerald-400",
    lineClass: "from-cyan-300 via-teal-300 to-emerald-300",
    chipClass: "border-cyan-400/20 bg-cyan-400/10 text-cyan-100",
    glow: "linear-gradient(135deg, rgba(34, 211, 238, 0.18), transparent 50%)",
  },
  "ocr-text-recognition": {
    badgeClass: "border-lime-400/25 bg-lime-400/10 text-lime-200",
    iconClass: "from-lime-300 to-emerald-400",
    lineClass: "from-lime-300 via-emerald-400 to-teal-300",
    chipClass: "border-lime-400/20 bg-lime-400/10 text-lime-200",
    glow: "linear-gradient(135deg, rgba(163, 230, 53, 0.18), transparent 50%)",
  },
  "uyghur-nlp-low-resource": {
    badgeClass: "border-teal-300/25 bg-teal-300/10 text-teal-100",
    iconClass: "from-teal-300 to-sky-400",
    lineClass: "from-teal-300 via-sky-400 to-indigo-300",
    chipClass: "border-teal-300/20 bg-teal-300/10 text-teal-100",
    glow: "linear-gradient(135deg, rgba(45, 212, 191, 0.18), transparent 50%)",
  },
  "ai-image-video-generation": {
    badgeClass: "border-fuchsia-400/25 bg-fuchsia-400/10 text-fuchsia-200",
    iconClass: "from-fuchsia-400 to-rose-400",
    lineClass: "from-fuchsia-400 via-rose-400 to-amber-300",
    chipClass: "border-fuchsia-400/20 bg-fuchsia-400/10 text-fuchsia-200",
    glow: "linear-gradient(135deg, rgba(232, 121, 249, 0.18), transparent 50%)",
  },
  "llm-wiki": {
    badgeClass: "border-amber-300/25 bg-amber-300/10 text-amber-100",
    iconClass: "from-amber-300 to-emerald-400",
    lineClass: "from-amber-300 via-emerald-300 to-cyan-300",
    chipClass: "border-amber-300/20 bg-amber-300/10 text-amber-100",
    glow: "linear-gradient(135deg, rgba(251, 191, 36, 0.18), transparent 50%)",
  },
  "ai-agents-compare": {
    badgeClass: "border-sky-300/25 bg-sky-300/10 text-sky-100",
    iconClass: "from-sky-300 to-violet-400",
    lineClass: "from-sky-300 via-teal-300 to-violet-300",
    chipClass: "border-sky-300/20 bg-sky-300/10 text-sky-100",
    glow: "linear-gradient(135deg, rgba(125, 211, 252, 0.18), transparent 50%)",
  },
  "how-a-language-model-answers": {
    badgeClass: "border-cyan-300/25 bg-cyan-300/10 text-cyan-100",
    iconClass: "from-cyan-300 to-amber-300",
    lineClass: "from-cyan-300 via-amber-200 to-teal-300",
    chipClass: "border-cyan-300/20 bg-cyan-300/10 text-cyan-100",
    glow: "linear-gradient(135deg, rgba(103, 232, 249, 0.18), transparent 50%)",
  },
  "uyghur-prompting": {
    badgeClass: "border-emerald-300/25 bg-emerald-300/10 text-emerald-100",
    iconClass: "from-emerald-300 to-amber-300",
    lineClass: "from-emerald-300 via-teal-300 to-amber-200",
    chipClass: "border-emerald-300/20 bg-emerald-300/10 text-emerald-100",
    glow: "linear-gradient(135deg, rgba(110, 231, 183, 0.18), transparent 50%)",
  },
  "ai-models-2026-comparison": {
    badgeClass: "border-violet-400/25 bg-violet-400/10 text-violet-200",
    iconClass: "from-violet-400 to-cyan-400",
    lineClass: "from-violet-400 via-fuchsia-400 to-cyan-300",
    chipClass: "border-violet-400/20 bg-violet-400/10 text-violet-200",
    glow: "linear-gradient(135deg, rgba(139, 92, 246, 0.18), transparent 50%)",
  },
};

function ArticleArt({
  article,
  variant = "card",
}: {
  article: ArticleData;
  variant?: "card" | "featured";
}) {
  if (!article.image) {
    return null;
  }

  return (
    <div
      className={
        variant === "featured" ? styles.featureMedia : styles.cardMedia
      }
      aria-hidden="true"
    >
      <Image
        src={article.image}
        alt=""
        fill
        sizes={
          variant === "featured"
            ? "(min-width: 1024px) 34vw, 100vw"
            : "(min-width: 1024px) 46vw, 100vw"
        }
        className={styles.articleImage}
      />
    </div>
  );
}

export default function ArticlesPage() {
  const { language } = useLanguage();
  const [searchQuery, setSearchQuery] = useState("");
  const [bodyHits, setBodyHits] = useState<{ id: string; snippet: string }[] | null>(null);
  const trimmedQuery = searchQuery.trim();

  // Body search starts at two characters. Dropping below that clears the last
  // query's hits here, as the user types, so the next query starts empty
  // instead of showing the previous one's matches while it loads.
  const updateSearchQuery = (value: string) => {
    setSearchQuery(value);
    if (value.trim().length < 2) setBodyHits(null);
  };

  useEffect(() => {
    const query = trimmedQuery;
    if (query.length < 2) return;
    const controller = new AbortController();
    const timer = setTimeout(() => {
      fetch(`/api/articles/search?q=${encodeURIComponent(query)}`, {
        signal: controller.signal,
      })
        .then((response) => (response.ok ? response.json() : { hits: [] }))
        .then((data: { hits?: { id: string; snippet: string }[] }) => {
          if (!controller.signal.aborted) setBodyHits(data.hits ?? []);
        })
        .catch(() => {
          if (!controller.signal.aborted) setBodyHits([]);
        });
    }, 180);
    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [trimmedQuery]);

  const snippetById = new Map((bodyHits ?? []).map((hit) => [hit.id, hit.snippet]));

  // Titles match immediately. The body index fills in from the search API.
  const filteredArticles = articles.filter((article) => {
    if (!searchQuery.trim()) return true;
    // Folded matching (lib/search-normalize.ts): look-alike letters, a missing
    // hamza seat or Latin-script Uyghur still find the card.
    const inCard = matchesSearch(
      [
        article.title.uy,
        article.title.en,
        article.description.uy,
        article.description.en,
        article.category.uy,
        article.category.en,
        article.id,
        ...(article.keywords ?? []),
      ].join(" "),
      searchQuery,
    );
    return inCard || snippetById.has(article.id);
  });

  const featured = filteredArticles[0];
  const remainingArticles = filteredArticles.slice(1);
  const spotlightArticles = filteredArticles.slice(0, 3);
  const categories = Array.from(
    new Set(articles.map((article) => article.category[language]))
  );
  const waitingForBody = trimmedQuery.length >= 2 && bodyHits === null;


  const content = {
    uy: {
      kicker: "",
      title: "ماقالىلەر",
      subtitle:
        "تېخنىكا ۋە سۈنئىي ئىدراكقا دائىر ماقالىلەر بۇ يەردە داۋاملىق قوشۇلۇپ بارىدۇ. ھەر بىر بەت تېخىمۇ راھەت ئوقۇش، تېز كۆرۈش ۋە RTL تەجرىبىسى ئۈچۈن تەرتىپلەنگەن.",
      stats: [
        { value: `${articles.length}`, label: "ماقالە" },
        { value: `${categories.length}`, label: "تۈركۈم" },
        { value: "100%", label: "ھەقسىز ئوقۇش" },
      ],
      panelEyebrow: "تېز باشلاش",
      panelTitle: "بۇ يەردىن تىك باشلاپ ئوقۇڭ",
      panelFooterLabel: "بارلىق ماقالىلەر",
      panelFooterText:
        "AI قامۇسى، بۇلۇت سۇپىلىرى ۋە ئالدىنقى AI شىركەتلىرىگە دائىر مەزمۇنلار بىر خىل كۆرۈنۈش تىلى بىلەن داۋاملىق يېڭىلىنىدۇ.",
      featuredLabel: "ئالاھىدە ماقالە",
      featuredAction: "ماقالىنى ئېچىش",
      queueLabel: "كېيىنكى ئوقۇش",
      liveLabel: "ھازىر تەييار",
      note:
        "بۇ ماقالە بۆلىكى تېخىمۇ كۆپ مەزمۇن قوشۇشقا ماسلاشتۇرۇلدى: تېز يولباشچى، راھەت ئوقۇش ۋە بىر خىل كۆرۈنۈش تەجرىبىسى.",
      searchPlaceholder: "AI ئىزدەڭ... (ChatGPT، Claude، Gemini)",
      noResults: "ماقالە تېپىلمىدى",
      resultsCount: "نەتىجە",
    },
    en: {
      kicker: "",
      title: "Articles",
      subtitle:
        "This article section will keep growing with more technology and AI guides. Each page is arranged for cleaner reading, faster scanning, and a better RTL-friendly experience.",
      stats: [
        { value: `${articles.length}`, label: "articles" },
        { value: `${categories.length}`, label: "categories" },
        { value: "100%", label: "free to read" },
      ],
      panelEyebrow: "Start Here",
      panelTitle: "Jump into the core reads",
      panelFooterLabel: "All articles",
      panelFooterText:
        "The section brings AI encyclopedia content, cloud platforms, and major AI companies into one consistent visual system as more articles are added.",
      featuredLabel: "Featured article",
      featuredAction: "Open article",
      queueLabel: "Read next",
      liveLabel: "Now live",
      note:
        "This article section is now set up to scale with more content while keeping the reading experience consistent and clean.",
      searchPlaceholder: "Search AI... (ChatGPT, Claude, Gemini)",
      noResults: "No articles found",
      resultsCount: "results",
    },
  }[language];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(articlesCollectionJsonLd),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(articlesBreadcrumbJsonLd),
        }}
      />

      <div className="pt-[4.75rem] lg:pt-[5.25rem] overflow-hidden">
        <Header />

      <main>
        <Section className="pt-10 pb-16 lg:pt-14 lg:pb-24">
          <div className={styles.page}>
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
                      {content.kicker ? (
                        <span className={styles.kicker}>{content.kicker}</span>
                      ) : null}
                      <h1 className={`h1 mt-6 ${styles.heroTitle} ${styles.titleText}`}>
                        {content.title}
                      </h1>
                      <p className={`body-1 mt-5 max-w-3xl ${styles.subtitleText}`}>
                        {content.subtitle}
                      </p>

                      <div className="mt-8 grid gap-4 sm:grid-cols-3">
                        {content.stats.map((stat) => (
                          <div key={stat.label} className={styles.statCard}>
                            <div className={styles.statValue}>{stat.value}</div>
                            <div className={styles.statLabel}>{stat.label}</div>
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

                      <div className="mt-8">
                        <div className={styles.searchContainer}>
                          <Search className={styles.searchIcon} />
                          <input
                            type="text"
                            value={searchQuery}
                            onChange={(e) => updateSearchQuery(e.target.value)}
                            placeholder={content.searchPlaceholder}
                            className={styles.searchInput}
                          />
                          {searchQuery && (
                            <button
                              type="button"
                              onClick={() => updateSearchQuery("")}
                              className={styles.searchClear}
                              aria-label="Clear search"
                            >
                              ×
                            </button>
                          )}
                        </div>
                        {searchQuery && (
                          <div className={styles.searchResults}>
                            {filteredArticles.length} {content.resultsCount}
                          </div>
                        )}
                      </div>
                    </div>

                    <div className={styles.heroPanel}>
                      <span className={styles.kicker}>{content.panelEyebrow}</span>
                      <h2 className={`mt-5 text-2xl font-semibold ${styles.titleText}`}>
                        {content.panelTitle}
                      </h2>

                      <div className="mt-6 grid gap-3">
                        {spotlightArticles.map((article) => {
                          const Icon = iconMap[article.icon] || Cloud;
                          const theme = articleThemes[article.id] || defaultTheme;

                          return (
                            <a
                              key={article.id}
                              href={`/articles/${article.id}`}
                              className={styles.panelItem}
                            >
                              <div className="flex items-start gap-4">
                                <div
                                  className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br ${theme.iconClass}`}
                                >
                                  {article.logo ? (
                                    <Image
                                      src={article.logo}
                                      alt={article.title.en}
                                      width={20}
                                      height={20}
                                      className="h-5 w-5"
                                    />
                                  ) : (
                                    <Icon className="h-5 w-5 text-n-8" />
                                  )}
                                </div>

                                <div className="min-w-0 flex-1">
                                  <div
                                    className={`inline-flex rounded-full border px-3 py-1 text-[0.7rem] font-semibold uppercase tracking-[0.18em] ${theme.badgeClass}`}
                                  >
                                    {article.category[language]}
                                  </div>
                                  <h3 className={`mt-3 line-clamp-2 text-lg font-semibold ${styles.cardHeadingText}`}>
                                    {article.title[language]}
                                  </h3>
                                </div>
                              </div>
                            </a>
                          );
                        })}
                      </div>

                      <div className={styles.panelFooter}>
                        <div className={styles.panelFooterRow}>
                          <span>{content.panelFooterLabel}</span>
                          <span>
                            {articles.length}/{articles.length}
                          </span>
                        </div>
                        <p className={styles.panelText}>{content.panelFooterText}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </ScrollReveal>

              {!searchQuery.trim() && (
                <section id="learning-path" className="mt-10" aria-label={language === "uy" ? "ئۆگىنىش يولى" : "Learning path"}>
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-color-1">
                    {language === "uy" ? `${LEARNING_PATH.length} قەدەم` : `${LEARNING_PATH.length} steps`}
                  </p>
                  <h2 className={`mt-2 text-2xl font-semibold ${styles.titleText}`}>
                    {language === "uy" ? "ئۇيغۇرچە AI نى باشتىن ئۆگىنىڭ" : "Learn AI in Uyghur, from the start"}
                  </h2>
                  <ol className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                    {LEARNING_PATH.map((step) => {
                      const stepArticle = articles.find((item) => item.id === step.id);
                      const also = step.also ? articles.find((item) => item.id === step.also) : undefined;
                      if (!stepArticle) return null;
                      return (
                        <li key={step.id}>
                          <a href={`/articles/${step.id}`} className={`${styles.panelItem} flex items-start gap-4`}>
                            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-color-1/15 text-sm font-semibold text-color-1">
                              {step.n}
                            </span>
                            <span className="min-w-0">
                              <span className="block text-xs font-semibold text-color-1">{step.label[language]}</span>
                              <span className={`mt-1 block font-semibold ${styles.cardHeadingText}`}>{stepArticle.title[language]}</span>
                            </span>
                          </a>
                          {also ? (
                            <a href={`/articles/${also.id}`} className="mt-2 inline-flex px-1 text-sm text-n-3 hover:text-color-1">
                              {language === "uy" ? "بىللە ئوقۇڭ: " : "Also: "}
                              {also.title[language]}
                            </a>
                          ) : null}
                        </li>
                      );
                    })}
                  </ol>
                </section>
              )}

              {filteredArticles.length > 0 ? (
                <>
                  <ScrollReveal delay={80}>
                    <FeaturedArticleCard
                      article={featured}
                      queueArticles={remainingArticles.slice(0, 3)}
                      language={language}
                      content={content}
                      snippet={snippetById.get(featured.id)}
                      query={searchQuery}
                    />
                  </ScrollReveal>

                  <div className="mt-8 grid gap-6 lg:grid-cols-2">
                    {remainingArticles.map((article, index) => (
                      <ScrollReveal
                        key={article.id}
                        className={styles.deferredCard}
                        // Staggered across a row only: by list position, the
                        // 40th card waited three seconds after scrolling in.
                        delay={120 + (index % 2) * 70}
                        direction={index % 2 === 0 ? "up" : "left"}
                      >
                        <ArticleCard
                          article={article}
                          language={language}
                          liveLabel={content.liveLabel}
                          snippet={snippetById.get(article.id)}
                          query={searchQuery}
                        />
                      </ScrollReveal>
                    ))}
                  </div>
                </>
              ) : waitingForBody ? null : (
                <div className={styles.noResults}>
                  <Search className="h-12 w-12 text-n-4" />
                  <p className={styles.noResultsText}>{content.noResults}</p>
                </div>
              )}

              <div className={styles.bottomNote}>
                <p className={styles.noteText}>{content.note}</p>
              </div>
            </div>
          </div>
        </Section>
      </main>

        <Footer />
      </div>
    </>
  );
}

function SearchSnippet({ text, query }: { text: string; query: string }) {
  const q = query.trim().toLowerCase();
  const index = text.toLowerCase().indexOf(q);
  if (!q || index < 0) {
    return <p className="mt-3 line-clamp-3 text-sm leading-6 text-n-3">{text}</p>;
  }
  return (
    <p className="mt-3 line-clamp-3 text-sm leading-6 text-n-3">
      {text.slice(0, index)}
      <mark className="rounded bg-color-1/20 px-0.5 text-n-1">{text.slice(index, index + q.length)}</mark>
      {text.slice(index + q.length)}
    </p>
  );
}

function FeaturedArticleCard({
  article,
  queueArticles,
  language,
  content,
  snippet,
  query,
}: {
  article: ArticleData;
  queueArticles: ArticleData[];
  language: "uy" | "en";
  content: {
    featuredLabel: string;
    featuredAction: string;
    queueLabel: string;
    liveLabel: string;
  };
  snippet?: string;
  query: string;
}) {
  const Icon = iconMap[article.icon] || Cloud;
  const theme = articleThemes[article.id] || defaultTheme;

  return (
    <a
      href={`/articles/${article.id}`}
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
              {article.logo ? (
                <Image
                  src={article.logo}
                  alt={article.title.en}
                  width={28}
                  height={28}
                  className="h-7 w-7"
                />
              ) : (
                <Icon className="h-7 w-7 text-n-8" />
              )}
            </div>

            <div className="min-w-0">
              <h2 className={`text-3xl font-semibold ${styles.titleText}`}>
                {article.title[language]}
              </h2>
              <p className={`mt-3 max-w-3xl text-base leading-7 ${styles.bodyText}`}>
                {article.description[language]}
              </p>
              {snippet ? <SearchSnippet text={snippet} query={query} /> : null}
            </div>
          </div>

          <div className="mt-6 flex flex-wrap gap-3">
            <span className={`inline-flex rounded-full border px-3 py-1 text-sm ${theme.chipClass}`}>
              {article.category[language]}
            </span>
            <span className={styles.chip}>
              <Calendar className="h-4 w-4" />
              {article.updatedAt ? (language === "uy" ? "يېڭىلانغان " : "Updated ") : ""}{article.updatedAt ?? article.date}
            </span>
          </div>

          <div className="mt-7 inline-flex items-center gap-2 text-sm font-semibold text-color-1 transition-transform duration-200 group-hover:translate-x-1">
            {content.featuredAction}
            <ArrowRight className="h-4 w-4" />
          </div>
        </div>

        <div className={styles.featureMediaColumn}>
          <ArticleArt article={article} variant="featured" />

          <div className={styles.queuePanel}>
            <div
              className={`h-1 w-full rounded-full bg-gradient-to-r ${theme.lineClass}`}
            />
            <div className={`mt-4 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.22em] ${styles.metaText}`}>
              <BookOpen className="h-4 w-4" />
              {content.queueLabel}
            </div>

            <div className="mt-4 grid gap-3">
              {queueArticles.map((queuedArticle) => {
                const queuedTheme =
                  articleThemes[queuedArticle.id] || defaultTheme;

                return (
                  <div key={queuedArticle.id} className={styles.queueItem}>
                    <div
                      className={`inline-flex rounded-full border px-3 py-1 text-[0.68rem] font-semibold uppercase tracking-[0.18em] ${queuedTheme.badgeClass}`}
                    >
                      {queuedArticle.category[language]}
                    </div>
                    <div className={`mt-3 text-sm font-medium ${styles.cardHeadingText}`}>
                      {queuedArticle.title[language]}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </a>
  );
}

function ArticleCard({
  article,
  language,
  liveLabel,
  snippet,
  query,
}: {
  article: ArticleData;
  language: "uy" | "en";
  liveLabel: string;
  snippet?: string;
  query: string;
}) {
  const Icon = iconMap[article.icon] || Cloud;
  const theme = articleThemes[article.id] || defaultTheme;

  return (
    <a
      href={`/articles/${article.id}`}
      className={`group block ${styles.articleCard}`}
      style={{ "--card-glow": theme.glow } as CSSProperties}
    >
      <div className={`absolute inset-x-0 top-0 h-1 bg-gradient-to-r ${theme.lineClass}`} />

      <ArticleArt article={article} />

      <div className="flex items-start justify-between gap-4">
        <div
          className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br ${theme.iconClass}`}
        >
          {article.logo ? (
            <Image
              src={article.logo}
              alt={article.title.en}
              width={20}
              height={20}
              className="h-5 w-5"
            />
          ) : (
            <Icon className="h-5 w-5 text-n-8" />
          )}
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

      <h2 className={`mt-5 line-clamp-2 text-2xl font-semibold ${styles.cardHeadingText}`}>
        {article.title[language]}
      </h2>
      <p className={`mt-3 line-clamp-3 text-sm leading-6 ${styles.bodyText}`}>
        {article.description[language]}
      </p>
      {snippet ? <SearchSnippet text={snippet} query={query} /> : null}

      <div className="mt-6 flex flex-wrap items-center gap-3">
        <span className={styles.chip}>
          <Calendar className="h-4 w-4" />
          {article.updatedAt ? (language === "uy" ? "يېڭىلانغان " : "Updated ") : ""}{article.updatedAt ?? article.date}
        </span>
      </div>

      <div className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-color-1 transition-transform duration-200 group-hover:translate-x-1">
        <span>{language === "uy" ? "تولۇق ئوقۇش" : "Read article"}</span>
        <ArrowRight className="h-4 w-4" />
      </div>
    </a>
  );
}
