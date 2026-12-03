import type { Metadata } from "next";
import { projectRegistry, type ProjectRecord } from "./project-registry";
import { LEARN_HUB_PATHS, pagePathFor } from "./i18n/routes";
import { LEARNING_STAGES } from "./learning-path";
import {
  TWITTER_SITE,
  DEFAULT_HOMEPAGE_URL,
  ORGANIZATION_ID,
  WEBSITE_ID,
  absoluteUrl,
  faqPageJsonLd,
} from "./seo";

/**
 * The Uyghur learning hub: one page per language, answering "learn Uyghur" in
 * English at /learn-uyghur and "ئۇيغۇرچە ئۆگىنىش" in Uyghur at
 * /uyghurche-oginish.
 *
 * Both pages render from this module so they stay true translations of each
 * other. Tool names and descriptions come from the catalogue, and the four
 * steps come from the homepage learning path, so neither can drift.
 */

export type LearnLanguage = "uy" | "en";
type Bilingual = Readonly<Record<LearnLanguage, string>>;

export { LEARN_HUB_PATHS };

/** Tools grouped by who uses them, which is how a parent or learner searches. */
const LEARN_GROUPS: readonly {
  key: string;
  title: Bilingual;
  summary: Bilingual;
  toolIds: readonly number[];
}[] = [
  {
    key: "children",
    title: { uy: "كىچىك بالىلار ئۈچۈن", en: "For young children" },
    summary: {
      uy: "ئويۇن، ھەرپ يېزىش، چۆچەك ۋە ئۇخلاش ئالدىدا ئوقۇيدىغان كىتابلار ئارقىلىق ئانا تىل بىلەن تونۇشۇش.",
      en: "Meet the mother tongue through games, letter tracing, folk tales and bedtime books.",
    },
    toolIds: [63, 5, 72, 90, 19, 34],
  },
  {
    key: "lessons",
    title: { uy: "سىستېمىلىق دەرس ۋە سۆزلەر", en: "Lessons and words" },
    summary: {
      uy: "رەسىم ۋە ئاۋاز ئارقىلىق يېڭى سۆزلەرنى ئۆگىنىڭ، مەنىسىنى لۇغەتتىن ئىزدەڭ ۋە ئۇيغۇرچە خەت بېسىشنى مەشىق قىلىڭ.",
      en: "Learn new words with pictures and audio, look up their meanings in Lughet, and practise typing in Uyghur.",
    },
    toolIds: [31, 36, 100, 7],
  },
  {
    key: "practice",
    title: { uy: "ئوقۇش، ئاڭلاش ۋە يېزىش مەشىقى", en: "Read, listen and write" },
    summary: {
      uy: "تەلەپپۇزنى ئاڭلاڭ، ئىملانى تەكشۈرۈڭ، ئۇيغۇرچە سۆزلىشىشنى مەشىق قىلىڭ.",
      en: "Hear pronunciation, check spelling and practise conversation in Uyghur.",
    },
    toolIds: [103, 52, 85, 28],
  },
];

/** Only tools a visitor can open appear; beta tools carry a label. */
const LISTED_STATUSES: ReadonlySet<ProjectRecord["status"]> = new Set([
  "active",
  "beta",
]);

function requireProject(id: number) {
  const project = projectRegistry.find((entry) => entry.id === id);
  if (!project) throw new Error(`The learning hub lists unknown tool ${id}`);
  return project;
}

export const learnGroups = LEARN_GROUPS.map((group) => ({
  ...group,
  tools: group.toolIds
    .map(requireProject)
    .filter((project) => LISTED_STATUSES.has(project.status)),
})).filter((group) => group.tools.length > 0);

export const learnTools = learnGroups.flatMap((group) => group.tools);

/** The homepage path's four stages, resolved to their catalogue tools. */
export const learnSteps = LEARNING_STAGES.map((stage) => ({
  stage,
  project: requireProject(stage.toolId),
}));

export function learnUrl(language: LearnLanguage) {
  return absoluteUrl(LEARN_HUB_PATHS[language]);
}

