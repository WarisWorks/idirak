"use client";

import Link from "@/components/ui/SiteLink";
import { Grid2x2 } from "lucide-react";
import { ArrowUpRight, Sparkles } from "@/components/ui/SpriteIcon";
import { useLanguage } from "@/lib/i18n/context";
import styles from "./Roadmap.module.css";

const sectionCopy = {
  en: {
    tag: "Ready to get started?",
    title: "Your next idea starts here.",
    description: "Choose a tool and turn your words, documents, or ideas into something useful. Start small and make it yours.",
    stepsLabel: "Three simple steps",
    steps: [
      { title: "Choose your tool", text: "Find the right tool for what you want to do." },
      { title: "Bring your content", text: "Start with your text, image, or idea in the tool you choose." },
      { title: "Make it yours", text: "Review the result, refine it, and put it to work in your next project." },
    ],
    primary: "Open workspace",
    secondary: "Explore core projects",
  },
  uy: {
    tag: "باشلاشقا تەييارمۇسىز؟",
    title: "كېيىنكى ئىدىيەڭىزنى مۇشۇ يەردىن باشلاڭ.",
    description: "قورال تاللاپ، تېكىست، ھۆججەت ياكى ئىدىيەڭىزنى پايدىلىق نەتىجىگە ئايلاندۇرۇڭ. كىچىك بىر ئىشتىن باشلاڭ.",
    stepsLabel: "ئۈچ ئاددىي قەدەم",
    steps: [
      { title: "قورال تاللاڭ", text: "قىلماقچى بولغان ئىشىڭىزغا ماس قورالنى تېپىڭ." },
      { title: "مەزمۇنىڭىز بىلەن باشلاڭ", text: "تاللىغان قورالدا تېكىست، رەسىم ياكى ئىدىيەڭىز بىلەن باشلاڭ." },
      { title: "نەتىجىنى ئىشلىتىڭ", text: "نەتىجىنى تەكشۈرۈپ، ياخشىلاپ، كېيىنكى تۈرىڭىزدە ئىشلىتىڭ." },
    ],
    primary: "خىزمەت بوشلۇقىنى ئېچىش",
    secondary: "ئاساسلىق تۈرلەرنى كۆرۈش",
  },
} as const;

export default function Roadmap() {
  const { language, dir } = useLanguage();
  const copy = sectionCopy[language];

  return (
    <section id="roadmap" className={styles.section} dir={dir} aria-labelledby="getting-started-title">
      <div className="container">
        <div className={styles.panel}>
          <div className={styles.intro}>
            <span className="v2-eyebrow">
              <Sparkles aria-hidden="true" className="h-4 w-4" />
              {copy.tag}
            </span>
            <h2 id="getting-started-title" className={`v2-section-title ${styles.title}`}>{copy.title}</h2>
            <p className={styles.description}>{copy.description}</p>
            <div className={styles.actions}>
              <Link href="/workspace" className={`v2-primary-button ${styles.primary}`}>
                <Grid2x2 aria-hidden="true" className="h-4 w-4" />
                {copy.primary}
                <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
              </Link>
              <Link href="/tools" className={styles.secondary}>
                {copy.secondary}
                <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
              </Link>
            </div>
          </div>

          <div className={styles.guide}>
            <p id="getting-started-steps" className={styles.guideLabel}>{copy.stepsLabel}</p>
            <ol className={styles.steps} aria-labelledby="getting-started-steps">
              {copy.steps.map((step, index) => (
                <li key={index} className={styles.step}>
                  <span aria-hidden="true" className={styles.number} dir="ltr">0{index + 1}</span>
                  <div>
                    <h3>{step.title}</h3>
                    <p>{step.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
