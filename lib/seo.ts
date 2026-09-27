export const SITE_NAME = "Idirak";
export const SITE_UYGHUR_NAME = "ئىدراك";
export const SITE_DOMAIN = "idirak.com";
export const CANONICAL_SITE_ORIGIN = "https://www.idirak.com";
export const SITE_HOST = CANONICAL_SITE_ORIGIN.replace("https://", "");
export const SITE_URL = CANONICAL_SITE_ORIGIN;
export const SITE_WWW_URL = SITE_URL;
export const DEFAULT_LOCALE = "ug";
export const DEFAULT_HOMEPAGE_URL = `${SITE_URL}/${DEFAULT_LOCALE}`;
export const ORGANIZATION_ID = `${DEFAULT_HOMEPAGE_URL}#organization`;
export const WEBSITE_ID = `${DEFAULT_HOMEPAGE_URL}#website`;
export const HOMEPAGE_ID = `${DEFAULT_HOMEPAGE_URL}#webpage`;

export const SITE_TITLE = "Idirak | Uyghur AI Platform | ئىدراك";
export const SITE_DESCRIPTION =
  "Idirak (ئىدراك) is the official Uyghur AI platform at idirak.com, offering chat, translation, voice recognition, OCR, education, and AI tools for the Uyghur language community.";
export const SITE_DISAMBIGUATION =
  "Idirak is the official Uyghur AI platform at idirak.com and is distinct from other similarly named domains, including idrak.com.";
export const SITE_KEYWORDS = [
  // Brand keywords
  "Idirak",
  "idirak.com",
  "www.idirak.com",
  "what is idirak",
  "Waris Ruzi",
  // Uyghur (Arabic script) - primary
  "ئىدراك",
  "سۈنئىي ئىدراك",
  "ئۇيغۇرچە AI",
  "ئۇيغۇر تىلى",
  "ئۇيغۇرچە تەرجىمە",
  "ئۇيغۇرچە ئاۋاز تونۇش",
  "ئۇيغۇرچە OCR",
  "ئۇيغۇرچە پاراڭ",
  "ئۇيغۇرچە سۆزلۈك",
  "ئۇيغۇرچە ئۆگىنىش",
  "ئۇيغۇرچە تېكىست-ئاۋاز",
  "ئۇيغۇر سۈنئىي ئەقىل",
  // English - high-intent
  "Uyghur AI",
  "Uighur AI",
  "Uyghur AI platform",
  "official Idirak website",
  "Uyghur language AI",
  "Uyghur translator",
  "Uyghur OCR",
  "Uyghur text to speech",
  "Uyghur speech recognition",
  "Uyghur chatbot",
  "Uyghur dictionary",
  "Uyghur dictionary online",
  "Uyghur learning platform",
  "Uyghur language preservation",
  "Uyghur language tools",
  "East Turkestan AI",
  "Turkic AI",
  "Turkic AI tools",
  "Central Asian AI",
  "low-resource language AI",
  // Latin Uyghur - diaspora
  "Uyghurche AI",
  "sun'iy idrak",
  "Uyghurche terjime",
  "Uyghurche awaz",
  "Uyghurche oqush",
  // Japanese
  "ウイグル語AI",
  "ウイグル翻訳",
  "ウイグル語OCR",
  "イドラク",
];
// Single source of truth for the brand's official profiles. The footer, the
// `socials` list and the schema.org `sameAs` array all read from here so the
// three can never drift apart on host or spelling (x.com vs twitter.com,
// instagram.com vs www.instagram.com).
export const SOCIAL_PROFILES = {
  x: "https://x.com/uyghurai",
  instagram: "https://www.instagram.com/uyghurai",
  youtube: "https://www.youtube.com/@UyghurAI",
  koFi: "https://ko-fi.com/uyghurAI",
} as const;

export const SITE_SOCIALS: string[] = [
  SOCIAL_PROFILES.x,
  SOCIAL_PROFILES.instagram,
  SOCIAL_PROFILES.youtube,
  SOCIAL_PROFILES.koFi,
];

// Author information
export const AUTHOR_NAME = "Waris Ruzi";
export const AUTHOR_URL = "https://warisruzi.com";

export function absoluteUrl(path = "/") {
  return new URL(path, SITE_URL).toString();
}

export function localizedHomeUrl(locale: "en" | "ug") {
  return `${SITE_URL}/${locale}`;
}

export function serializeJsonLd(data: unknown) {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}

/**
 * Builds a FAQPage node for a page that already renders these questions.
 *
 * Articles and tool pages both publish FAQ markup, and both must publish it the
 * same way, so the shape lives here rather than being written out twice. Callers
 * pass only what the reader can see on the page: FAQ structured data that is not
 * visible on the page is a rich-result violation, not a shortcut.
 *
 * Returns null for an empty list so a caller can render it conditionally.
 */
export function faqPageJsonLd(
  url: string,
  entries: readonly { question: string; answer: string }[],
  language: "ug" | "en" = "ug",
) {
  if (!entries.length) return null;

  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    inLanguage: language,
    url,
    mainEntity: entries.map((entry) => ({
      "@type": "Question",
      name: entry.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: entry.answer,
      },
    })),
  };
}
