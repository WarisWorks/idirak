"use client";

import type { CSSProperties } from "react";
import {
  BookOpen,
  CheckSquare,
  Clock,
  Languages,
  ShieldCheck,
  Sparkles,
  StickyNote,
  Sun,
  Type,
} from "lucide-react";
import CardFrame from "@/components/ui/CardFrame";
import { ArrowUpRight, Chromium as Chrome } from "@/components/ui/SpriteIcon";
import type { LucideIcon } from "lucide-react";
import Section from "@/components/ui/Section";
import Heading from "@/components/ui/Heading";
import { useLanguage } from "@/lib/i18n/context";
import styles from "./ChromeExtensions.module.css";

interface Extension {
  id: number;
  name: { uy: string; en: string };
  description: { uy: string; en: string };
  url: string;
  icon: LucideIcon;
  theme: { start: string; end: string; rgb: string };
}

const extensions: Extension[] = [
  {
    id: 1,
    name: { uy: "خاتىرە", en: "Uyghur Note" },
    description: {
      uy: "ئۇيغۇرچە خاتىرە يېزىش Chrome كېڭەيتىلمىسى. تور بەتتە تېز خاتىرە يېزىڭ.",
      en: "Uyghur note-taking Chrome extension. Quickly jot down notes while browsing.",
    },
    url: "https://chromewebstore.google.com/detail/%D8%AE%D8%A7%D8%AA%D9%89%D8%B1%DB%95-%E2%80%94-uyghur-note/egmljadmjgikffphdkckejjeingehbok",
    icon: StickyNote,
    theme: { start: "#f59e0b", end: "#f97316", rgb: "245 158 11" },
  },
  {
    id: 2,
    name: { uy: "ناماز ۋاقتى", en: "Prayer Times" },
    description: {
      uy: "ئۇيغۇرچە ناماز ۋاقتى كۆرسەتكۈچ. ھەر كۈنلۈك ناماز ۋاقتىنى ئاسان كۆرۈڭ.",
      en: "Uyghur Prayer Times display. Easily view daily prayer times.",
    },
    url: "https://chromewebstore.google.com/detail/%D8%A6%DB%87%D9%8A%D8%BA%DB%87%D8%B1-%D9%86%D8%A7%D9%85%D8%A7%D8%B2-%DB%8B%D8%A7%D9%82%D8%AA%D9%89-uyghur/dhbeiialmihppipofiokgckcdngpohaa",
    icon: Clock,
    theme: { start: "#10b981", end: "#14b8a6", rgb: "16 185 129" },
  },
  {
    id: 3,
    name: { uy: "Aether يېڭى بەت", en: "Aether New Tab" },
    description: {
      uy: "چىرايلىق يېڭى بەت كېڭەيتىلمىسى. ھەر قېتىم يېڭى بەت ئاچقاندا گۈزەل كۆرۈنۈش.",
      en: "Beautiful new tab extension. Stunning visuals every time you open a new tab.",
    },
    url: "https://chromewebstore.google.com/detail/aether-new-tab/oijcjkigfhjjfobncjepeikbheammfnk",
    icon: Sun,
    theme: { start: "#8b5cf6", end: "#ec4899", rgb: "139 92 246" },
  },
  {
    id: 4,
    name: { uy: "Uyghur Pro", en: "Uyghur Pro: Heritage & UI" },
    description: {
      uy: "ئۇيغۇر مىراسى ۋە كۆرۈنمە يۈز كېڭەيتىلمىسى. توركۆرگۈڭىزنى ئۇيغۇرچە ئۇسلۇبتا بېزەڭ.",
      en: "Uyghur heritage and UI extension. Customize your browser with Uyghur cultural elements.",
    },
    url: "https://chromewebstore.google.com/detail/lkgncabjolllhhokpejadpibeakpojha",
    icon: Sparkles,
    theme: { start: "#06b6d4", end: "#3b82f6", rgb: "6 182 212" },
  },
  {
    id: 5,
    name: { uy: "ئۇيغۇرچە خەت گۈزەللىگۈچى", en: "Uyghur Font Beautifier" },
    description: {
      uy: "تور بەتلەردىكى ئۇيغۇرچە خەتلەرنى چىرايلىق قىلىدىغان كېڭەيتىلمە.",
      en: "Extension that beautifies Uyghur fonts on web pages for better readability.",
    },
    url: "https://chromewebstore.google.com/detail/uyghur-font-beautifier/cahlkmoiibhnfbdkhboicpdjhpgihfod",
    icon: Type,
    theme: { start: "#f43f5e", end: "#ef4444", rgb: "244 63 94" },
  },
  {
    id: 6,
    name: { uy: "YOMI — ياپونچە ئوقۇغۇچ", en: "YOMI — Japanese Reader" },
    description: {
      uy: "تاللانغان ياپونچە تېكىستنى فۇرىگانا بىلەن ئوقۇڭ، كانا ياكى روماجىغا ئايلاندۇرۇڭ. تورسىزمۇ ئىشلەيدۇ.",
      en: "Read selected Japanese with furigana and convert it to Kana or Romaji. Works offline.",
    },
    url: "https://chromewebstore.google.com/detail/kajdnjfigiecphionlefgkbmanmfnpfb",
    icon: Languages,
    theme: { start: "#6366f1", end: "#8b5cf6", rgb: "99 102 241" },
  },
  {
    id: 7,
    name: { uy: "ئۇيغۇرچە ئۆگەنگۈچى", en: "Uyghur Learner" },
    description: {
      uy: "ئۇيغۇر تىلىنى ئۆگىنىشكە ياردەم بېرىدىغان كېڭەيتىلمە.",
      en: "Extension to help you learn the Uyghur language effectively.",
    },
    url: "https://chromewebstore.google.com/detail/uyghur-learner-%D8%A6%DB%87%D9%8A%D8%BA%DB%87%D8%B1%DA%86%DB%95-%D8%A6/fdjaimhidlgmcopmeidoeaogdeofbclg",
    icon: BookOpen,
    theme: { start: "#22c55e", end: "#10b981", rgb: "34 197 94" },
  },
  {
    id: 8,
    name: { uy: "Focus To-Do", en: "Focus To-Do" },
    description: {
      uy: "ۋەزىپىلەرنى باشقۇرۇش ۋە ۋاقىت باشقۇرۇش قورالى. Pomodoro تېخنىكىسى بىلەن.",
      en: "Task management and time tracking tool with Pomodoro technique.",
    },
    url: "https://chromewebstore.google.com/detail/focus-to-do/bcekglgakmjegkmhcfbloicmdbmehdnf",
    icon: CheckSquare,
    theme: { start: "#0ea5e9", end: "#06b6d4", rgb: "14 165 233" },
  },
];