export function getLearnCopy(language: LearnLanguage) {
  const toolCount = learnTools.length;

  return language === "uy"
    ? {
        title: "ئۇيغۇرچە ئۆگىنىش — بالىلار ۋە چوڭلار ئۈچۈن",
        description: `بالىلار ۋە چوڭلار ئۈچۈن ئۇيغۇر تىلى ۋە ئېلىپبە ئۆگىنىش قوراللىرى: ئويۇن، ھەرپ يېزىش، دەرس، چۆچەك، كىتاب ۋە AI پاراڭ. ${toolCount} قورال بىر يەردە.`,
        breadcrumb: "ئۇيغۇرچە ئۆگىنىش",
        heading: "ئۇيغۇرچە ئۆگىنىش",
        subheading: "بالىلار، ئائىلىلەر ۋە يېڭى ئۆگەنگۈچىلەر ئۈچۈن — Learn Uyghur",
        lead: `قەيەردە ياشىشىڭىزدىن قەتئىينەزەر، بالىڭىزغا ياكى ئۆزىڭىزگە ئۇيغۇر تىلى ۋە ئۇيغۇر ئەرەب يېزىقىنى ئۆگىتىڭ. ئىدراك ئويۇندىن سۆزلىشىشكىچە بولغان ${toolCount} ئۆگىنىش قورالىنى بىر يەرگە توپلىدى.`,
        stepsHeading: "تۆت باسقۇچلۇق ئۆگىنىش يولى",
        step: "باسقۇچ",
        ages: (age: number) => `${age} ياشتىن يۇقىرى`,
        toolsHeading: "ياش ۋە ئېھتىياج بويىچە قوراللار",
        details: "تەپسىلاتى",
        open: "ئېچىش",
        beta: "سىناق",
        tipsHeading: "ئاتا-ئانىلار ئۈچۈن مەسلىھەت",
        tips: [
          "كۈنىگە 15 مىنۇت بولسىمۇ، ھەر كۈنى بىللە ئۆگىنىڭ. قىسقا ۋە دائىملىق ئۆگىنىش ئۇزۇن ۋە ئاز ئۆگىنىشتىن ياخشى.",
          "ئۆيدە ئۇيغۇرچە سۆزلىشىڭ. ئېكراندىكى ئۆگىنىش ئائىلىدىكى سۆزلىشىشنىڭ ئورنىنى باسالمايدۇ، ئۇنى تولۇقلايدۇ.",
          "بالا بىر باسقۇچنى ياخشى ئۆزلەشتۈرگەندە ئاندىن كېيىنكىسىگە ئۆتۈڭ. چوڭلار ھەر قانداق باسقۇچتىن باشلىيالايدۇ.",
        ],
        faqHeading: "كۆپ سورىلىدىغان سوئاللار",
        otherLanguage: "Read in English: Learn Uyghur",
        moreHeading: "تېخىمۇ كۆپ",
        more: {
          path: "باش بەتتىكى ئائىلە ئۆگىنىش يولى",
          education: "بارلىق مائارىپ قوراللىرى",
          home: "ئىدراك باش بېتى",
        },
        faq: [
          {
            question: "چەتئەلدە ياشايدىغان بالام ئۇيغۇرچىنى قانداق ئۆگىنىدۇ؟",
            answer:
              "ئويۇن بىلەن باشلاڭ، ئاندىن ھەرپلەرنى ئىز بويىچە يېزىڭ، كېيىن سىستېمىلىق دەرسكە ئۆتۈڭ. ئىدراكتىكى «ئويۇن ئىدراك»، «ئىزلاپ يېزىش» ۋە «ئۇيغۇر تىلى ئۆگىنىش» دەل مۇشۇ تەرتىپتە ئىشلىتىلىدۇ. ئەڭ مۇھىمى، ئۆيدە ئۇيغۇرچە سۆزلىشىڭ.",
          },
          {
            question: "بالا نەچچە ياشتىن ئۇيغۇرچە ئۆگىنىشنى باشلىسا بولىدۇ؟",
            answer:
              "ئويۇنلارنى تەخمىنەن 4 ياشتىن، ھەرپ يېزىشنى 5 ياشتىن، سىستېمىلىق دەرسلەرنى 7 ياشتىن باشلاشقا بولىدۇ. بۇ پەقەت تەۋسىيە، چوڭلارمۇ ھەر قانداق باسقۇچتىن باشلىيالايدۇ.",
          },
          {
            question: "ئۇيغۇرچىنى تۈركچە، ئىنگلىزچە ياكى ياپونچە ئارقىلىق ئۆگەنسەم بولامدۇ؟",
            answer:
              "بولىدۇ. «ئۇيغۇر تىلى ئۆگىنىش» (ogen.idirak.com) دەرسلىرى تۈركچە، ئىنگلىزچە، ياپونچە ۋە ئۇيغۇرچە چۈشەندۈرۈلىدۇ.",
          },
          {
            question: "ئۇيغۇر ئېلىپبەسىنى قانداق ئۆگىنىمەن؟",
            answer:
              "«ئېلىپبە» قورالىدا ھەرپلەرنى كۆرۈپ ۋە ئاڭلاپ تونۇڭ، «ئىزلاپ يېزىش» تا ھەر بىر ھەرپنى ئىز بويىچە يېزىپ مەشىق قىلىڭ. تەلەپپۇزنى «تېكىستنى ئاۋازغا» قورالىدا ئاڭلىيالايسىز.",
          },
          {
            question: "ئۇيغۇرچە سۆزلىشىشنى قانداق مەشىق قىلىمەن؟",
            answer:
              "«AI پاراڭ» (chat.idirak.com) ئۇيغۇرچە سۆزلىشىش مەشىقى ئۈچۈن ياسالغان. يازغانلىرىڭىزنى «ئىملا» قورالىدا تەكشۈرەلەيسىز.",
          },
        ],
      }
    : {
        title: "Learn Uyghur: Tools for Children and Adults",
        description: `Learn Uyghur and its alphabet: games, letter tracing, lessons in Turkish, English or Japanese, bedtime stories and AI conversation. ${toolCount} tools in one place.`,
        breadcrumb: "Learn Uyghur",
        heading: "Learn Uyghur",
        subheading: "For children, families and new learners — ئۇيغۇرچە ئۆگىنىش",
        lead: `Wherever you live, teach your children — or yourself — the Uyghur language and its Arabic-based script. Idirak (ئىدراك) gathers ${toolCount} learning tools, from first games to everyday conversation, in one place.`,
        stepsHeading: "A four-step learning path",
        step: "Step",
        ages: (age: number) => `Ages ${age}+`,
        toolsHeading: "Tools by age and need",
        details: "Details",
        open: "Open",
        beta: "Beta",
        tipsHeading: "Tips for parents",
        tips: [
          "Learn together every day, even for 15 minutes. Short, regular practice beats long, rare sessions.",
          "Speak Uyghur at home. Learning on a screen supports family conversation; it cannot replace it.",
          "Move to the next step once the current one feels easy. Adults can start at any step.",
        ],
        faqHeading: "Frequently asked questions",
        otherLanguage: "ئۇيغۇرچە نۇسخىسى: ئۇيغۇرچە ئۆگىنىش",
        moreHeading: "Learn more",
        more: {
          path: "Family learning path on the homepage",
          education: "All education tools",
          home: "Idirak homepage",
        },
        faq: [
          {
            question: "How can my child learn Uyghur while living abroad?",
            answer:
              "Start with games, then trace the letters, then move on to structured lessons. On Idirak, Oyun Idirak, Trace & Write and Learn Uyghur follow exactly that order. Most important of all, speak Uyghur at home.",
          },
          {
            question: "At what age can a child start learning Uyghur?",
            answer:
              "Games suit children from about 4, letter tracing from 5 and structured lessons from 7. These are suggestions; adults can start at any step.",
          },
          {
            question: "Can I learn Uyghur through Turkish, English or Japanese?",
            answer:
              "Yes. Learn Uyghur (ogen.idirak.com) explains its lessons in Turkish, English, Japanese and Uyghur.",
          },
          {
            question: "How do I learn the Uyghur alphabet?",
            answer:
              "Use Elipbe to see and hear each letter, then practise writing it in Trace & Write. You can hear pronunciation with Text to Speech.",
          },
          {
            question: "How can I practise speaking Uyghur?",
            answer:
              "AI Chat (chat.idirak.com) is built for conversation practice in Uyghur, and Imla checks the spelling of what you write.",
          },
        ],
      };
}

