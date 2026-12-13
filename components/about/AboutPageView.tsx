"use client";

import Link from "@/components/ui/SiteLink";
import {
  Baby,
  BookOpen,
  Bot,
  Check,
  Coffee,
  Cpu,
  FlaskConical,
  Globe2,
  GraduationCap,
  Heart,
  Languages,
  Layers3,
  MousePointerClick,
  Palette,
  Sparkles,
  type LucideIcon,
} from "lucide-react";
import { ArrowUpRight } from "@/components/ui/SpriteIcon";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import BackToTop from "@/components/ui/BackToTop";
import { useLanguage, type Language } from "@/lib/i18n/context";
import { projectRegistry } from "@/lib/project-registry";
import { SOCIAL_PROFILES } from "@/lib/seo";
import impact from "@/content/impact.json";
import styles from "./AboutPageView.module.css";

type LocalizedText = Record<Language, string>;

type FeatureItem = {
  title: LocalizedText;
  description: LocalizedText;
  icon: LucideIcon;
  accent: string;
};

const copy = {
  uy: {
    heroEyebrow: "تىل · مەدەنىيەت · مائارىپ · تېخنىكا",
    heroTitle: "ئۇيغۇر رەقەملىك كەلگۈسى ئۈچۈن تېخنىكا.",
    heroDescription:
      "Idirak — دۇنيانىڭ ھەرقايسى جايلىرىدىكى ئۇيغۇر جامائىتى ئۈچۈن زامانىۋى قورال ۋە تەجرىبىلەرنى ياسايدىغان مۇستەقىل رەقەملىك سۇپا.",
    heroDetail:
      "نىشانىمىز زامانىۋى تور تېخنىكىسى ۋە سۈنئىي ئىدراك ئارقىلىق ئۇيغۇر تىلىنى ئۆگىنىش، ئىشلىتىش، ئىجاد قىلىش ۋە توردا زىيارەت قىلىشنى تېخىمۇ ئاسانلاشتۇرۇش.",
    explore: "Idirak نى بايقاش",
    intersection: "بىزنىڭ خىزمەت دائىرىمىز",
    missionEyebrow: "بىزنىڭ بۇرچىمىز",
    missionTitle: "ئۇيغۇر تىلى رەقەملىك كەلگۈسىدە كۈچلۈك ئورۇنغا ئىگە بولۇشى كېرەك.",
    missionBody:
      "Idirak سۈنئىي ئىدراك، زامانىۋى يۇمشاق دېتال ۋە ئەستايىدىل لايىھەنىڭ ئۇيغۇر تىلىنى قوللاش بىلەن بىرگە، ئۇنى كۈندىلىك رەقەملىك تۇرمۇشتا تېخىمۇ قوللىنىشچان ۋە ئاسان زىيارەت قىلغىلى بولىدىغان قىلىش يوللىرى ئۈستىدە ئىزدىنىدۇ.",
    buildEyebrow: "بىز نېمە ياسايمىز",
    buildTitle: "ئەمەلىي ئېھتىياج ئۈچۈن ئويلىنىپ ياسالغان رەقەملىك تەجرىبىلەر.",
    ecosystemEyebrow: "Idirak ئېكولوگىيەسى",
    ecosystemTitle: "بىر ئېكولوگىيە. نۇرغۇن ئىدىيە.",
    ecosystemBody:
      "Idirak پەقەت بىر ئەپ ئەمەس. ئۇ تىل، مەدەنىيەت، مائارىپ، لايىھە، تېخنىكا ۋە سۈنئىي ئىدراك ئۇچرىشىدىغان، ئۈزلۈكسىز تەرەققىي قىلىۋاتقان رەقەملىك ئېكولوگىيە.",
    selectedProjects: "تاللانغان تۈرلەر",
    viewProject: "تۈرنى ئېچىش",
    allProjects: "بارلىق تۈرلەرنى كۆرۈش",
    principlesEyebrow: "پىرىنسىپلىرىمىز",
    principlesTitle: "نېمە ياساش بىلەن بىرگە، قانداق ياساشمۇ مۇھىم.",
    supportEyebrow: "Idirak نى قوللاش",
    supportTitle: "كېيىنكى ئىدىيەنى ئەمەلگە ئاشۇرۇشقا ياردەم بېرىڭ.",
    supportBody:
      "Idirak مۇستەقىل تەرەققىي قىلدۇرۇلىدۇ؛ ئۇنىڭ نۇرغۇن قورال ۋە مائارىپ بايلىقلىرى جامائەتكە سۇنۇلغان. ئەگەر Idirak سىزگە پايدىلىق بولسا ۋە ئۇنىڭ داۋاملىق تەرەققىي قىلىشىنى قوللىماقچى بولسىڭىز، Ko-fi ئارقىلىق بۇ تۈرنى قوللىسىڭىز بولىدۇ.",
    supportCta: "Ko-fi دا Idirak نى قوللاش",
    supportNote: "ئىختىيارىي قوللىشىڭىزغا رەھمەت.",
  },
  en: {
    heroEyebrow: "Language · Culture · Education · Technology",
    heroTitle: "Technology for the Uyghur digital future.",
    heroDescription:
      "Idirak is an independent digital platform building modern tools and experiences for the global Uyghur community.",
    heroDetail:
      "Our goal is to use modern web technologies and artificial intelligence to make the Uyghur language easier to learn, use, create with, and access online.",
    explore: "Explore Idirak",
    intersection: "Where we work",
    missionEyebrow: "Our mission",
    missionTitle: "The Uyghur language should have a strong place in the digital future.",
    missionBody:
      "Idirak explores how artificial intelligence, modern software, and thoughtful design can support the Uyghur language while making it more practical and accessible for everyday digital life.",
    buildEyebrow: "What we build",
    buildTitle: "Thoughtful digital experiences for real needs.",
    ecosystemEyebrow: "The Idirak ecosystem",
    ecosystemTitle: "One ecosystem. Many ideas.",
    ecosystemBody:
      "Idirak is not a single application. It is a growing digital ecosystem where language, culture, education, design, technology, and AI meet.",
    selectedProjects: "Selected projects",
    viewProject: "Open project",
    allProjects: "Browse all projects",
    principlesEyebrow: "Our principles",
    principlesTitle: "How we build matters as much as what we build.",
    supportEyebrow: "Support Idirak",
    supportTitle: "Help the next idea take shape.",
    supportBody:
      "Idirak is independently developed, and many of its tools and educational resources are available to the community. If you find Idirak useful and would like to support its continued development, you can support the project through Ko-fi.",
    supportCta: "Support Idirak on Ko-fi",
    supportNote: "Your support is always optional and appreciated.",
  },
} as const;

