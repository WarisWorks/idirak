import type { Metadata } from "next";
import articleIndex from "@/public/articles/index.json";
import { projectRegistry, type ProjectRecord } from "./project-registry";
import { getCategory } from "./categories";
import { UYGHUR_AI_HUB_PATHS, pagePathFor } from "./i18n/routes";
import {
  TWITTER_SITE,
  DEFAULT_HOMEPAGE_URL,
  ORGANIZATION_ID,
  WEBSITE_ID,
  absoluteUrl,
  faqPageJsonLd,
} from "./seo";

/**
 * The Uyghur AI hub: one page per language, answering "Uyghur AI" in English at
 * /uyghur-ai and "سۈنئىي ئىدراك" in Uyghur at /suniy-idrak.
 *
 * Both pages render from this module so they stay true translations of each
 * other — the hreflang pair between them is only honest while that holds. Tool
 * names and descriptions come from the catalogue rather than being retyped
 * here, so the hub cannot promise something a tool's own page does not.
 */

export type HubLanguage = "uy" | "en";
type Bilingual = Readonly<Record<HubLanguage, string>>;

export { UYGHUR_AI_HUB_PATHS };

/** Tools grouped by what they do, which is how a searcher phrases the need. */
const HUB_GROUPS: readonly {
  key: string;
  title: Bilingual;
  summary: Bilingual;
  toolIds: readonly number[];
}[] = [
  {
    key: "speech",
    title: { uy: "ئاۋاز AI", en: "Speech AI" },
    summary: {
      uy: "ئۇيغۇرچە ئاۋازنى تېكىستقا، تېكىستنى تەبىئىي ئاۋازغا ئايلاندۇرۇڭ.",
      en: "Turn Uyghur speech into text, and Uyghur text into natural speech.",
    },
    toolIds: [50, 51, 52],
  },
  {
    key: "ocr",
    title: { uy: "OCR — رەسىمدىن تېكىست ئاجرىتىش", en: "OCR — text from images" },
    summary: {
      uy: "ئۇيغۇر ئەرەب يېزىقىدىكى رەسىم ۋە PDF لاردىن تېكىست ئېلىڭ.",
      en: "Extract Uyghur Arabic-script text from images and PDFs.",
    },
    toolIds: [49, 68],
  },
  {
    key: "language",
    title: { uy: "تەرجىمە ۋە ئىملا", en: "Translation and spelling" },
    summary: {
      uy: "ئۇيغۇرچە تېكىستنى تەرجىمە قىلىڭ ۋە ئىملا خاتالىقلىرىنى تەكشۈرۈڭ.",
      en: "Translate Uyghur text and check it for spelling mistakes.",
    },
    toolIds: [27, 85],
  },
  {
    key: "assistants",
    title: { uy: "AI ياردەمچى ۋە ئىزدەش", en: "AI assistants and search" },
    summary: {
      uy: "ئۇيغۇرچە سوئال سوراڭ، ئىزدەڭ ۋە ئۇيغۇرچە AI مودېللىرى بىلەن تونۇشۇڭ.",
      en: "Ask questions and search in Uyghur, and meet the Uyghur AI models.",
    },
    toolIds: [12, 28, 70, 10, 46],
  },
  {
    key: "create",
    title: { uy: "AI بىلەن ئىجاد قىلىش", en: "Create with AI" },
    summary: {
      uy: "AI ئارقىلىق تور بەت ۋە ئاگېنت ئىش ئېقىمى قۇرۇڭ.",
      en: "Build web pages and agent workflows with AI.",
    },
    toolIds: [81, 71],
  },
];

/** Uyghur-language AI articles, most foundational first. */
const HUB_ARTICLE_IDS = [
  "how-a-language-model-answers",
  "uyghur-prompting",
  "uyghur-ai-glossary",
  "uyghur-nlp-low-resource",
  "ai-encyclopedia",
  "speech-ai-asr-tts",
  "ocr-text-recognition",
  "prompt-engineering",
  "open-source-llms",
  "ai-models-2026-comparison",
] as const;

/** Only tools a visitor can open appear; beta tools carry a label. */
const LISTED_STATUSES: ReadonlySet<ProjectRecord["status"]> = new Set([
  "active",
  "beta",
]);

interface ArticleRecord {
  id: string;
  title: Bilingual;
  description: Bilingual;
  category: Bilingual;
}

const articles = articleIndex as ArticleRecord[];

function requireProject(id: number) {
  const project = projectRegistry.find((entry) => entry.id === id);
  if (!project) throw new Error(`Uyghur AI hub lists unknown tool ${id}`);
  return project;
}

