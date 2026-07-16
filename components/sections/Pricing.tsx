"use client";

import { ArrowUpRight, Network, RadioTower } from "lucide-react";
import Heading from "@/components/ui/Heading";
import Section from "@/components/ui/Section";
import { useLanguage } from "@/lib/i18n/context";
import PricingList from "./PricingList";
import styles from "./Pricing.module.css";

const pricingCopy = {
  uy: {
    tag: "قوراللىرىڭىز بىلەن بىللە ئىشلىتىڭ",
    title: "خاتىرە، تەگسىز ۋە تەگلىكلەرگە ئۇلىنىدۇ",
    text: "ئىدراك قوراللىرى ئارىسىدا تېز يۆتكىلىپ، خاتىرە، رەسىم ۋە ئىجادىي خىزمەتلىرىڭىزنى بىر يەردىن باشقۇرۇڭ.",
    system: "ئۇلىنىش كونترول مەركىزى",
    online: "ھەممىسى ئاكتىپ",
    routes: "3 ئۇلىنىش لىنىيەسى تەييار",
    link: "بارلىق قوراللارنى كۆرۈڭ",
    ports: ["خاتىرە", "تەگسىز", "تەگلىك"],
  },
  en: {
    tag: "Works with your tools",
    title: "Connect to Memory, Borderless, Wallpapers and more",
    text: "Move quickly between Idirak tools and manage notes, images, and creative work from one connected system.",
    system: "Integration control bus",
    online: "All systems active",
    routes: "3 connection routes ready",
    link: "Explore all tools",
    ports: ["Memory", "Borderless", "Wallpapers"],
  },
} as const;

const Pricing: React.FC = () => {
  const { language } = useLanguage();
  const copy = pricingCopy[language];
  const dir = language === "uy" ? "rtl" : "ltr";

  return (
    <Section className={styles.section} id="integrations">
      <div className={styles.blocks} aria-hidden="true">
        <span className={styles.cyanBlock} />
        <span className={styles.magentaBlock} />
        <span className={styles.orangeBlock} />
      </div>

      <div className="container relative z-2">
        <div className={styles.bus}>
          <div className={styles.busIdentity}>
            <span className={styles.busIcon} aria-hidden="true">
              <Network />
            </span>
            <span dir={dir}>
              <small dir="ltr">IDIRAK / LINK OS</small>
              <strong>{copy.system}</strong>
            </span>
          </div>

          <div className={styles.ports} aria-hidden="true">
            {copy.ports.map((port, index) => (
              <span key={port} className={styles.port} data-port={index} dir={dir}>
                <i />
                {port}
              </span>
            ))}
          </div>

          <div className={styles.busStatus} dir={dir}>
            <bdi>03</bdi>
            <span>
              <i aria-hidden="true" />
              {copy.online}
            </span>
          </div>
        </div>

        <Heading
          className={styles.heading}
          tag={copy.tag}
          title={copy.title}
          text={copy.text}
        />

        <PricingList />

        <div className={styles.footerBar}>
          <span dir={dir}>
            <RadioTower aria-hidden="true" />
            {copy.routes}
          </span>
          <a href="#projects" dir={dir}>
            {copy.link}
            <ArrowUpRight aria-hidden="true" />
          </a>
        </div>
      </div>
    </Section>
  );
};

export default Pricing;
