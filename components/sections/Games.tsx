"use client";

import { useEffect, useRef, useState, type CSSProperties, type PointerEvent } from "react";
import Link from "@/components/ui/SiteLink";
import {
  Languages,
  MousePointer2,
  Trophy,
} from "lucide-react";
import CardFrame from "@/components/ui/CardFrame";
import { Gamepad2, Play, Sparkles, Star, Zap } from "@/components/ui/SpriteIcon";
import Section from "@/components/ui/Section";
import Heading from "@/components/ui/Heading";
import { useLanguage } from "@/lib/i18n/context";
import { tools } from "@/lib/constants";
import { gamesShowcaseOrder } from "@/lib/directory-order";
import ArcadeDiorama from "./ArcadeDiorama";
import styles from "./Games.module.css";

const gameTools = gamesShowcaseOrder(
  tools.filter((tool) => tool.category.key === "games"),
);

const gameThemes: Record<
  number,
  { start: string; end: string; rgb: string }
> = {
  8: { start: "#2563eb", end: "#22d3ee", rgb: "34 211 238" },
  17: { start: "#7c3aed", end: "#ec4899", rgb: "236 72 153" },
  42: { start: "#f97316", end: "#ef4444", rgb: "249 115 22" },
  45: { start: "#059669", end: "#84cc16", rgb: "52 211 153" },
  58: { start: "#d97706", end: "#facc15", rgb: "250 204 21" },
  63: { start: "#7c3aed", end: "#a78bfa", rgb: "139 92 246" },
  76: { start: "#0f766e", end: "#facc15", rgb: "45 212 191" },
  77: { start: "#dc2626", end: "#f43f5e", rgb: "244 63 94" },
  79: { start: "#059669", end: "#5eead4", rgb: "45 212 191" },
  84: { start: "#7c3aed", end: "#fbbf24", rgb: "192 132 252" },
  89: { start: "#b91c1c", end: "#f59e0b", rgb: "245 158 11" },
  93: { start: "#0369a1", end: "#67e8f9", rgb: "103 232 249" },
  94: { start: "#3f6212", end: "#a3e635", rgb: "163 230 53" },
  95: { start: "#7c3aed", end: "#22d3ee", rgb: "34 211 238" },
  96: { start: "#ea580c", end: "#f472b6", rgb: "244 114 182" },
  97: { start: "#0f766e", end: "#fbbf24", rgb: "45 212 191" },
};

const defaultTheme = {
  start: "#7c3aed",
  end: "#36d8ff",
  rgb: "124 92 255",
};

const gamesCopy = {
  uy: {
    eyebrow: "ئويناش · ئۆگىنىش · ئۇلىنىش",
    title: "ئۇيغۇرچە ئويۇنلار",
    text: "دوستلار ۋە ئائىلە ئارىسىدا ئانا تىلىڭىزنى مەشىق قىلىڭ",
    play: "ئويناش",
    badge: "ئويۇن",
    games: "ئويۇن",
    new: "يېڭى",
    free: "ھەقسىز ئويناش",
    uyghurFirst: "ئۇيغۇرچە مەزمۇن",
    ready: "ئويناشقا تەييار",
    featured: "تەۋسىيەلىك ئويۇن",
    newTab: "يېڭى بەتكۈچتە ئېچىلىدۇ",
    explore: "چاشقىنەكنى يۆتكەپ كۆرۈڭ",
  },
  en: {
    eyebrow: "Play · Learn · Connect",
    title: "Uyghur Games",
    text: "Practice your mother tongue with friends and family",
    play: "Play now",
    badge: "Game",
    games: "games",
    new: "New",
    free: "Free to play",
    uyghurFirst: "Uyghur-first",
    ready: "Ready to play",
    featured: "Featured game",
    newTab: "opens in a new tab",
    explore: "Move your cursor to explore",
  },
} as const;

