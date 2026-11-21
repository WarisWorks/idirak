import type { Metadata } from "next";
import { languagePairAlternates, pageSocialMetadata } from "@/lib/seo";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import BackToTop from "@/components/ui/BackToTop";
import ButtonGradient from "@/components/svg/ButtonGradient";
import PlatformIntro from "@/components/platform/PlatformIntro";
import AIEcosystem from "@/components/sections/AIEcosystem";
import Benefits from "@/components/sections/Benefits";
import Collaboration from "@/components/sections/Collaboration";
import Services from "@/components/sections/Services";
import AIVideos from "@/components/sections/AIVideos";
import AIModels from "@/components/sections/AIModels";
import Roadmap from "@/components/sections/Roadmap";

const TITLE = "The Idirak Platform — Ecosystem, Models and How It Works";
const DESCRIPTION =
  "How the Idirak Uyghur AI platform fits together: the ecosystem, featured products, AI models, demo videos and the steps to get started.";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  return {
    title: TITLE,
    description: DESCRIPTION,
    alternates: languagePairAlternates("/platform", locale),
    ...pageSocialMetadata(TITLE, DESCRIPTION, locale === "en" ? "/en/platform" : "/platform"),
  };
}

/**
 * The explanatory sections that used to trail the homepage. They moved here so
 * the homepage stays short enough to reach the tools, the news and the
 * newsletter on a phone, while everything they say is still one link away.
 */
export default function PlatformPage() {
  return (
    <>
      <ButtonGradient />
      <BackToTop />
      <div className="overflow-hidden">
        <Header />
        <main>
          <PlatformIntro />
          <AIEcosystem />
          <Benefits />
          <Collaboration />
          <Services />
          <div id="research">
            <AIVideos />
          </div>
          <AIModels />
          <Roadmap />
        </main>
        <Footer />
      </div>
    </>
  );
}
