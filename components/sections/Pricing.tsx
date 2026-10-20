"use client";

import { ArrowUpRight, Sparkles } from "@/components/ui/SpriteIcon";
import { useLanguage } from "@/lib/i18n/context";
import PricingList from "./PricingList";
import styles from "./Pricing.module.css";

const sectionCopy = {
  uy: {
    tag: "ئاساسلىق تۈرلەر",
    title: "ئۇيغۇرچە ئىشلىرىڭىزنى مۇشۇ يەردىن باشلاڭ.",
    text: "ھۆججەتتىن تېكىست ئېلىڭ، يازمىنى ئاۋازغا ئايلاندۇرۇڭ، تور بەت ياكى AI ئىش ئېقىمى قۇرۇڭ.",
    footer: "كېيىنكى ئىدىيەڭىز ئۈچۈن مۇۋاپىق قورالنى تېپىڭ.",
    all: "بارلىق قوراللارنى كۆرۈش",
  },
  en: {
    tag: "Core projects",
    title: "Start here. Make more in Uyghur.",
    text: "Read documents, give words a voice, build a website, or create an AI workflow. Four ways to put Idirak to work.",
    footer: "Find the right tool for your next idea.",
    all: "Explore all tools",
  },
} as const;

export default function Pricing() {
  const { language, dir } = useLanguage();
  const copy = sectionCopy[language];

  return (
    <section id="integrations" className={styles.section} dir={dir} aria-labelledby="core-projects-title">
      <div className="v2-atlas-field" aria-hidden="true" />
      <div className="container relative z-10">
        <header className={styles.heading}>
          <span className="v2-eyebrow">
            <Sparkles aria-hidden="true" className="h-4 w-4" />
            {copy.tag}
          </span>
          <h2 id="core-projects-title" className="v2-section-title mx-auto mt-6">{copy.title}</h2>
          <p className="v2-section-copy mx-auto mt-5">{copy.text}</p>
        </header>

        <PricingList />

        <div className={styles.footer}>
          <p>{copy.footer}</p>
          <a href="#products" className="v2-secondary-button">
            {copy.all}
            <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
          </a>
        </div>
      </div>
    </section>
  );
}
