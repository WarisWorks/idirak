"use client";

import Link from "@/components/ui/SiteLink";
import { useCallback, useEffect, useRef, useState, type CSSProperties, type PointerEvent } from "react";
import { Brain, Grid2x2 } from "lucide-react";
import { ArrowUpRight, Sparkles } from "@/components/ui/SpriteIcon";
import VisibleNameLoop from "@/components/ui/VisibleNameLoop";
import { useLanguage } from "@/lib/i18n/context";
import { tools } from "@/lib/constants";
import EcosystemConnections from "./EcosystemConnections";
import styles from "./AIEcosystem.module.css";

type ToolItem = (typeof tools)[number];

const copy = {
  uy: {
    eyebrow: "Idirak V2 · تۇتاشقان ئېكولوگىيە",
    title: "ئۇيغۇرچە AI مۇلازىمەتلىرىنىڭ بىر ئەقلىي مەركىزى",
    description:
      "تىل، ئاۋاز، OCR، مائارىپ، ئىجادىيەت ۋە كۈندىلىك قوراللارنى بىر تۇتاش Idirak تەجرىبىسىدە بايقاڭ.",
    core: "ئىدراك مەركىزى",
    coreCopy: "ئۇيغۇرچە AI مەھسۇلاتلىرى، بىلىم ۋە ئىجادىيەتنىڭ ئورتاق كىرىش ئېغىزى.",
    open: "قورالنى ئېچىش",
    all: "بارلىق قوراللار",
    new: "يېڭى",
    connected: "مۇلازىمەت كىرىش ئېغىزى",
    note: "بۇ كۆرۈنۈش مۇناسىۋەتلىك مۇلازىمەتلەرنى تەشكىللەيدۇ؛ بارلىق قوراللار ئۆزئارا سانلىق مەلۇمات ئالماشتۇرىدۇ دېگەنلىك ئەمەس.",
  },
  en: {
    eyebrow: "Idirak V2 · Connected ecosystem",
    title: "One intelligent home for Uyghur AI services",
    description:
      "Discover language, speech, OCR, education, creativity, and everyday tools through one coherent Idirak experience.",
    core: "Idirak Core",
    coreCopy: "A shared entry point for Uyghur AI products, knowledge, learning, and creativity.",
    open: "Open tool",
    all: "Browse all tools",
    new: "New",
    connected: "connected entry points",
    note: "This view organizes related services; it does not imply that every tool exchanges data with every other tool.",
  },
};

const featuredIds = [28, 27, 49, 50, 52, 31, 85, 63];
const featured = featuredIds
  .map((id) => tools.find((tool) => tool.id === id))
  .filter((tool): tool is ToolItem => Boolean(tool));
