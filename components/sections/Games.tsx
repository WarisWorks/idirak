"use client";

import type { CSSProperties } from "react";
import Link from "next/link";
import {
  Gamepad2,
  Languages,
  Play,
  Sparkles,
  Trophy,
  Zap,
} from "lucide-react";
import Section from "@/components/ui/Section";
import Heading from "@/components/ui/Heading";
import { useLanguage } from "@/lib/i18n/context";
import { tools } from "@/lib/constants";
import styles from "./Games.module.css";

const gameTools = tools
  .filter((tool) => tool.category.key === "games")
  .sort((a, b) => Number(b.id === 63) - Number(a.id === 63));

const gameThemes: Record<
  number,
  { start: string; end: string; rgb: string }
> = {
  8: { start: "#2563eb", end: "#22d3ee", rgb: "34 211 238" },
  17: { start: "#7c3aed", end: "#ec4899", rgb: "236 72 153" },
  42: { start: "#f97316", end: "#ef4444", rgb: "249 115 22" },
  45: { start: "#059669", end: "#84cc16", rgb: "52 211 153" },
  58: { start: "#d97706", end: "#facc15", rgb: "250 204 21" },
  63: { start: "#7c3aed", end: "#4f46e5", rgb: "139 92 246" },
  76: { start: "#0f766e", end: "#facc15", rgb: "45 212 191" },
  77: { start: "#dc2626", end: "#f43f5e", rgb: "244 63 94" },
  89: { start: "#b91c1c", end: "#f59e0b", rgb: "245 158 11" },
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
  },
} as const;

const Games: React.FC = () => {
  const { language } = useLanguage();
  const copy = gamesCopy[language];
  const dir = language === "uy" ? "rtl" : "ltr";

  return (
    <Section id="games" className={styles.section}>
      <div aria-hidden="true" className={`v2-neural-grid ${styles.gridTexture}`} />
      <div aria-hidden="true" className={`${styles.aurora} ${styles.auroraOne}`} />
      <div aria-hidden="true" className={`${styles.aurora} ${styles.auroraTwo}`} />

      <div className="container relative z-1">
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
                aria-label={`${copy.play}: ${game.name[language]} (${copy.newTab})`}
              >
                <div className={styles.preview}>
                  <div aria-hidden="true" className={styles.pixelGrid} />
                  <div aria-hidden="true" className={styles.orbit} />
                  <div aria-hidden="true" className={styles.previewGlow} />

                  {game.id === 63 && (
                    <div className={styles.featureWordmark} aria-hidden="true">
                      <span>IDIRAK</span>
                      <strong>GAMEVERSE</strong>
                    </div>
                  )}

                  <div className={styles.previewTopline}>
                    <span className={styles.gameBadge} dir={dir}>
                      <Gamepad2 aria-hidden="true" />
                      {copy.badge}
                    </span>
                    <bdi className={styles.gameNumber}>
                      GAME {String(index + 1).padStart(2, "0")}
                    </bdi>
                  </div>

                  {game.isNew && (
                    <span className={styles.newBadge} dir={dir}>
                      <Sparkles aria-hidden="true" />
                      {copy.new}
                    </span>
                  )}

                  <div className={styles.gameIcon} aria-hidden="true">
                    <span className={styles.iconRings} />
                    <Icon />
                  </div>

                  <div className={styles.readySignal} dir={dir}>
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

                  <div className={styles.cardFooter}>
                    <span className={styles.languageChip}>UG · EN</span>
                    <span className={styles.playButton}>
                      <Play aria-hidden="true" />
                      {copy.play}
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
