"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import {
  Bot,
  CircuitBoard,
  ScanLine,
  Sparkles,
  WandSparkles,
} from "lucide-react";
import Section from "@/components/ui/Section";
import Heading from "@/components/ui/Heading";
import Generating from "@/components/ui/Generating";
import {
  PhotoChatMessage,
  VideoBar,
  VideoChatMessage,
} from "@/components/design/Services";
import { useLanguage } from "@/lib/i18n/context";
import {
  service1,
  serviceBefore,
  serviceAfter,
  service3,
  check,
  brainwaveServices,
  brainwaveServicesIcons,
} from "@/lib/constants";
import styles from "./Services.module.css";

const servicesCopy = {
  uy: {
    tag: "ئىجادىي سۈنئىي ئەقىل",
    title: "ئىجادكارلار ئۈچۈن ياسالغان AI",
    text: "سۈنئىي ئىدراك قوللىنىشچان پروگراممىلارنىڭ يوشۇرۇن كۈچىنى ئاچىدۇ",
    suite: "ئىجادىي AI سىستېمىسى",
    online: "سىستېما ئىشلەۋاتىدۇ",
    engine: "كۆپ موداللىق ئىجادىي ماتور",
    aiTitle: "سۈنئ‍ىي ئىدراك",
    aiText: "كۈچلۈك مەنبە سىزنىڭ خىزمىتىڭزگە ئاسانلىق يارىتىدۇ",
    visionSystem: "AI كۆرۈش سىستېمىسى",
    context: "مەزمۇن ماسلاشتى",
    imageTitle: "رەسىم سۈزۈكلەشتۈرۈش",
    imageText:
      "غۇۋا، تۇتۇق رەسىملەرنى ئاسانلا يۇقىرى ئىنىقلىقتىكى رەسىمگە ئايلاندۇرالايسىز",
    motionSystem: "AI ۋىدىئو سىستېمىسى",
    videoTitle: "ۋىدىئو ھاسىللىغۇچ",
    videoText:
      "ئەڭ كۈچلۈك ۋىدىئو تەھرىرلىگۈچ، سۈنئىي ئىدراكتا ھوللىۋود فىلىملىرىنى ئۆيىڭىزدىلا ئىشلىيەلەيسىز",
    assistantAlt: "ئىدراك سۈنئىي ئىدراك ياردەمچىسى",
    beforeAlt: "سۈزۈك بولمىغان ئەسلى رەسىم",
    afterAlt: "سۈنئىي ئىدراك ئارقىلىق سۈزۈكلەشتۈرۈلگەن رەسىم",
    beforeLabel: "ئەسلى",
    afterLabel: "AI نەتىجىسى",
    videoAlt: "سۈنئىي ئىدراك ۋىدىئو ھاسىللاش كۆرۈنۈشى",
  },
  en: {
    tag: "Creative intelligence",
    title: "AI built for creators",
    text: "Reveal the hidden power of AI-enabled creative tools.",
    suite: "Creative AI system",
    online: "System online",
    engine: "Multimodal creative engine",
    aiTitle: "AI assistant",
    aiText: "Powerful resources that work effortlessly for you.",
    visionSystem: "AI vision system",
    context: "Context synchronized",
    imageTitle: "Image enhancement",
    imageText:
      "Sharpen blurry shots into crisp, high-resolution visuals in one click.",
    motionSystem: "AI motion system",
    videoTitle: "Video generator",
    videoText:
      "Hollywood-level editing tools let you craft cinematic stories at home.",
    assistantAlt: "Idirak AI creative assistant",
    beforeAlt: "Original blurry photo",
    afterAlt: "AI-enhanced sharp result",
    beforeLabel: "Before",
    afterLabel: "AI Enhanced",
    videoAlt: "AI video generation preview",
  },
} as const;