const intersection: { label: LocalizedText; icon: LucideIcon }[] = [
  { label: { uy: "ئۇيغۇر تىلى", en: "Uyghur language" }, icon: Languages },
  { label: { uy: "مەدەنىيەت", en: "Culture" }, icon: Palette },
  { label: { uy: "مائارىپ", en: "Education" }, icon: GraduationCap },
  { label: { uy: "لايىھە", en: "Design" }, icon: MousePointerClick },
  { label: { uy: "تېخنىكا", en: "Technology" }, icon: Cpu },
  { label: { uy: "سۈنئىي ئىدراك", en: "Artificial intelligence" }, icon: Sparkles },
];

const missionHighlights: LocalizedText[] = [
  { uy: "تىلنى ساقلاش", en: "Language preservation" },
  { uy: "رەقەملىك قولايلىق", en: "Digital accessibility" },
  { uy: "مائارىپ", en: "Education" },
  { uy: "سۈنئىي ئىدراك", en: "Artificial intelligence" },
  { uy: "زامانىۋى يۇمشاق دېتال", en: "Modern software" },
  { uy: "مەدەنىيەت تېخنىكىسى", en: "Cultural technology" },
  { uy: "دۇنيا ئۇيغۇر جامائىتى", en: "Global Uyghur community" },
];

