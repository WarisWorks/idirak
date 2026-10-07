import { Metadata } from "next";
import articleIndex from "@/public/articles/index.json";
import { absoluteUrl } from "@/lib/seo";

const articleCount = articleIndex.length;

// Kept within the ~160 characters a search snippet shows (lib/meta-text.ts).
const descriptionUy = `تېخنىكا ۋە سۈنئىي ئىدراك ھەققىدە ${articleCount} پارچە ئۇيغۇرچە ماقالە: ChatGPT، Claude، Gemini، Perplexity، Grok ۋە باشقىلار.`;
const descriptionEn = `${articleCount} Uyghur articles on AI and tech.`;
const description = `${descriptionUy} ${descriptionEn}`;

export const metadata: Metadata = {
  // The root template appends " | Idirak"; spelling the brand out here too
  // rendered it twice. A plain string also leaves the article pages below
  // without a template, so they add the brand themselves.
  title: "ماقالىلەر | Articles",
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
    canonical: absoluteUrl("/articles"),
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
    url: absoluteUrl("/articles"),
    siteName: "Idirak",
    locale: "ug",
    alternateLocale: ["en"],
    type: "website",
    images: [
      {
        url: absoluteUrl("/assets/og-articles.png"),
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
    site: "@uyghurai",
    creator: "@uyghurai",
    images: [
      {
        url: absoluteUrl("/assets/og-articles.png"),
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
