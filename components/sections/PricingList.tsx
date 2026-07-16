"use client";

import type { CSSProperties } from "react";
import Image from "next/image";
import { ArrowUpRight, Check, PlugZap } from "lucide-react";
import { integrations } from "@/lib/constants";
import { useLanguage } from "@/lib/i18n/context";
import styles from "./Pricing.module.css";

const integrationThemes = [
  { accent: "#18d7ff", rgb: "24 215 255", ink: "#041216" },
  { accent: "#ff4d8d", rgb: "255 77 141", ink: "#180710" },
  { accent: "#ff9d2e", rgb: "255 157 46", ink: "#171006" },
] as const;

const listCopy = {
  uy: {
    module: "ئۇلاش بۆلىكى",
    connected: "ئۇلانغان",
    newTab: "يېڭى بەتكۈچتە ئېچىلىدۇ",
  },
  en: {
    module: "Connection module",
    connected: "Connected",
    newTab: "opens in a new tab",
  },
} as const;

const PricingList: React.FC = () => {
  const { language } = useLanguage();
  const plans = integrations[language];
  const copy = listCopy[language];
  const dir = language === "uy" ? "rtl" : "ltr";

  return (
    <div className={styles.cardGrid}>
      {plans.map((item, index) => {
        const theme = integrationThemes[index] ?? integrationThemes[0];
        const style = {
          "--integration-accent": theme.accent,
          "--integration-rgb": theme.rgb,
          "--integration-ink": theme.ink,
        } as CSSProperties;

        return (
          <article key={item.id} className={styles.card} style={style}>
            <div className={styles.moduleBar}>
              <span className={styles.moduleId}>
                <PlugZap aria-hidden="true" />
                <span dir={dir}>{copy.module}</span>
              </span>
              <bdi>MOD / {String(index + 1).padStart(2, "0")}</bdi>
            </div>

            <div className={styles.iconStage}>
              <span className={styles.iconOffset} aria-hidden="true" />
              {item.icon && (
                <Image
                  src={item.icon}
                  width={item.iconSize || 80}
                  height={item.iconSize || 80}
                  alt=""
                  className={styles.productIcon}
                />
              )}
              <span className={styles.connectedBadge} dir={dir}>
                <i />
                {copy.connected}
              </span>
            </div>

            <div className={styles.cardContent} dir={dir}>
              <h3>{item.title}</h3>
              <p>{item.description}</p>

              <ul>
                {item.features.map((feature) => (
                  <li key={feature}>
                    <span aria-hidden="true">
                      <Check />
                    </span>
                    {feature}
                  </li>
                ))}
              </ul>

              <a
                href={item.ctaUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.cardCta}
                aria-label={`${item.ctaLabel} (${copy.newTab})`}
              >
                {item.ctaLabel}
                <ArrowUpRight aria-hidden="true" />
              </a>
            </div>
          </article>
        );
      })}
    </div>
  );
};

export default PricingList;
