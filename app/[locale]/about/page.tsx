import articles from "@/public/articles/index.json";
import type { Metadata } from "next";
import AboutPageView from "@/components/about/AboutPageView";
import {
  TWITTER_SITE,
  DEFAULT_HOMEPAGE_URL,
  ORGANIZATION_ID,
  SITE_NAME,
  WEBSITE_ID,
  absoluteUrl,
  languagePairAlternates,
  serializeJsonLd,
} from "@/lib/seo";

const pageUrl = absoluteUrl("/about");
const pageTitle = "About Idirak | Uyghur Technology, AI & Digital Learning";
const pageDescription =
  "Learn about Idirak, an independent digital platform creating AI, language, education, and cultural technology tools for the global Uyghur community.";

const pageTitleUy = "ئىدراك ھەققىدە — ئۇيغۇرچە تېخنىكا، AI ۋە رەقەملىك ئۆگىنىش";
const pageDescriptionUy =
  "ئىدراك — دۇنيادىكى ئۇيغۇر جامائىتى ئۈچۈن AI، تىل، مائارىپ ۋە مەدەنىيەت قوراللىرىنى ياسايدىغان مۇستەقىل رەقەملىك سۇپا.";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const isEn = locale === "en";
  const title = isEn ? pageTitle : pageTitleUy;
  const description = isEn ? pageDescription : pageDescriptionUy;
  const alternates = languagePairAlternates("/about", locale);
  return {
    title: { absolute: title },
    description,
    alternates,
    openGraph: {
      type: "website",
      title,
      description,
      url: alternates.canonical,
      siteName: SITE_NAME,
      locale: isEn ? "en_US" : "ug_CN",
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
      site: TWITTER_SITE,
      card: "summary_large_image",
      title,
      description,
      images: [absoluteUrl("/og-image.png")],
    },
  };
}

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
      <AboutPageView articleCount={articles.length} />
    </>
  );
}