function requireArticle(id: string) {
  const article = articles.find((entry) => entry.id === id);
  if (!article) throw new Error(`Uyghur AI hub lists unknown article ${id}`);
  return article;
}

export const hubGroups = HUB_GROUPS.map((group) => ({
  ...group,
  tools: group.toolIds
    .map(requireProject)
    .filter((project) => LISTED_STATUSES.has(project.status)),
})).filter((group) => group.tools.length > 0);

export const hubTools = hubGroups.flatMap((group) => group.tools);

export const hubArticles = HUB_ARTICLE_IDS.map(requireArticle);

const aiArticleCount = articles.filter(
  (article) => article.category.en === "AI",
).length;

function requireAiCategory() {
  const category = getCategory("ai");
  if (!category) throw new Error('The Uyghur AI hub needs the "ai" category');
  return category;
}

export const hubCategory = requireAiCategory();

export function hubUrl(language: HubLanguage) {
  return absoluteUrl(UYGHUR_AI_HUB_PATHS[language]);
}

export function getHubCopy(language: HubLanguage) {
  const toolCount = hubTools.length;

  return language === "uy"
    ? {
        title: "سۈنئىي ئىدراك — ئۇيغۇرچە AI قوراللىرى",
        description: `ئۇيغۇرچە سۈنئىي ئىدراك قوراللىرى: ئاۋاز تونۇش، تېكىستنى ئاۋازغا ئايلاندۇرۇش، OCR، تەرجىمە، ئىملا تەكشۈرۈش ۋە AI ياردەمچى. AI ھەققىدە ${aiArticleCount} پارچە ئۇيغۇرچە ماقالە.`,
        breadcrumb: "سۈنئىي ئىدراك",
        heading: "سۈنئىي ئىدراك",
        subheading: "ئۇيغۇر تىلى ئۈچۈن AI قوراللىرى — Uyghur AI",
        lead: `ئۇيغۇرچە سۈنئىي ئىدراك ئاۋاز تونۇش، تېكىستنى ئاۋازغا ئايلاندۇرۇش، OCR، تەرجىمە ۋە AI ياردەمچىلىرىنى ئۇيغۇر تىلىغا ئېلىپ كېلىدۇ. ئىدراك ${toolCount} ئۇيغۇرچە AI قورالى ۋە AI ھەققىدىكى ${aiArticleCount} پارچە ئۇيغۇرچە ماقالىنى بىر يەرگە توپلىدى.`,
        toolsHeading: "ئىقتىدار بويىچە ئۇيغۇرچە AI قوراللىرى",
        details: "تەپسىلاتى",
        open: "ئېچىش",
        beta: "سىناق",
        allInCategory: `«${hubCategory.label.uy}» تۈرىدىكى بارلىق ${hubCategory.count} قورال`,
        whyHeading: "ئۇيغۇرچە AI نېمە ئۈچۈن مۇھىم؟",
        why: [
          "ئۇيغۇر تىلىنى مىليونلىغان كىشى ئىشلىتىدۇ، ئۇنىڭ مول ئەدەبىي ۋە مەدەنىي مىراسى بار. لېكىن چوڭ تىللارغا سېلىشتۇرغاندا ئۇيغۇرچە AI ئۆگىتىش سانلىق مەلۇماتى ناھايىتى ئاز — ئۇ «تۆۋەن مەنبەلىك تىل».",
          "ئىدراك ئۇيغۇر ئەرەب يېزىقى ۋە ئۇيغۇر تىلىغا ماس AI قوراللىرىنى ياساپ، تىلنى رەقەملىك دەۋردە ئىشلىتىشكە ۋە كۆرۈنۈشكە تىرىشىدۇ.",
        ],
        whyLink: "ئۇيغۇر تىلى ۋە AI — تۆۋەن مەنبەلىك تىل مەسىلىسى",
        articlesHeading: "AI نى ئۇيغۇرچە ئۆگىنىڭ",
        allArticles: "بارلىق ماقالىلەر",
        faqHeading: "كۆپ سورىلىدىغان سوئاللار",
        otherLanguage: "Read in English: Uyghur AI",
        moreHeading: "تېخىمۇ كۆپ",
        more: {
          about: "ئىدراك نېمە؟",
          tools: "بارلىق قوراللار",
          home: "ئىدراك باش بېتى",
        },
        faq: [
          {
            question: "ئۇيغۇرچە سۈنئىي ئىدراك دېگەن نېمە؟",
            answer:
              "ئۇيغۇرچە سۈنئىي ئىدراك — ئۇيغۇر تىلىنى چۈشىنىدىغان ۋە ئىشلىتەلەيدىغان AI تېخنىكىسى. ئۇ ئاۋاز تونۇش، تېكىستنى ئاۋازغا ئايلاندۇرۇش، ئۇيغۇر ئەرەب يېزىقىدىكى رەسىملەردىن تېكىست ئاجرىتىش (OCR)، ماشىنا تەرجىمىسى ۋە AI پاراڭنى ئۆز ئىچىگە ئالىدۇ. ئىنگلىزچىدا Uyghur AI دەپ ئاتىلىدۇ.",
          },
          {
            question: "«سۈنئىي ئىدراك» نىڭ مەنىسى نېمە؟",
            answer:
              "سۈنئىي ئىدراك — ئىنگلىزچىدىكى artificial intelligence (AI) نىڭ ئۇيغۇرچىسى. «سۈنئىي» ياسالما، «ئىدراك» بولسا تونۇش ۋە چۈشىنىش دېگەن مەنىدە. ئوخشاش مەنىدە «سۈنئىي ئەقىل» دېگەن ئاتالغۇمۇ ئىشلىتىلىدۇ.",
          },
          {
            question: "ئىدراكتا قايسى ئۇيغۇرچە AI قوراللىرى بار؟",
            answer: `بۇ بەتتە ${toolCount} ئۇيغۇرچە AI قورالى بار: ئاۋازنى تېكىستقا ئايلاندۇرۇش، تېكىستنى ئاۋازغا ئايلاندۇرۇش، OCR، تەرجىمە، ئىملا تەكشۈرۈش، AI ئىزدەش ۋە ياردەمچىلەر. ھەر بىر قورالنىڭ ئۆز تەپسىلات بېتى بار.`,
          },
          {
            question: "AI ئۇيغۇرچە رەسىمدىكى تېكىستنى ئوقۇيالامدۇ؟",
            answer:
              "ئوقۇيالايدۇ. OCR سكانېر رەسىمدىن ئۇيغۇرچە تېكىستنى ئاجرىتىدۇ. AI OCR بولسا رەسىم ۋە PDF ھۆججەتلىرىدىن ئۇيغۇرچىنى ئۆز ئىچىگە ئالغان 18 دىن ئارتۇق تىلدىكى تېكىستنى ئاجرىتىدۇ.",
          },
          {
            question: "AI نى ئۇيغۇرچە قەيەردىن ئۆگىنىمەن؟",
            answer: `ئىدراكتا AI ھەققىدە ${aiArticleCount} پارچە ئۇيغۇرچە ماقالە بار. ئۇلارنىڭ ئىچىدە ئۇيغۇرچە AI ئاتالغۇلار لۇغىتى، ئاۋاز AI، OCR، Prompt Engineering ۋە چوڭ تىل مودېللىرى (LLM) ھەققىدىكى قوللانمىلار بار.`,
          },
        ],
      }
    : {
        title: "Uyghur AI Tools: Speech, OCR, Translation & Chat",
        description: `Uyghur AI tools in one place: speech to text, text to speech, OCR for Uyghur script, translation, spell checking and AI assistants, plus ${aiArticleCount} AI guides in Uyghur.`,
        breadcrumb: "Uyghur AI",
        heading: "Uyghur AI",
        subheading: "Artificial intelligence tools for the Uyghur language — سۈنئىي ئىدراك",
        lead: `Uyghur AI brings speech recognition, text to speech, OCR, translation and AI assistants to the Uyghur language. Idirak (ئىدراك) gathers ${toolCount} Uyghur AI tools and ${aiArticleCount} Uyghur-language AI articles in one place.`,
        toolsHeading: "Uyghur AI tools by capability",
        details: "Details",
        open: "Open",
        beta: "Beta",
        allInCategory: `All ${hubCategory.count} tools in the ${hubCategory.label.en} category`,
        whyHeading: "Why Uyghur AI matters",
        why: [
          "Uyghur is spoken by millions of people and carries a rich literary and cultural heritage, yet it has far less AI training data than major languages — it is a low-resource language.",
          "Idirak builds AI tools that work with the Uyghur language and its Arabic-based script, so the language stays usable and visible in the age of AI.",
        ],
        whyLink: "Uyghur and AI — the low-resource language problem",
        articlesHeading: "Learn AI in Uyghur",
        allArticles: "All articles",
        faqHeading: "Frequently asked questions",
        otherLanguage: "ئۇيغۇرچە نۇسخىسى: سۈنئىي ئىدراك",
        moreHeading: "Learn more",
        more: {
          about: "What is Idirak?",
          tools: "All tools",
          home: "Idirak homepage",
        },
        faq: [
          {
            question: "What is Uyghur AI?",
            answer:
              "Uyghur AI is artificial intelligence that understands and produces the Uyghur language: speech recognition, text to speech, OCR for Uyghur Arabic-script images, machine translation and AI chat. In Uyghur it is called سۈنئىي ئىدراك.",
          },
          {
            question: "What does سۈنئىي ئىدراك mean?",
            answer:
              "سۈنئىي ئىدراك (sün'iy idrak) is the Uyghur term for artificial intelligence (AI): سۈنئىي means artificial, and ئىدراك means perception or understanding. The term سۈنئىي ئەقىل is also used with the same meaning.",
          },
          {
            question: "Which Uyghur AI tools does Idirak offer?",
            answer: `This page lists ${toolCount} Uyghur AI tools covering speech to text, text to speech, OCR, translation, spell checking, AI search and assistants. Each tool has its own details page.`,
          },
          {
            question: "Can AI read Uyghur text in images?",
            answer:
              "Yes. The OCR Scanner extracts Uyghur text from images, and AI OCR extracts text from images and PDFs in more than 18 languages, including Uyghur.",
          },
          {
            question: "Where can I learn about AI in Uyghur?",
            answer: `Idirak publishes ${aiArticleCount} Uyghur-language articles about AI, including a Uyghur AI terminology glossary and guides to speech AI, OCR, prompt engineering and large language models (LLMs).`,
          },
        ],
      };
}

