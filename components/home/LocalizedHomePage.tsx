import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import Hero from "@/components/sections/Hero";
import AIEcosystem from "@/components/sections/AIEcosystem";
import AIModels from "@/components/sections/AIModels";
import Benefits from "@/components/sections/Benefits";
import Collaboration from "@/components/sections/Collaboration";
import Services from "@/components/sections/Services";
import AIVideos from "@/components/sections/AIVideos";
import Projects from "@/components/sections/Projects";
import Games from "@/components/sections/Games";
import ChromeExtensions from "@/components/sections/ChromeExtensions";
import Pricing from "@/components/sections/Pricing";
import Roadmap from "@/components/sections/Roadmap";
import Stats from "@/components/sections/Stats";
import Testimonials from "@/components/sections/Testimonials";
import Newsletter from "@/components/sections/Newsletter";
import BackToTop from "@/components/ui/BackToTop";
import KeyboardShortcuts from "@/components/ui/KeyboardShortcuts";
import ServiceWorkerRegister from "@/components/ui/ServiceWorkerRegister";
import ButtonGradient from "@/components/svg/ButtonGradient";
import { tools } from "@/lib/constants";
import {
  AUTHOR_NAME,
  AUTHOR_URL,
  DEFAULT_HOMEPAGE_URL,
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
  url: DEFAULT_HOMEPAGE_URL,
  mainEntityOfPage: DEFAULT_HOMEPAGE_URL,
  identifier: [SITE_DOMAIN, SITE_WWW_URL],
  logo: {
    "@type": "ImageObject",
    url: absoluteUrl("/og-image.svg"),
  },
  image: [absoluteUrl("/og-image.svg")],
  knowsAbout: ["Uyghur AI", "translation", "voice recognition", "OCR", "AI tools"],
  sameAs: SITE_SOCIALS,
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
    url: absoluteUrl("/og-image.svg"),
  },
});

const createCollectionPageJsonLd = (
  pageUrl: string,
  locale: "en" | "ug",
) => ({
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  "@id": `${pageUrl}#tool-collection`,
  name: "Idirak AI Tools",
  description: "Collection of Uyghur AI tools and services",
  url: pageUrl,
  inLanguage: locale,
  isPartOf: {
    "@id": WEBSITE_ID,
  },
  about: {
    "@id": ORGANIZATION_ID,
  },
  mainEntity: {
    "@type": "ItemList",
    itemListElement: tools.slice(0, 10).map((tool, index) => ({
      "@type": "ListItem",
      position: index + 1,
      item: {
        "@type": "SoftwareApplication",
        name: tool.name.en,
        alternateName: tool.name.uy,
        description: tool.description.en,
        url: tool.url,
        applicationCategory: tool.category.label.en,
        operatingSystem: "Web browser",
        offers: {
          "@type": "Offer",
          price: "0",
          priceCurrency: "USD",
        },
      },
    })),
  },
});

// FAQPage schema for common questions
const faqPageJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "Idirak دېگەن نېمە؟",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Idirak (ئىدراك) بولسا ئۇيغۇرچە سۈنئىي ئىدراك پلاتفورمىسى بولۇپ، تەرجىمە، OCR، ئاۋاز تونۇش، تېكىست-ئاۋاز، سۈنئىي ئىدراك پاراڭ، رەسىم ھاسىل قىلىش قاتارلىق 60 دىن ئارتۇق ھەقسىز قورال تەمىنلەيدۇ.",
      },
    },
    {
      "@type": "Question",
      name: "What is Idirak?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Idirak (ئىدراك) is the official Uyghur AI platform offering 60+ free tools including translation, OCR, voice recognition (ASR), text-to-speech (TTS), AI chat, image generation, and educational resources for the Uyghur language community.",
      },
    },
    {
      "@type": "Question",
      name: "Is Idirak free to use?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes, all Idirak tools are completely free to use. Our mission is to preserve and promote the Uyghur language through accessible AI technology.",
      },
    },
    {
      "@type": "Question",
      name: "What languages does Idirak support?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Idirak primarily supports Uyghur (Arabic script), with translation capabilities to/from English, Chinese, Japanese, Turkish, and many other languages.",
      },
    },
    {
      "@type": "Question",
      name: "Who created Idirak?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Idirak was created by Waris Ruzi, a full-stack developer and AI specialist dedicated to Uyghur language technology.",
      },
    },
  ],
};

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
  const collectionPageJsonLd = createCollectionPageJsonLd(pageUrl, locale);
  const localizedFaqPageJsonLd = {
    ...faqPageJsonLd,
    "@id": `${pageUrl}#faq`,
    inLanguage: locale,
  };
  const breadcrumbJsonLd = createBreadcrumbJsonLd(pageUrl);

  return (
    <>
      {/* Hidden form for Netlify Forms detection */}
      <form name="newsletter" data-netlify="true" netlify-honeypot="bot-field" hidden>
        <input type="email" name="email" />
        <input name="bot-field" />
      </form>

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
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(collectionPageJsonLd) }}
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

        <main>
          <Hero />
          <AIEcosystem />
          <Benefits />
          <AIModels />
          <Stats />
          <Collaboration />
          <Services />
          <div id="research">
            <AIVideos />
          </div>
          <Projects />
          <Games />
          <ChromeExtensions />
          <Pricing />
          <Roadmap />
          <div id="community">
            <Testimonials />
            <Newsletter />
          </div>
        </main>

        <Footer />
      </div>
    </>
  );
}