const buildItems: FeatureItem[] = [
  {
    title: { uy: "AI ۋە تىل", en: "AI & Language" },
    description: {
      uy: "تەرجىمە، سۆھبەت AI، OCR، ئاۋاز، ئىزدەش، يېزىش ۋە ئەقلىي ئۇيغۇر تىلى قوراللىرى.",
      en: "Translation, conversational AI, OCR, speech, search, writing, and intelligent Uyghur language tools.",
    },
    icon: Bot,
    accent: "violet",
  },
  {
    title: { uy: "ئۆگىنىش", en: "Learning" },
    description: {
      uy: "ئۇيغۇرچە، ئىنگلىزچە، پروگرامما تۈزۈش ۋە باشقا پەنلەرنى ئۆگىنىدىغان ئۆزئارا تەسىرلىك سۇپىلار.",
      en: "Interactive platforms for learning Uyghur, English, programming, and other subjects.",
    },
    icon: BookOpen,
    accent: "blue",
  },
  {
    title: { uy: "بالىلار", en: "Children" },
    description: {
      uy: "كىچىك ئۆگەنگۈچىلەر ئۈچۈن ھېكايە، ئويۇن، مائارىپ تەجرىبىسى ۋە ئىجادىي قوراللار.",
      en: "Stories, games, educational experiences, and creative tools for younger learners.",
    },
    icon: Baby,
    accent: "coral",
  },
  {
    title: { uy: "مەدەنىيەت ۋە ئىجادىيەت", en: "Culture & Creativity" },
    description: {
      uy: "ئۇيغۇر تىلى، سەنئىتى، تارىخى، ھېكايىلىرى ۋە مەدەنىي مىراسلىرىدىن ئىلھاملانغان رەقەملىك تەجرىبىلەر.",
      en: "Digital experiences inspired by Uyghur language, art, history, stories, and cultural heritage.",
    },
    icon: Palette,
    accent: "gold",
  },
  {
    title: { uy: "تەجرىبە قوراللىرى", en: "Experimental Tools" },
    description: {
      uy: "قوللىنىشچان پروگرامما، ئەندىزە، AI تەجرىبىسى ۋە يېڭى ئاممىۋى رەقەملىك قوراللار.",
      en: "Applications, prototypes, AI experiments, and new public digital tools.",
    },
    icon: FlaskConical,
    accent: "emerald",
  },
];

const principles: FeatureItem[] = [
  {
    title: { uy: "ئۇيغۇرچە ئالدىنقى ئورۇندا", en: "Uyghur-first" },
    description: {
      uy: "ئۇيغۇر تىلىنى كۈچلۈك قوللايدىغان ئەھمىيەتلىك رەقەملىك تەجرىبىلەرنى ياساش.",
      en: "Build meaningful digital experiences with strong support for the Uyghur language.",
    },
    icon: Languages,
    accent: "violet",
  },
  {
    title: { uy: "دۇنيانىڭ ھەرقايسى جايلىرىدىن زىيارەت", en: "Accessible globally" },
    description: {
      uy: "دۇنيانىڭ ھەرقايسى جايلىرىدىكى ئۇيغۇر ئىشلەتكۈچىلەر زىيارەت قىلالايدىغان رەقەملىك قوراللارنى ياساش.",
      en: "Create digital tools accessible to Uyghur users around the world.",
    },
    icon: Globe2,
    accent: "blue",
  },
  {
    title: { uy: "زامانىۋى تېخنىكا", en: "Modern technology" },
    description: {
      uy: "ئەمەلىي قىممەت يارىتىدىغان جايدا زامانىۋى تور تېخنىكىسى ۋە AI نى سىناق قىلىش.",
      en: "Explore modern web technologies and AI where they provide meaningful value.",
    },
    icon: Cpu,
    accent: "emerald",
  },
  {
    title: { uy: "ئاددىي تەجرىبە", en: "Simple experiences" },
    description: {
      uy: "چۈشىنىشلىك، پايدىلىق ۋە يېقىن كۆرۈنۈشلەرنى ياساش.",
      en: "Create understandable, useful, and approachable interfaces.",
    },
    icon: MousePointerClick,
    accent: "gold",
  },
  {
    title: { uy: "ئۈزلۈكسىز تەجرىبە", en: "Continuous experimentation" },
    description: {
      uy: "ياساش، سىناش، ئۆگىنىش ۋە يېڭى رەقەملىك مۇمكىنچىلىكلەرنى ئىزدەش.",
      en: "Build, test, learn, and explore new digital possibilities.",
    },
    icon: FlaskConical,
    accent: "coral",
  },
];

