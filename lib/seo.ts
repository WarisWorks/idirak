import type { Metadata } from "next";

export const SITE_NAME = "Idirak";
export const SITE_UYGHUR_NAME = "ئىدراك";
export const SITE_DOMAIN = "idirak.com";
export const CANONICAL_SITE_ORIGIN = "https://www.idirak.com";
export const SITE_HOST = CANONICAL_SITE_ORIGIN.replace("https://", "");
export const SITE_URL = CANONICAL_SITE_ORIGIN;
export const SITE_WWW_URL = SITE_URL;
export const TWITTER_SITE = "@UyghurAI";
export const IDIRAK_PUBLISHER = {
  "@type": "Organization",
  name: SITE_NAME,
  url: `${SITE_URL}/`,
  sameAs: ["https://www.wikidata.org/wiki/Q142307546"],
};

export function breadcrumbJsonLd(items: readonly { name: string; item: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      ...item,
    })),
  };
}

export const DEFAULT_LOCALE = "ug";
export const DEFAULT_HOMEPAGE_URL = `${SITE_URL}/${DEFAULT_LOCALE}`;
export const ORGANIZATION_ID = `${DEFAULT_HOMEPAGE_URL}#organization`;
export const WEBSITE_ID = `${DEFAULT_HOMEPAGE_URL}#website`;
export const HOMEPAGE_ID = `${DEFAULT_HOMEPAGE_URL}#webpage`;

export const SITE_TITLE = "Idirak | Uyghur AI Platform | ئىدراك";
export const SITE_DESCRIPTION =
  "Idirak (ئىدراك) is the official Uyghur AI platform at idirak.com: chat, translation, voice recognition, OCR, education and AI tools for the Uyghur language.";
export const SITE_DISAMBIGUATION =
  "Idirak is the official Uyghur AI platform at idirak.com and is distinct from other similarly named domains, including idrak.com.";
// Single source of truth for the brand's official social profiles. The footer
// and `socials` list read from here so they cannot drift apart on host or
// spelling (x.com vs twitter.com, instagram.com vs www.instagram.com).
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

// Organization identity can include official profiles that are not represented
// in the visitor-facing social footer. Keep the social links first so existing
// schema consumers retain their stable ordering.
export const ORGANIZATION_SAME_AS: string[] = [
  ...SITE_SOCIALS,
  "https://github.com/WarisWorks",
  "https://huggingface.co/UyghurAI",
  "https://www.wikidata.org/wiki/Q142307546",
];

// Author information
export const AUTHOR_NAME = "Waris Ruzi";
export const AUTHOR_URL = "https://warisruzi.com";

export function absoluteUrl(path = "/") {
  return new URL(path, SITE_URL).toString();
}

/**
 * Canonical and hreflang for a page with an English address (lib/i18n/routes):
 * each version is canonical for itself, and Uyghur is the x-default.
 */
export function languagePairAlternates(path: `/${string}`, locale: string) {
  const ug = absoluteUrl(path);
  const en = absoluteUrl(`/en${path}`);
  return {
    canonical: locale === "en" ? en : ug,
    languages: { ug, en, "x-default": ug },
  };
}

export function localizedHomeUrl(locale: "en" | "ug") {
  return `${SITE_URL}/${locale}`;
}

/** Nested metadata is replaced by Next.js, so each page supplies a complete share card. */
export function pageSocialMetadata(
  title: string,
  description: string,
  path: string,
): Pick<Metadata, "openGraph" | "twitter"> {
  const image = absoluteUrl("/og-image.png");
  return {
    openGraph: {
      type: "website",
      title,
      description,
      url: absoluteUrl(path),
      siteName: SITE_NAME,
      images: [{ url: image, width: 1200, height: 630, alt: title }],
    },
    twitter: {
      card: "summary_large_image",
      site: TWITTER_SITE,
      creator: "@uyghurai",
      title,
      description,
      images: [image],
    },
  };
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