export function learnMetadata(language: LearnLanguage): Metadata {
  const { title, description } = getLearnCopy(language);
  const url = learnUrl(language);
  const image = {
    url: absoluteUrl("/og-image.png"),
    width: 1200,
    height: 630,
    alt: language === "uy" ? "ئىدراك — ئۇيغۇرچە ئۆگىنىش" : "Idirak — Learn Uyghur",
  };

  return {
    title,
    description,
    alternates: {
      canonical: url,
      languages: {
        en: learnUrl("en"),
        ug: learnUrl("uy"),
        "x-default": learnUrl("uy"),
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

export function learnJsonLd(language: LearnLanguage) {
  const copy = getLearnCopy(language);
  const url = learnUrl(language);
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
    about: {
      "@type": "Language",
      name: "Uyghur",
      alternateName: ["ئۇيغۇر تىلى", "Uighur"],
      sameAs: "https://en.wikipedia.org/wiki/Uyghur_language",
    },
    audience: [
      { "@type": "Audience", audienceType: language === "uy" ? "ئاتا-ئانىلار" : "Parents" },
      { "@type": "Audience", audienceType: language === "uy" ? "تىل ئۆگەنگۈچىلەر" : "Language learners" },
    ],
    primaryImageOfPage: {
      "@type": "ImageObject",
      url: absoluteUrl("/og-image.png"),
    },
    breadcrumb: { "@id": `${url}#breadcrumb` },
    mainEntity: {
      "@type": "ItemList",
      numberOfItems: learnTools.length,
      itemListElement: learnTools.map((project, index) => ({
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
