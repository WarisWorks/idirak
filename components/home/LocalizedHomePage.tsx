import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import Hero from "@/components/sections/Hero";
import Projects from "@/components/sections/Projects";
import LatestNews from "@/components/sections/LatestNews";
import WordOfTheDay from "@/components/sections/WordOfTheDay";
import Community from "@/components/sections/Community";
import SupportBand from "@/components/sections/SupportBand";
import LearningPath from "@/components/sections/LearningPath";
import Games from "@/components/sections/Games";
import ChromeExtensions from "@/components/sections/ChromeExtensions";
import Pricing from "@/components/sections/Pricing";
import Newsletter from "@/components/sections/Newsletter";
import HomeFaq from "@/components/sections/HomeFaq";
import { getHomeFaq } from "@/lib/home-faq";
import BackToTop from "@/components/ui/BackToTop";
import KeyboardShortcuts from "@/components/ui/KeyboardShortcuts";
import ServiceWorkerRegister from "@/components/ui/ServiceWorkerRegister";
import ButtonGradient from "@/components/svg/ButtonGradient";
import { tools } from "@/lib/constants";
import { getNewsPosts } from "@/lib/news";
import { glossaryWords, tokyoDay } from "@/lib/glossary-words";
import {
  IDIRAK_PUBLISHER,
  AUTHOR_NAME,
  AUTHOR_URL,
  DEFAULT_HOMEPAGE_URL,
  ORGANIZATION_SAME_AS,
  ORGANIZATION_ID,
  SITE_DESCRIPTION,
  SITE_DISAMBIGUATION,
  SITE_DOMAIN,
  SITE_NAME,
  SITE_SOCIALS,
  SITE_UYGHUR_NAME,
  SITE_WWW_URL,
  WEBSITE_ID,
  absoluteUrl,
  faqPageJsonLd,
  localizedHomeUrl,
  serializeJsonLd,
} from "@/lib/seo";

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": ORGANIZATION_ID,
  name: SITE_NAME,
  legalName: SITE_NAME,
  alternateName: [SITE_UYGHUR_NAME, "Uyghur AI", "Uyghur AI Platform"],
  description: SITE_DESCRIPTION,
  disambiguatingDescription: SITE_DISAMBIGUATION,
  url: IDIRAK_PUBLISHER.url,
  mainEntityOfPage: DEFAULT_HOMEPAGE_URL,
  identifier: [SITE_DOMAIN, SITE_WWW_URL],
  logo: {
    "@type": "ImageObject",
    url: absoluteUrl("/og-image.png"),
  },
  image: [absoluteUrl("/og-image.png")],
  knowsAbout: [
    "Uyghur AI",
    "سۈنئىي ئىدراك",
    "Artificial intelligence",
    "Uyghur language",
    "Natural language processing",
    "Speech recognition",
    "Text-to-speech",
    "Optical character recognition",
    "Machine translation",
  ],
  sameAs: ORGANIZATION_SAME_AS,
};

const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": WEBSITE_ID,
  name: SITE_NAME,
  alternateName: [SITE_UYGHUR_NAME, "Uyghur AI", "Uyghur AI Platform"],
  url: DEFAULT_HOMEPAGE_URL,
  description: SITE_DESCRIPTION,
  disambiguatingDescription: SITE_DISAMBIGUATION,
  inLanguage: ["ug", "en"],
  publisher: {
    "@id": ORGANIZATION_ID,
    ...IDIRAK_PUBLISHER,
  },
};

const createWebPageJsonLd = (pageUrl: string, locale: "en" | "ug") => ({
  "@context": "https://schema.org",
  "@type": "WebPage",
  "@id": `${pageUrl}#webpage`,
  name: SITE_NAME,
  url: pageUrl,
  description: SITE_DESCRIPTION,
  inLanguage: locale,
  isPartOf: {
    "@id": WEBSITE_ID,
  },
  about: {
    "@id": ORGANIZATION_ID,
  },
  primaryImageOfPage: {
    "@type": "ImageObject",
    url: absoluteUrl("/og-image.png"),
  },
});

// Person schema for the creator
const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  "@id": `${AUTHOR_URL}/#person`,
  name: AUTHOR_NAME,
  url: AUTHOR_URL,
  sameAs: SITE_SOCIALS,
  jobTitle: "Full-Stack Developer & AI Specialist",
  worksFor: {
    "@id": ORGANIZATION_ID,
  },
};

// BreadcrumbList schema for homepage
const createBreadcrumbJsonLd = (pageUrl: string) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    {
      "@type": "ListItem",
      position: 1,
      name: "Idirak",
      item: pageUrl,
    },
  ],
});

export default function LocalizedHomePage({
  locale,
}: {
  locale: "en" | "ug";
}) {
  const pageUrl = localizedHomeUrl(locale);
  const webPageJsonLd = createWebPageJsonLd(pageUrl, locale);
  const localizedFaqPageJsonLd = faqPageJsonLd(
    pageUrl,
    getHomeFaq(locale === "ug" ? "uy" : "en", tools.length),
    locale,
  );
  const breadcrumbJsonLd = createBreadcrumbJsonLd(pageUrl);
  // Only what the strip shows crosses to the client; bodies stay here.
  const latestNews = getNewsPosts()
    .slice(0, 6)
    .map(({ slug, title, titleEn, date, category, summary, summaryEn }) => ({
      slug,
      title,
      titleEn,
      date,
      category,
      summary,
      summaryEn,
    }));

  return (
    <>
      <ButtonGradient />
      <BackToTop />
      <KeyboardShortcuts />
      <ServiceWorkerRegister />

      {/* JSON-LD Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(organizationJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(websiteJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(webPageJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(localizedFaqPageJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(personJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(breadcrumbJsonLd) }}
      />

      <div className="overflow-hidden">
        <Header />

        <main className="v2-home-main">
          {/* The family learning path first, then six tools to start with,
              what is new, the flagship projects, games and extensions, and last the ways
              to talk back and keep in touch. The longer explanatory sections
              live on /platform. */}
          <Hero />
          <LearningPath />
          <Projects />
          <LatestNews posts={latestNews} />
          <WordOfTheDay words={glossaryWords} buildDay={tokyoDay()} />
          <Pricing />
          <Games />
          <ChromeExtensions />
          <Community />
          <SupportBand projectCount={tools.length} />
          <HomeFaq projectCount={tools.length} />
          <Newsletter projectCount={tools.length} />
        </main>

        <Footer />
      </div>
    </>
  );
}
