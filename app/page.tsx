import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import Hero from "@/components/sections/Hero";
import Benefits from "@/components/sections/Benefits";
import Collaboration from "@/components/sections/Collaboration";
import Services from "@/components/sections/Services";
import AIVideos from "@/components/sections/AIVideos";
import Projects from "@/components/sections/Projects";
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

// JSON-LD Structured Data
const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Idirak",
  alternateName: ["ئىدراك", "Uyghur AI", "سۈنئىي ئىدراك"],
  keywords: ["ئىدراك", "سۈنئىي ئىدراك", "Uyghur AI", "Idirak"],
  description:
    "Idirak بولسا ئۇيغۇرچە سۈنئىي ئىدراك (AI) پلاتفورمىسى بولۇپ، تەرجىمە، ئاۋاز تونۇش، AI قوراللىرى ۋە ئۇيغۇرچە تېخنىكا مۇلازىمىتىنى تەمىنلەيدۇ.",
  url: "https://idirak.com/",
  logo: "https://idirak.com/og-image.svg",
  sameAs: [
    "https://twitter.com/uyghurai",
    "https://www.instagram.com/uyghurai",
  ],
};

const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "Idirak",
  alternateName: ["ئىدراك", "سۈنئىي ئىدراك", "Uyghur AI"],
  url: "https://idirak.com/",
  description:
    "Idirak بولسا ئۇيغۇرچە سۈنئىي ئىدراك (AI) پلاتفورمىسى بولۇپ، تەرجىمە، ئاۋاز تونۇش، AI قوراللىرى ۋە ئۇيغۇرچە تېخنىكا مۇلازىمىتىنى تەمىنلەيدۇ.",
  inLanguage: ["ug", "en"],
};

const collectionPageJsonLd = {
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  name: "Idirak AI Tools",
  description: "Collection of Uyghur AI tools and services",
  url: "https://idirak.com/",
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
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(collectionPageJsonLd) }}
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