const extensionsCopy = {
  uy: {
    eyebrow: "توركۆرگۈ قوراللىرى",
    title: "Chrome كېڭەيتىلمىلىرىمىز",
    text: "خاتىرە، ئۆگىنىش، ۋاقىت باشقۇرۇش ۋە كۈندىلىك تور ئىشلىرى ئۈچۈن ئۇيغۇرچە مەزمۇننى ئالدىنقى ئورۇنغا قويغان Chrome قوراللىرى.",
    install: "Chrome غا قوشۇش",
    badge: "Chrome كېڭەيتىلمە",
    extensions: "كېڭەيتىلمە",
    store: "رەسمىي دۇكان",
    uyghurFirst: "ئۇيغۇرچە مەزمۇن",
    available: "ئىشلەتكىلى بولىدۇ",
    newTab: "يېڭى بەتكۈچتە ئېچىلىدۇ",
  },
  en: {
    eyebrow: "Browser tools",
    title: "Our Chrome Extensions",
    text: "Uyghur-first browser tools for notes, learning, time management, and everyday work on the web.",
    install: "Add to Chrome",
    badge: "Chrome Extension",
    extensions: "extensions",
    store: "Official store",
    uyghurFirst: "Uyghur-first",
    available: "Available now",
    newTab: "opens in a new tab",
  },
} as const;