export function hubMetadata(language: HubLanguage): Metadata {
  const { title, description } = getHubCopy(language);
  const url = hubUrl(language);
  const image = {
    url: absoluteUrl("/og-image.png"),
    width: 1200,
    height: 630,
    alt: language === "uy" ? "ئىدراك — ئۇيغۇرچە سۈنئىي ئىدراك" : "Idirak — Uyghur AI",
  };

  return {
    title,
    description,
    alternates: {
      canonical: url,
      languages: {
        en: hubUrl("en"),
        ug: hubUrl("uy"),
        "x-default": hubUrl("uy"),
      },
    },
    openGraph: {
      type: "website",
      siteName: "Idirak",
      title: `${title} | Idirak`,
      description,
      url,
      locale: language === "uy" ? "ug_CN" : "en_US",
      alternateLocale: [language === "uy" ? "en_US" : "ug_CN"],
      images: [image],
    },
    twitter: {
      site: TWITTER_SITE,
      card: "summary_large_image",
      title: `${title} | Idirak`,
      description,
      images: [image.url],
    },
  };
}

export function hubJsonLd(language: HubLanguage) {
  const copy = getHubCopy(language);
  const url = hubUrl(language);
  const inLanguage = language === "uy" ? "ug" : "en";

  const page = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "@id": `${url}#webpage`,
    url,
    name: copy.title,
    description: copy.description,
    inLanguage,
    isPartOf: { "@id": WEBSITE_ID },
    publisher: { "@id": ORGANIZATION_ID },
    about: [
      {
        "@type": "Thing",
        name: "Artificial intelligence",
        alternateName: ["AI", "سۈنئىي ئىدراك", "سۈنئىي ئەقىل"],
        sameAs: "https://en.wikipedia.org/wiki/Artificial_intelligence",
      },
      {
        "@type": "Language",
        name: "Uyghur",
        alternateName: ["ئۇيغۇر تىلى", "Uighur"],
        sameAs: "https://en.wikipedia.org/wiki/Uyghur_language",
      },
    ],
    primaryImageOfPage: {
      "@type": "ImageObject",
      url: absoluteUrl("/og-image.png"),
    },
    breadcrumb: { "@id": `${url}#breadcrumb` },
    mainEntity: {
      "@type": "ItemList",
      numberOfItems: hubTools.length,
      itemListElement: hubTools.map((project, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: project.name[language],
        url: absoluteUrl(pagePathFor(project.directoryPath, language)),
      })),
    },
  };

  const breadcrumb = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "@id": `${url}#breadcrumb`,
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Idirak",
        item: DEFAULT_HOMEPAGE_URL,
      },
      { "@type": "ListItem", position: 2, name: copy.breadcrumb, item: url },
    ],
  };

  return [page, breadcrumb, faqPageJsonLd(url, copy.faq, inLanguage)];
}
