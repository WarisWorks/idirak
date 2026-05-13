import { Metadata } from "next";
import articleIndex from "@/public/articles/index.json";

interface ArticleSeoData {
  category: { uy: string; en: string };
}

const articles = articleIndex as ArticleSeoData[];
const articleCount = articles.length;
const categoryCount = new Set(articles.map((article) => article.category.en)).size;

const descriptionUy = `تېخنىكا ۋە سۈنئىي ئىدراك ھەققىدە ${articleCount} پارچە ئۇيغۇرچە ماقالە. ChatGPT، Claude، Gemini، Perplexity، Grok قاتارلىق AI لارنى ئۆز ئىچىگە ئالىدۇ.`;
const descriptionEn = `${articleCount} Uyghur articles about AI and technology across ${categoryCount} categories. Covers ChatGPT, Claude, Gemini, Perplexity, Grok, AWS, Azure, LangChain and more.`;
const description = `${descriptionUy} ${descriptionEn}`;

export const metadata: Metadata = {
  title: "ماقالىلەر | Articles - Idirak",
  description,
  keywords: [
    // AI Models & Companies (English)
    "ChatGPT Uyghur",
    "Claude AI Uyghur",
    "Gemini AI Uyghur",
    "Perplexity AI Uyghur",
    "Grok xAI Uyghur",
    "OpenAI Uyghur",
    "Anthropic Uyghur",
    "Google AI Uyghur",
    // AI Models & Companies (Uyghur)
    "ChatGPT ئۇيغۇرچە",
    "Claude ئۇيغۇرچە",
    "Gemini ئۇيغۇرچە",
    "Perplexity ئۇيغۇرچە",
    "Grok ئۇيغۇرچە",
    // Cloud Platforms
    "AWS ئۇيغۇرچە",
    "Azure ئۇيغۇرچە",
    "Google Cloud ئۇيغۇرچە",
    // Development
    "Python AI ئۇيغۇرچە",
    "LangChain ئۇيغۇرچە",
    "RAG ئۇيغۇرچە",
    // General
    "ئۇيغۇرچە ماقالە",
    "Uyghur AI articles",
    "سۈنئىي ئىدراك",
    "artificial intelligence Uyghur",
    "بۇلۇت ھىسابلاش",
    "تېخنىكا ماقالە",
  ],
  alternates: {
    canonical: "https://idirak.com/articles",
    languages: {
      "ug": "https://idirak.com/articles",
      "en": "https://idirak.com/articles",
      "x-default": "https://idirak.com/articles",
    },
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  openGraph: {
    title: "ماقالىلەر | Articles - Idirak",
    description,
    url: "https://idirak.com/articles",
    siteName: "Idirak",
    locale: "ug",
    alternateLocale: ["en"],
    type: "website",
    images: [
      {
        url: "https://idirak.com/assets/og-articles.png",
        width: 1200,
        height: 630,
        alt: "Idirak Articles - ماقالىلەر",
        type: "image/png",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "ماقالىلەر | Articles - Idirak",
    description,
    site: "@IdirakAI",
    creator: "@IdirakAI",
    images: [
      {
        url: "https://idirak.com/assets/og-articles.png",
        alt: "Idirak Articles - ماقالىلەر",
      },
    ],
  },
};

export default function ArticlesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
