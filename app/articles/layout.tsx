import { Metadata } from "next";
import articleIndex from "@/public/articles/index.json";

interface ArticleSeoData {
  category: { uy: string; en: string };
}

const articles = articleIndex as ArticleSeoData[];
const articleCount = articles.length;
const categoryCount = new Set(articles.map((article) => article.category.en)).size;
const description =
  `تېخنىكا ۋە سۈنئىي ئىدراك ھەققىدە ${articleCount} پارچە ئۇيغۇرچە ماقالە. ` +
  `Uyghur articles about AI, cloud platforms, Python, LangChain, hosting, AWS, Azure and more across ${categoryCount} categories.`;

export const metadata: Metadata = {
  title: "ماقالىلەر | Articles - Idirak",
  description,
  keywords: [
    "ئۇيغۇرچە ماقالە",
    "Uyghur articles",
    "AWS ئۇيغۇرچە",
    "Azure ئۇيغۇرچە",
    "Python AI ئۇيغۇرچە",
    "LangChain ئۇيغۇرچە",
    "Google Cloud ئۇيغۇرچە",
    "hosting platforms Uyghur",
    "بۇلۇت ھىسابلاش",
    "cloud computing Uyghur",
    "تېخنىكا ماقالە",
    "سۈنئىي ئىدراك",
  ],
  alternates: {
    canonical: "https://idirak.com/articles",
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
    type: "website",
    images: [
      {
        url: "https://idirak.com/og-image.svg",
        width: 1200,
        height: 630,
        alt: "Idirak Articles",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "ماقالىلەر | Articles - Idirak",
    description,
    images: ["https://idirak.com/og-image.svg"],
  },
};

export default function ArticlesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