const Services: React.FC = () => {
  const { language } = useLanguage();
  const videoRef = useRef<HTMLVideoElement>(null);
  const copy = servicesCopy[language];
  const services = brainwaveServices[language];
  const dir = language === "uy" ? "rtl" : "ltr";

  useEffect(() => {
    const video = videoRef.current;
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

    const syncVideoPlayback = () => {
      if (!video) return;

      if (motionQuery.matches) {
        video.pause();
        video.currentTime = 0;
        return;
      }

      video.play().catch(() => {
        // Autoplay was prevented, so the video remains on its first frame.
      });
    };

    syncVideoPlayback();
    motionQuery.addEventListener("change", syncVideoPlayback);

    let wasMobile = window.innerWidth < 768;
    const handleResize = () => {
      const isMobile = window.innerWidth < 768;
      if (isMobile !== wasMobile && video && !motionQuery.matches) {
        video.currentTime = 0;
        video.play().catch(() => {});
        wasMobile = isMobile;
      }
    };

    window.addEventListener("resize", handleResize);
    return () => {
      window.removeEventListener("resize", handleResize);
      motionQuery.removeEventListener("change", syncVideoPlayback);
    };
  }, []);

  return (
    <Section className={styles.section} id="how-to-use">
      <div aria-hidden="true" className={`v2-neural-grid ${styles.grid}`} />
      <div aria-hidden="true" className={`${styles.aurora} ${styles.auroraOne}`} />
      <div aria-hidden="true" className={`${styles.aurora} ${styles.auroraTwo}`} />

      <div className="container relative z-1">
        <Heading
          className={styles.heading}
          tag={copy.tag}
          title={<span className="services-title-sheen">{copy.title}</span>}
          text={copy.text}
        />

        <div className={styles.scene}>
          <article className={styles.heroCard}>
            <span aria-hidden="true" className={`${styles.corner} ${styles.cornerTop}`} />
            <span aria-hidden="true" className={`${styles.corner} ${styles.cornerBottom}`} />

            <div className={styles.topbar}>
              <div className={styles.brand}>
                <span className={styles.brandIcon}>
                  <CircuitBoard aria-hidden="true" className="h-4 w-4" />
                </span>
                <div dir={dir}>
                  <p className={styles.brandName}>Idirak Intelligence</p>
                  <p className={styles.brandMeta}>{copy.suite} · V2.0</p>
                </div>
              </div>

              <div className={styles.online} dir={dir}>
                <span className={styles.onlinePulse} aria-hidden="true">
                  <span />
                </span>
                <span>{copy.online}</span>
              </div>
            </div>

            <div className={styles.heroCanvas}>
              <div className={styles.portraitPane}>
                <div aria-hidden="true" className={styles.portraitHalo} />
                <Image
                  className={styles.portrait}
                  width={1024}
                  height={1536}
                  alt={copy.assistantAlt}
                  src={service1}
                  sizes="(min-width: 1024px) 48vw, 100vw"
                />
                <div aria-hidden="true" className={styles.portraitFade} />
                <div aria-hidden="true" className={styles.scanSweep} />

                <div className={styles.visionHud} dir={dir}>
                  <span className={styles.hudIcon}>
                    <ScanLine aria-hidden="true" className="h-4 w-4" />
                  </span>
                  <span>
                    <small>{copy.visionSystem}</small>
                    <strong>{copy.context}</strong>
                  </span>
                  <bdi>98.6%</bdi>
                </div>
              </div>

              <div className={styles.copyPanel} dir={dir}>
                <span className={styles.engineLabel}>
                  <Bot aria-hidden="true" className="h-4 w-4" />
                  {copy.engine}
                </span>
                <h3 className={styles.aiTitle}>
                  {copy.aiTitle}
                  <span aria-hidden="true" className={styles.titleSpark} />
                </h3>
                <p className={styles.aiText}>{copy.aiText}</p>

                <ul className={styles.capabilities}>
                  {services.map((item, index) => (
                    <li key={item} className={styles.capability}>
                      <span className={styles.checkIcon}>
                        <Image width={18} height={18} src={check} alt="" />
                      </span>
                      <span>{item}</span>
                      <bdi className={styles.capabilityIndex}>
                        {String(index + 1).padStart(2, "0")}
                      </bdi>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <Generating
              className={`${styles.promptDock} absolute inset-x-4 bottom-5 border sm:inset-x-auto sm:left-1/2 sm:w-[28rem] sm:max-w-[calc(100%_-_2rem)] sm:-translate-x-1/2 lg:bottom-7`}
            />
          </article>

          <div className={styles.cardGrid}>
            <article className={styles.mediaCard}>
              <div className={styles.mediaImage}>
                <div className={styles.compareStage}>
                  <Image
                    src={serviceBefore}
                    fill
                    className={`${styles.compareLayer} ${styles.compareBefore}`}
                    alt={copy.beforeAlt}
                    sizes="(min-width: 1024px) 50vw, 100vw"
                  />
                  <div className={styles.compareAfterMask}>
                    <Image
                      src={serviceAfter}
                      fill
                      className={`${styles.compareLayer} ${styles.compareAfter}`}
                      alt={copy.afterAlt}
                      sizes="(min-width: 1024px) 50vw, 100vw"
                    />
                  </div>
                  <span aria-hidden="true" className={styles.compareDivider} />
                  <span
                    aria-hidden="true"
                    className={`${styles.compareTag} ${styles.compareTagBefore}`}
                  >
                    {copy.beforeLabel}
                  </span>
                  <span
                    aria-hidden="true"
                    className={`${styles.compareTag} ${styles.compareTagAfter}`}
                  >
                    {copy.afterLabel}
                  </span>
                </div>
              </div>

              <div className={styles.mediaTopbar} aria-hidden="true">
                <span className={styles.productBadge}>
                  <Sparkles className="h-3.5 w-3.5" />
                  {copy.visionSystem}
                </span>
                <span className={styles.liveBadge}>
                  <i /> LIVE
                </span>
              </div>

              <div className={styles.mediaOverlay} dir={dir}>
                <span className={styles.cardNumber}>01 / VISION</span>
                <h3 className={styles.cardTitle}>{copy.imageTitle}</h3>
                <p className={styles.cardText}>{copy.imageText}</p>
              </div>
              <PhotoChatMessage />
            </article>

            <article className={styles.motionCard} dir={dir}>
              <div className={styles.motionHeader}>
                <span className={styles.engineLabel}>
                  <WandSparkles aria-hidden="true" className="h-4 w-4" />
                  {copy.motionSystem}
                </span>
                <span className={styles.cardNumber}>02 / MOTION</span>

                <h3 className={styles.cardTitle}>
                  <span className="ai-glow">{copy.videoTitle}</span>
                </h3>
                <p className={styles.cardText}>{copy.videoText}</p>

                <ul className={styles.iconRail} aria-hidden="true">
                  {brainwaveServicesIcons.map((item, index) => (
                    <li
                      key={item}
                      className={`${styles.iconItem} ${index === 2 ? styles.iconActive : ""}`}
                    >
                      <Image src={item} width={22} height={22} alt="" />
                    </li>
                  ))}
                </ul>
              </div>

              <div className={styles.videoShell}>
                <video
                  ref={videoRef}
                  className="h-full w-full object-cover"
                  src={`${service3}?v=3`}
                  width={520}
                  height={400}
                  autoPlay
                  loop
                  muted
                  playsInline
                  preload="metadata"
                  disablePictureInPicture
                  disableRemotePlayback
                  aria-label={copy.videoAlt}
                />
                <span aria-hidden="true" className={styles.videoScan} />
                <VideoChatMessage />
                <VideoBar />
              </div>
            </article>
          </div>
        </div>
      </div>
    </Section>
  );
};

export default Services;
