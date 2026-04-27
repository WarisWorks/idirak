import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import Hero from "@/components/sections/Hero";
import Benefits from "@/components/sections/Benefits";
import Collaboration from "@/components/sections/Collaboration";
import Services from "@/components/sections/Services";
import AIVideos from "@/components/sections/AIVideos";
import Projects from "@/components/sections/Projects";
import ChromeExtensions from "@/components/sections/ChromeExtensions";
import Pricing from "@/components/sections/Pricing";
import Roadmap from "@/components/sections/Roadmap";
import Stats from "@/components/sections/Stats";
import Testimonials from "@/components/sections/Testimonials";
import Newsletter from "@/components/sections/Newsletter";
import MouseLight from "@/components/ui/MouseLight";
import BackToTop from "@/components/ui/BackToTop";
import KeyboardShortcuts from "@/components/ui/KeyboardShortcuts";
import ServiceWorkerRegister from "@/components/ui/ServiceWorkerRegister";
import ButtonGradient from "@/components/svg/ButtonGradient";
import { tools } from "@/lib/constants";
import {
  HOMEPAGE_ID,
  ORGANIZATION_ID,
  SITE_DESCRIPTION,
  SITE_DISAMBIGUATION,
  SITE_DOMAIN,
  SITE_NAME,
  SITE_SOCIALS,
  SITE_UYGHUR_NAME,
  SITE_URL,
  SITE_WWW_URL,
  WEBSITE_ID,
  absoluteUrl,
  serializeJsonLd,
} from "@/lib/seo";

// JSON-LD Structured Data
const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": ORGANIZATION_ID,
  name: SITE_NAME,
  legalName: SITE_NAME,
  alternateName: [SITE_UYGHUR_NAME, "Uyghur AI", "Uyghur AI Platform"],
  description: SITE_DESCRIPTION,
  disambiguatingDescription: SITE_DISAMBIGUATION,
  url: SITE_URL,
  mainEntityOfPage: SITE_URL,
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
  url: SITE_URL,
  description: SITE_DESCRIPTION,
  disambiguatingDescription: SITE_DISAMBIGUATION,
  inLanguage: ["ug", "en"],
  publisher: {
    "@id": ORGANIZATION_ID,
  },
};

const webPageJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  "@id": HOMEPAGE_ID,
  name: SITE_NAME,
  url: SITE_URL,
  description: SITE_DESCRIPTION,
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
};

const collectionPageJsonLd = {
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  "@id": `${SITE_URL}/#tool-collection`,
  name: "Idirak AI Tools",
  description: "Collection of Uyghur AI tools and services",
  url: SITE_URL,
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
      },
    })),
  },
};

export default function HomePage() {
  return (
    <>
      {/* Hidden form for Netlify Forms detection */}
      <form name="newsletter" data-netlify="true" netlify-honeypot="bot-field" hidden>
        <input type="email" name="email" />
        <input name="bot-field" />
      </form>

      <ButtonGradient />
      <MouseLight />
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

      <div className="pt-[4.75rem] lg:pt-[5.25rem] overflow-hidden">
        <Header />

        <main>
          <Hero />
          <Benefits />
          <Stats />
          <Collaboration />
          <Services />
          <AIVideos />
          <Projects />
          <ChromeExtensions />
          <Pricing />
          <Roadmap />
          <Testimonials />
          <Newsletter />
        </main>

        <Footer />
      </div>
    </>
  );
}
