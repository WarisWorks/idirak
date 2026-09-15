import type { Metadata } from "next";
import AboutPageView from "@/components/about/AboutPageView";
import {
  DEFAULT_HOMEPAGE_URL,
  ORGANIZATION_ID,
  SITE_NAME,
  WEBSITE_ID,
  absoluteUrl,
  serializeJsonLd,
} from "@/lib/seo";

const pageUrl = absoluteUrl("/about");
const pageTitle = "About Idirak | Uyghur Technology, AI & Digital Learning";
const pageDescription =
  "Learn about Idirak, an independent digital platform creating AI, language, education, and cultural technology tools for the global Uyghur community.";

export const metadata: Metadata = {
  title: { absolute: pageTitle },
  description: pageDescription,
  alternates: { canonical: pageUrl },
  openGraph: {
    type: "website",
    title: pageTitle,
    description: pageDescription,
    url: pageUrl,
    siteName: SITE_NAME,
    images: [
      {
        url: absoluteUrl("/og-image.png"),
        width: 1200,
        height: 630,
        alt: "Idirak — Uyghur technology, AI, and digital learning",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: pageTitle,
    description: pageDescription,
    images: [absoluteUrl("/og-image.png")],
  },
};

const aboutPageJsonLd = {
  "@context": "https://schema.org",
  "@type": "AboutPage",
  "@id": `${pageUrl}#about-page`,
  name: pageTitle,
  url: pageUrl,
  description: pageDescription,
  inLanguage: ["ug", "en"],
  isPartOf: { "@id": WEBSITE_ID },
  about: { "@id": ORGANIZATION_ID },
  mainEntity: { "@id": ORGANIZATION_ID },
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    {
      "@type": "ListItem",
      position: 1,
      name: SITE_NAME,
      item: DEFAULT_HOMEPAGE_URL,
    },
    {
      "@type": "ListItem",
      position: 2,
      name: "About Idirak",
      item: pageUrl,
    },
  ],
};

export default function AboutPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(aboutPageJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(breadcrumbJsonLd) }}
      />
      <AboutPageView />
    </>
  );
}