function moveSpotlight(event: PointerEvent<HTMLAnchorElement>) {
  if (event.pointerType !== "mouse" || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const card = event.currentTarget;
  const bounds = card.getBoundingClientRect();
  card.style.setProperty("--pointer-x", `${event.clientX - bounds.left}px`);
  card.style.setProperty("--pointer-y", `${event.clientY - bounds.top}px`);
}

function ToolCard({
  tool, language, index, onHover, onFocus,
}: {
  tool: ToolItem;
  language: "uy" | "en";
  index: number;
  onHover: (index: number | null) => void;
  onFocus: (index: number | null) => void;
}) {
  const Icon = tool.icon;
  const content = copy[language];

  return (
    <a
      href={tool.url}
      target="_blank"
      rel="noopener noreferrer"
      className={`${styles.card} group`}
      onPointerEnter={(event) => { if (event.pointerType === "mouse") onHover(index); }}
      onPointerMove={moveSpotlight}
      onPointerLeave={() => onHover(null)}
      onFocus={() => onFocus(index)}
      onBlur={() => onFocus(null)}
    >
      <span aria-hidden="true" className={styles.cardSpotlight} />
      <span aria-hidden="true" data-arrival-pulse className={styles.cardPulse} />
      <div className="relative flex items-start justify-between gap-3">
        <span className={styles.icon}>
          <Icon aria-hidden="true" className="h-5 w-5" />
        </span>
        <div className="flex flex-wrap justify-end gap-1.5">
          {tool.isNew && (
            <span className="v2-new-badge">
              <Sparkles aria-hidden="true" className="h-3 w-3" />
              {content.new}
            </span>
          )}
          <span className="v2-category-badge">{tool.category.label[language]}</span>
        </div>
      </div>
      <h3 className="relative mt-5 font-semibold text-n-1">{tool.name[language]}</h3>
      <p className="relative mt-2 line-clamp-2 text-sm leading-6 text-n-3">
        {tool.description[language]}
      </p>
      <span className={`${styles.cardLink} relative mt-auto flex items-center gap-2 pt-4 text-xs font-semibold`}>
        {content.open}
        <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
      </span>
    </a>
  );
}

function Core({ language, count }: { language: "uy" | "en"; count: number }) {
  const content = copy[language];
  return (
    <div className={styles.coreShell}>
      <div className={styles.core}>
        <div aria-hidden="true" className={styles.coreWash} />
        <div className="relative z-10">
          <span className={styles.brain}>
            <Brain aria-hidden="true" className="h-9 w-9" />
          </span>
          <span className="v2-concept-badge mt-5 inline-flex">{content.core}</span>
          <VisibleNameLoop />
          <p className="mx-auto mt-4 max-w-[17rem] text-sm leading-6 text-n-3">
            {content.coreCopy}
          </p>
          <p className={styles.connectionCount}>
            <span>{count} {content.connected}</span>
          </p>
          <Link href="/tools" className={`v2-primary-button ${styles.coreButton}`}>
            <Grid2x2 aria-hidden="true" className="h-4 w-4" />
            {content.all}
          </Link>
        </div>
      </div>
    </div>
  );
}

export default function AIEcosystem() {
  const { language, dir } = useLanguage();
  const content = copy[language];
  const stageRef = useRef<HTMLDivElement>(null);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [focusedIndex, setFocusedIndex] = useState<number | null>(null);
  const [running, setRunning] = useState(false);
  const activeIndex = hoveredIndex ?? focusedIndex;

  const pulseCard = useCallback((index: number) => {
    if (!running || document.hidden) return;
    const pulse = stageRef.current?.querySelector<HTMLElement>(
      `[data-connection-index="${index}"] [data-arrival-pulse]`,
    );
    if (!pulse) return;
    pulse.getAnimations().forEach((animation) => animation.cancel());
    pulse.animate(
      [{ opacity: 0 }, { opacity: 0.65, offset: 0.22 }, { opacity: 0 }],
      { duration: 700, easing: "ease-out" },
    );
  }, [running]);

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let inView = false;
    const stopPulses = () => {
      stage.querySelectorAll("[data-arrival-pulse]").forEach((pulse) => {
        pulse.getAnimations().forEach((animation) => animation.cancel());
      });
    };
    const update = () => {
      const shouldRun = inView && !document.hidden && !reducedMotion.matches;
      setRunning(shouldRun);
      if (!shouldRun) stopPulses();
    };
    const observer = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      update();
    }, { rootMargin: "100px" });
    observer.observe(stage);
    reducedMotion.addEventListener("change", update);
    document.addEventListener("visibilitychange", update);
    return () => {
      stopPulses();
      observer.disconnect();
      reducedMotion.removeEventListener("change", update);
      document.removeEventListener("visibilitychange", update);
    };
  }, []);

  return (
    <section id="ecosystem" className={`v2-ecosystem-section ${styles.section}`} dir={dir} aria-labelledby="ecosystem-title">
      <div aria-hidden="true" className="v2-atlas-field" />
      <div className="container relative">
        <header className="mx-auto max-w-3xl text-center">
          <span className="v2-eyebrow">
            <Sparkles aria-hidden="true" className="h-4 w-4" />
            {content.eyebrow}
          </span>
          <h2 id="ecosystem-title" className="v2-section-title mt-6">{content.title}</h2>
          <p className="v2-section-copy mx-auto mt-5">{content.description}</p>
        </header>
        <div ref={stageRef} className={styles.stage} data-running={running} data-active={activeIndex !== null}>
          <div className={styles.connections}>
            <EcosystemConnections activeIndex={activeIndex} running={running} stageRef={stageRef} onArrival={pulseCard} />
          </div>
          <Core language={language} count={featured.length} />
          <div aria-hidden="true" className={styles.mobileLink} />
          {featured.map((tool, index) => (
            <div key={tool.id} className={styles.toolPosition} data-connection-index={index} data-side={index < 4 ? "left" : "right"} data-inset={index % 4 === 1 || index % 4 === 2} style={{ "--row": index % 4, "--arrival-x": index < 4 ? "100%" : "0%" } as CSSProperties}>
              <ToolCard
                tool={tool}
                language={language}
                index={index}
                onHover={setHoveredIndex}
                onFocus={(nextIndex) => {
                  setFocusedIndex(nextIndex);
                  if (nextIndex !== null) setHoveredIndex(null);
                }}
              />
            </div>
          ))}
        </div>
        <p className="mx-auto mt-10 max-w-3xl text-center text-xs leading-5 text-n-4">{content.note}</p>
      </div>
    </section>
  );
}