const selectedProjectIds = [27, 31, 49, 84, 90, 91] as const;
const selectedProjects = selectedProjectIds.map((id) => {
  const project = projectRegistry.find((item) => item.id === id);
  if (!project) throw new Error(`Missing About page project ${id}`);
  return project;
});

function SectionHeading({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description?: string;
}) {
  return (
    <header className="max-w-3xl">
      <span className="v2-eyebrow">
        <Sparkles aria-hidden="true" className="h-4 w-4" />
        {eyebrow}
      </span>
      <h2 className="v2-section-title mt-6">{title}</h2>
      {description && <p className="v2-section-copy mt-5">{description}</p>}
    </header>
  );
}

export default function AboutPageView({ articleCount }: { articleCount: number }) {
  const { language, dir } = useLanguage();
  const content = copy[language];
  const uy = language === "uy";
  const lastDay = new Date(Date.parse(impact.untilExclusive) - 86400000).toISOString().slice(0, 10);
  const figures = [
    [uy ? "زىيارەتچى" : "Visitors", impact.visitors],
    [uy ? "بەت كۆرۈلۈش قېتىم سانى" : "Page views", impact.pageviews],
    [uy ? "ھازىرقى قوراللار" : "Tools listed now", projectRegistry.length],
    [uy ? "ھازىرقى ماقالىلەر" : "Articles listed now", articleCount],
  ] as const;
  const homePath = language === "uy" ? "/ug" : "/en";

  return (
    <div className="overflow-hidden pt-[4.75rem] lg:pt-[5.25rem]" dir={dir}>
      <Header />
      <BackToTop />

      <main>
        <section className={styles.hero} aria-labelledby="about-hero-title">
          <div aria-hidden="true" className="v2-atlas-field" />
          <div aria-hidden="true" className={styles.heroGlow} />
          <div className={`container ${styles.heroGrid}`}>
            <div className={styles.heroCopy}>
              <span className="v2-eyebrow">
                <Layers3 aria-hidden="true" className="h-4 w-4" />
                {content.heroEyebrow}
              </span>
              <h1 id="about-hero-title" className={styles.heroTitle}>
                {content.heroTitle}
              </h1>
              <p className={styles.heroLead}>{content.heroDescription}</p>
              <p className={styles.heroDetail}>{content.heroDetail}</p>
              <Link href={`${homePath}#products`} className="v2-primary-button mt-8 w-fit">
                {content.explore}
                <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
              </Link>
            </div>

            <div className={styles.intersectionPanel} aria-label={content.intersection}>
              <div className={styles.panelTopline}>
                <span className={styles.statusDot} />
                <span>{content.intersection}</span>
                <span className={styles.panelCode}>IDIRAK / 06</span>
              </div>
              <div className={styles.intersectionGrid}>
                {intersection.map(({ label, icon: Icon }, index) => (
                  <div key={label.en} className={styles.intersectionItem}>
                    <span className={styles.intersectionIcon} data-index={index + 1}>
                      <Icon aria-hidden="true" className="h-5 w-5" />
                    </span>
                    <span>{label[language]}</span>
                  </div>
                ))}
              </div>
              <div aria-hidden="true" className={styles.panelOrbit}>
                <span />
                <span />
                <span />
              </div>
            </div>
          </div>
        </section>

        <section className={styles.section} aria-labelledby="mission-title">
          <div className="container">
            <div className={styles.missionGrid}>
              <SectionHeading
                eyebrow={content.missionEyebrow}
                title={content.missionTitle}
              />
              <div className={styles.missionBody}>
                <p>{content.missionBody}</p>
                <ul className={styles.highlightList}>
                  {missionHighlights.map((item) => (
                    <li key={item.en}>
                      <Check aria-hidden="true" className="h-3.5 w-3.5" />
                      {item[language]}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        <section className={`${styles.section} ${styles.tintedSection}`} aria-labelledby="build-title">
          <div aria-hidden="true" className="v2-atlas-field" />
          <div className="container relative">
            <SectionHeading eyebrow={content.buildEyebrow} title={content.buildTitle} />
            <div className={styles.buildGrid}>
              {buildItems.map(({ title, description, icon: Icon, accent }, index) => (
                <article key={title.en} className={styles.buildCard} data-accent={accent}>
                  <span className={styles.cardIndex}>{String(index + 1).padStart(2, "0")}</span>
                  <span className={styles.featureIcon}>
                    <Icon aria-hidden="true" className="h-6 w-6" />
                  </span>
                  <h3>{title[language]}</h3>
                  <p>{description[language]}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className={styles.section} aria-labelledby="ecosystem-title">
          <div className="container">
            <div className={styles.ecosystemIntro}>
              <SectionHeading
                eyebrow={content.ecosystemEyebrow}
                title={content.ecosystemTitle}
                description={content.ecosystemBody}
              />
              <div className={styles.ecosystemMark} aria-hidden="true">
                <span>01</span><span>∞</span><span>06</span>
              </div>
            </div>
            <details id="impact" className="my-6 border-y border-n-1/10 py-4">
              <summary className="cursor-pointer text-lg font-semibold text-n-1">
                {uy ? "ئىدراكنىڭ تەسىرى ۋە ئىشلىتىلىش ئەھۋالى" : "Idirak impact and usage"}
              </summary>
              <dl className="my-4 grid grid-cols-2 gap-4 sm:grid-cols-4">
                {figures.map(([name, value]) => (
                  <div key={name}>
                    <dt className="text-sm text-n-3">{name}</dt>
                    <dd className="text-2xl font-semibold text-n-1" dir="ltr">{value.toLocaleString("en-US")}</dd>
                  </div>
                ))}
              </dl>
              <p className="text-sm leading-7 text-n-3">
                {uy ? "ئاساسىي تور بېكەتنىڭ زىيارەت سانلىق مەلۇماتى" : "Main site traffic only"} · {" "}
                <bdi dir="ltr">{impact.from} – {lastDay} UTC · {impact.source}</bdi>
              </p>
            </details>
            <div className={styles.projectHeader}>
              <p>{content.selectedProjects}</p>
              <Link href={`${homePath}#products`}>
                {content.allProjects}
                <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
              </Link>
            </div>
            <div className={styles.projectGrid}>
              {selectedProjects.map((project) => {
                const Icon = project.icon;
                return (
                  <a
                    key={project.id}
                    href={project.canonicalUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.projectCard}
                  >
                    <div className={styles.projectCardTop}>
                      <span className="v2-tool-icon">
                        <Icon aria-hidden="true" className="h-5 w-5" />
                      </span>
                      <span className="v2-category-badge">
                        {project.category.label[language]}
                      </span>
                    </div>
                    <h3>{project.name[language]}</h3>
                    <p>{project.description[language]}</p>
                    <span className={styles.projectLink}>
                      {content.viewProject}
                      <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5" />
                    </span>
                  </a>
                );
              })}
            </div>
          </div>
        </section>

        <section className={`${styles.section} ${styles.principlesSection}`} aria-labelledby="principles-title">
          <div className="container">
            <SectionHeading eyebrow={content.principlesEyebrow} title={content.principlesTitle} />
            <ol className={styles.principlesList}>
              {principles.map(({ title, description, icon: Icon, accent }, index) => (
                <li key={title.en} data-accent={accent}>
                  <span className={styles.principleNumber}>{String(index + 1).padStart(2, "0")}</span>
                  <span className={styles.principleIcon}>
                    <Icon aria-hidden="true" className="h-5 w-5" />
                  </span>
                  <div>
                    <h3>{title[language]}</h3>
                    <p>{description[language]}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className={styles.supportSection} aria-labelledby="support-title">
          <div className="container">
            <div className={styles.supportCard}>
              <div aria-hidden="true" className={styles.supportGlow} />
              <div className={styles.supportIcon}>
                <Heart aria-hidden="true" className="h-7 w-7" />
              </div>
              <div className={styles.supportCopy}>
                <span className="v2-eyebrow">
                  <Coffee aria-hidden="true" className="h-4 w-4" />
                  {content.supportEyebrow}
                </span>
                <h2 id="support-title">{content.supportTitle}</h2>
                <p>{content.supportBody}</p>
              </div>
              <div className={styles.supportAction}>
                <a
                  href={SOCIAL_PROFILES.koFi}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="v2-primary-button"
                >
                  <Coffee aria-hidden="true" className="h-4 w-4" />
                  {content.supportCta}
                  <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
                </a>
                <span>{content.supportNote}</span>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
