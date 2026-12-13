"use client";

import Image from "next/image";
import CardFrame from "@/components/ui/CardFrame";
import { ArrowUpRight } from "@/components/ui/SpriteIcon";
import { getProjectShot } from "@/lib/project-health";
import { projectRegistry } from "@/lib/project-registry";
import { useLanguage } from "@/lib/i18n/context";
import styles from "./Pricing.module.css";

// Curated entry points; names, icons, and destinations come from the registry.
const coreProjects = [
  {
    id: 68,
    purpose: { uy: "ھۆججەتلەر", en: "Documents" },
    description: {
      uy: "رەسىم ۋە PDF دىن ئۇيغۇرچە تېكىستنى ئاجرىتىڭ. قايتا يېزىشنىڭ ھاجىتى يوق.",
      en: "Turn images and PDFs into editable text, including Uyghur. Skip the retyping.",
    },
  },
  {
    id: 52,
    purpose: { uy: "ئاۋاز", en: "Speech" },
    description: {
      uy: "ئۇيغۇرچە يازمىلىرىڭىزنى سۈنئىي ئىدراك ئارقىلىق تەبىئىي ئاۋازغا ئايلاندۇرۇڭ.",
      en: "Give your Uyghur writing a voice. Turn text into natural speech with AI.",
    },
  },
  {
    id: 81,
    purpose: { uy: "تور بەت قۇرۇش", en: "Websites" },
    description: {
      uy: "AI ۋە تەييار قېلىپلار بىلەن ئۇيغۇرچە تور بەت قۇرۇپ، نەتىجىسىنى جانلىق كۆرۈڭ.",
      en: "Bring a Uyghur website to life with AI, ready-made templates, and live previews.",
    },
  },
  {
    id: 71,
    purpose: { uy: "AI ئىش ئېقىمى", en: "AI workflows" },
    description: {
      uy: "AI ئاگېنتلىرىنى سۆرەپ قويۇپ، ئۆزئارا ئۇلاڭ ۋە ئۆزىڭىزنىڭ ئىش ئېقىمىنى قۇرۇڭ.",
      en: "Arrange and connect AI agents to build a workflow for the tasks you want to automate.",
    },
  },
].map((entry) => {
  const project = projectRegistry.find((project) => project.id === entry.id);
  if (!project) throw new Error(`Missing core project: ${entry.id}`);
  return { ...entry, project };
});

const listCopy = {
  uy: { open: "تۈرنى ئېچىش", newTab: "يېڭى بەتكۈچتە ئېچىلىدۇ" },
  en: { open: "Open project", newTab: "opens in a new tab" },
} as const;

export default function PricingList() {
  const { language } = useLanguage();
  const copy = listCopy[language];

  return (
    <div className={styles.cardGrid}>
      {coreProjects.map(({ project, purpose, description }) => {
        const Icon = project.icon;
        const shot = getProjectShot(project.slug);

        return (
          <a
            key={project.id}
            href={project.canonicalUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.card}
          >
            <CardFrame />
            <div className={styles.preview} aria-hidden="true">
              <div className={styles.browserFrame}>
                <div className={styles.browserBar} dir="ltr">
                  <span className={styles.browserDots}><i /><i /><i /></span>
                  <span>{new URL(project.canonicalUrl).hostname}</span>
                </div>
                {shot ? (
                  <Image
                    src={shot}
                    alt=""
                    width={640}
                    height={400}
                    sizes="(min-width: 1280px) 280px, (min-width: 640px) 45vw, 90vw"
                    className={styles.screenshot}
                  />
                ) : (
                  <div className={styles.previewFallback}><Icon /></div>
                )}
              </div>
            </div>

            <div className={styles.cardBody}>
              <div className={styles.cardMeta}>
                <span className={styles.icon}><Icon aria-hidden="true" /></span>
                <span className={styles.purpose}>{purpose[language]}</span>
              </div>
              <h3>{project.name[language]}</h3>
              <p>{description[language]}</p>
              <span className={styles.cardCta}>
                {copy.open}
                <span className="sr-only"> ({copy.newTab})</span>
                <ArrowUpRight aria-hidden="true" />
              </span>
            </div>
          </a>
        );
      })}
    </div>
  );
}