const ChromeExtensions: React.FC = () => {
  const { language, dir } = useLanguage();
  const copy = extensionsCopy[language];

  return (
    <Section id="extensions" className={styles.section}>
      <div aria-hidden="true" className={`v2-neural-grid ${styles.gridTexture}`} />
      <div aria-hidden="true" className={`${styles.aurora} ${styles.auroraOne}`} />
      <div aria-hidden="true" className={`${styles.aurora} ${styles.auroraTwo}`} />

      <div className="container relative z-1" dir={dir}>
        <Heading
          className={styles.heading}
          tag={copy.eyebrow}
          title={
            <span className={styles.headingTitle}>
              <span className={styles.headingIcon} aria-hidden="true">
                <Chrome />
              </span>
              <span>{copy.title}</span>
            </span>
          }
          text={copy.text}
        />

        <div className={styles.overview} aria-label={copy.title}>
          <div className={styles.overviewItem}>
            <span className={styles.overviewIcon}>
              <Chrome aria-hidden="true" />
            </span>
            <span>
              <strong>{extensions.length}</strong>
              <small>{copy.extensions}</small>
            </span>
          </div>
          <span className={styles.overviewDivider} aria-hidden="true" />
          <div className={styles.overviewItem}>
            <span className={styles.overviewIcon}>
              <ShieldCheck aria-hidden="true" />
            </span>
            <span>
              <strong>Chrome Web Store</strong>
              <small>{copy.store}</small>
            </span>
          </div>
          <span className={styles.overviewDivider} aria-hidden="true" />
          <div className={styles.overviewItem}>
            <span className={styles.overviewIcon}>
              <Languages aria-hidden="true" />
            </span>
            <span>
              <strong>ئۇيغۇرچە</strong>
              <small>{copy.uyghurFirst}</small>
            </span>
          </div>
        </div>

        <div className={styles.extensionGrid}>
          {extensions.map((ext, index) => {
            const Icon = ext.icon;
            const style = {
              "--extension-start": ext.theme.start,
              "--extension-end": ext.theme.end,
              "--extension-rgb": ext.theme.rgb,
            } as CSSProperties;

            return (
              <a
                key={ext.id}
                href={ext.url}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.extensionCard}
                style={style}
              >
                <CardFrame />
                <div aria-hidden="true" className={styles.cardGlow} />

                <div className={styles.browserBar} aria-hidden="true">
                  <span className={styles.browserDots}>
                    <i />
                    <i />
                    <i />
                  </span>
                  <span className={styles.addressBar} dir="ltr">
                    <ShieldCheck aria-hidden="true" />
                    chrome://idirak/{String(index + 1).padStart(2, "0")}
                  </span>
                  <span className={styles.extensionNumber} dir="ltr">
                    EXT {String(index + 1).padStart(2, "0")}
                  </span>
                </div>

                <div className={styles.cardBody}>
                  <div className={styles.cardTopline}>
                    <span className={styles.extensionBadge}>
                      <Chrome aria-hidden="true" />
                      {copy.badge}
                    </span>
                    <span className={styles.status}>
                      <i aria-hidden="true" />
                      {copy.available}
                    </span>
                  </div>

                  <div className={styles.iconStage} aria-hidden="true">
                    <span className={styles.iconOrbit} />
                    <span className={styles.extensionIcon}>
                      <Icon />
                    </span>
                  </div>

                  <h3>{ext.name[language]}</h3>
                  <p>{ext.description[language]}</p>

                  <div className={styles.cardFooter}>
                    <span className={styles.storeLabel}>
                      <Chrome aria-hidden="true" />
                      Web Store
                    </span>
                    <span className={styles.installButton}>
                      {copy.install}
                      <span className="sr-only"> ({copy.newTab})</span>
                      <ArrowUpRight aria-hidden="true" />
                    </span>
                  </div>
                </div>
              </a>
            );
          })}
        </div>
      </div>
    </Section>
  );
};

export default ChromeExtensions;