function moveScene(event: PointerEvent<HTMLAnchorElement>) {
  if (event.pointerType !== "mouse" || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const card = event.currentTarget;
  const rect = card.getBoundingClientRect();
  const x = Math.max(-1, Math.min(1, ((event.clientX - rect.left) / rect.width) * 2 - 1));
  const y = Math.max(-1, Math.min(1, ((event.clientY - rect.top) / rect.height) * 2 - 1));
  card.style.setProperty("--scene-x", x.toFixed(3));
  card.style.setProperty("--scene-y", y.toFixed(3));
}

function resetScene(event: PointerEvent<HTMLAnchorElement>) {
  event.currentTarget.style.setProperty("--scene-x", "0");
  event.currentTarget.style.setProperty("--scene-y", "0");
}

function PopOutPieces({ index }: { index: number }) {
  return (
    <div className={styles.miniWorld} aria-hidden="true" style={{ "--float-delay": `${index * -0.43}s` } as CSSProperties}>
      <span className={styles.miniPlatform} />
      <span className={styles.coinAnchor}>
        <span className={styles.collectibleCoin}><Star /></span>
      </span>
      <span className={styles.cubeAnchor}>
        <span className={styles.voxelCube}>
          <i className={styles.cubeFront} />
          <i className={styles.cubeSide} />
          <i className={styles.cubeTop} />
        </span>
      </span>
      <span className={styles.keycapAnchor}>
        <span className={styles.floatingKeycap}><Zap /></span>
      </span>
      <span className={`${styles.pixelSpark} ${styles.sparkOne}`} />
      <span className={`${styles.pixelSpark} ${styles.sparkTwo}`} />
    </div>
  );
}

const Games: React.FC = () => {
  const { language } = useLanguage();
  const copy = gamesCopy[language];
  const dir = language === "uy" ? "rtl" : "ltr";
  const contentRef = useRef<HTMLDivElement>(null);
  const [running, setRunning] = useState(false);

  useEffect(() => {
    const element = contentRef.current;
    if (!element) return;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let visible = false;
    const update = () => setRunning(visible && !document.hidden && !reducedMotion.matches);
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      update();
    }, { rootMargin: "100px" });
    observer.observe(element);
    reducedMotion.addEventListener("change", update);
    document.addEventListener("visibilitychange", update);
    return () => {
      observer.disconnect();
      reducedMotion.removeEventListener("change", update);
      document.removeEventListener("visibilitychange", update);
    };
  }, []);

  return (
    <Section id="games" className={styles.section}>
      <div aria-hidden="true" className={`v2-neural-grid ${styles.gridTexture}`} />
      <div aria-hidden="true" className={`${styles.aurora} ${styles.auroraOne}`} />
      <div aria-hidden="true" className={`${styles.aurora} ${styles.auroraTwo}`} />

      <div ref={contentRef} className="container relative z-1" style={{ "--games-motion": running ? "running" : "paused" } as CSSProperties}>
        <Heading
          className={styles.heading}
          tag={copy.eyebrow}
          title={
            <span className={styles.headingTitle}>
              <span className={styles.headingIcon} aria-hidden="true">
                <Gamepad2 />
              </span>
              <span>{copy.title}</span>
            </span>
          }
          text={copy.text}
        />

        <div className={styles.stats} aria-label={copy.title}>
          <div className={styles.stat}>
            <span className={`${styles.statIcon} ${styles.trophyIcon}`}>
              <Trophy aria-hidden="true" />
            </span>
            <span dir={dir}>
              <strong>{gameTools.length}</strong>
              <small>{copy.games}</small>
            </span>
          </div>
          <span className={styles.statDivider} aria-hidden="true" />
          <div className={styles.stat}>
            <span className={`${styles.statIcon} ${styles.zapIcon}`}>
              <Zap aria-hidden="true" />
            </span>
            <span dir={dir}>
              <strong>100%</strong>
              <small>{copy.free}</small>
            </span>
          </div>
          <span className={styles.statDivider} aria-hidden="true" />
          <div className={styles.stat}>
            <span className={`${styles.statIcon} ${styles.languageIcon}`}>
              <Languages aria-hidden="true" />
            </span>
            <span dir={dir}>
              <strong>ئۇيغۇرچە</strong>
              <small>{copy.uyghurFirst}</small>
            </span>
          </div>
        </div>

        <div className={styles.gameGrid}>
          {gameTools.map((game, index) => {
            const theme = gameThemes[game.id] ?? defaultTheme;
            const Icon = game.icon;
            const style = {
              "--game-start": theme.start,
              "--game-end": theme.end,
              "--game-rgb": theme.rgb,
            } as CSSProperties;

            return (
              <Link
                key={game.id}
                href={game.url}
                target="_blank"
                rel="noopener noreferrer"
                className={`${styles.gameCard} ${game.id === 63 ? styles.featuredCard : ""}`}
                style={style}
                onPointerMove={moveScene}
                onPointerLeave={resetScene}
                onPointerCancel={resetScene}
              >
                <CardFrame />
                <div className={styles.preview}>
                  <div aria-hidden="true" className={styles.pixelGrid} />
                  <div aria-hidden="true" className={styles.previewGlow} />

                  {game.id === 63 ? <ArcadeDiorama /> : <PopOutPieces index={index} />}

                  <div className={styles.previewTopline}>
                    <span className={styles.gameBadge} dir={dir}>
                      <Gamepad2 aria-hidden="true" />
                      {copy.badge}
                    </span>
                    <bdi className={styles.gameNumber} aria-hidden="true">
                      GAME {String(index + 1).padStart(2, "0")}
                    </bdi>
                  </div>

                  {game.isNew && (
                    <span className={styles.newBadge} dir={dir}>
                      <Sparkles aria-hidden="true" />
                      {copy.new}
                    </span>
                  )}

                  {game.id !== 63 && (
                    <div className={styles.gameIcon} aria-hidden="true">
                      <span className={styles.iconRings} />
                      <Icon />
                    </div>
                  )}

                  <div className={styles.readySignal} dir={dir} aria-hidden="true">
                    <span aria-hidden="true" />
                    {copy.ready}
                  </div>
                </div>

                <div className={styles.cardBody} dir={dir}>
                  {game.id === 63 && (
                    <span className={styles.featuredKicker}>
                      <Sparkles aria-hidden="true" />
                      {copy.featured}
                    </span>
                  )}
                  <h3>{game.name[language]}</h3>
                  <p>{game.description[language]}</p>

                  {game.id === 63 && (
                    <span className={styles.exploreHint}>
                      <MousePointer2 aria-hidden="true" />
                      {copy.explore}
                    </span>
                  )}

                  <div className={styles.cardFooter}>
                    <span className={styles.languageChip} aria-hidden="true">UG · EN</span>
                    <span className={styles.playButton}>
                      <Play aria-hidden="true" />
                      {copy.play}
                      <span className="sr-only"> ({copy.newTab})</span>
                    </span>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>

      </div>
    </Section>
  );
};

export default Games;
