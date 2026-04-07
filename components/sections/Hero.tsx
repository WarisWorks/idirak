"use client";

import { useMemo, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ScrollParallax } from "react-just-parallax";
import Section from "@/components/ui/Section";
import Button from "@/components/ui/Button";
import Generating from "@/components/ui/Generating";
import Notification from "@/components/ui/Notification";
import CompanyLogo from "@/components/ui/CompanyLogo";
import { BackgroundCircles, BottomLine, Gradient } from "@/components/design/Hero";
import { useLanguage } from "@/lib/i18n/context";
import { heroCurve, heroIcons } from "@/lib/constants";

const heroCopy = {
  uy: {
    lines: ["Idirak", "ئۇيغۇرچە سۈنئىي ئىدراك"],
    highlight: "پلاتفورمىسى",
    description:
      "Idirak بولسا ئۇيغۇرچە سۈنئىي ئىدراك (AI) پلاتفورمىسى بولۇپ، ئۇيغۇرچە تەرجىمە، ئاۋاز تونۇش، رەسىم لايىھىلەش ۋە باشقا AI قوراللىرىنى تەمىنلەيدۇ.",
    domainNote:
      "رەسمىي تور نامى idirak.com. «Idirak» نىڭ ئۇيغۇرچە يېزىلىشى «ئىدراك».",
    cta: "باشلاش",
    notificationTitle: "رەسىم ھاسىللىنىۋاتىدۇ",
  },
  en: {
    lines: ["Idirak", "Uyghur AI"],
    highlight: "Platform",
    description:
      "Idirak is the leading Uyghur AI platform offering translation, voice recognition, image generation, and comprehensive AI tools designed for the Uyghur language community.",
    domainNote:
      "Official domain: idirak.com. Idirak is spelled I-D-I-R-A-K and written as ئىدراك in Uyghur.",
    cta: "Get started",
    notificationTitle: "Generating artwork",
  },
};

export default function Hero() {
  const parallaxRef = useRef<HTMLDivElement>(null);
  const [videoLoaded, setVideoLoaded] = useState(false);
  const { language } = useLanguage();
  const copy = useMemo(() => heroCopy[language] || heroCopy.uy, [language]);
  const textDirection = language === "uy" ? "rtl" : "ltr";

  const scrollToFeatures = () => {
    const element = document.getElementById("features");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <Section
      className="pt-[12rem] -mt-[5.25rem] relative overflow-hidden"
      crosses
      crossesOffset="lg:translate-y-[5.25rem]"
      customPaddings="pt-0"
      id="hero"
    >
      {/* Background Video */}
      <div className="absolute inset-0 w-full h-full -z-10">
        {/* Loading placeholder */}
        {!videoLoaded && (
          <div className="absolute inset-0 bg-n-8 animate-pulse" />
        )}
        <video
          src="https://pub-e996a69c756e4a53b179008287248f05.r2.dev/hero-9.mp4"
          className={`w-full h-full object-cover transition-opacity duration-500 ${videoLoaded ? 'opacity-100' : 'opacity-0'}`}
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
          onLoadedData={() => setVideoLoaded(true)}
        />
      </div>

      <div className="container relative" ref={parallaxRef}>
        <div className="relative z-1 max-w-[62rem] mx-auto text-center mb-[4rem] md:mb-20 lg:mb-[6rem]">
          <h1 className="h1 mb-6 hero-title-glow" dir={textDirection}>
            {copy.lines.map((line, index) => (
              <span key={`${line}-${index}`} className="block">
                {line}
              </span>
            ))}
            <span className="inline-block relative w-full">
              {copy.highlight}
              <Image
                src={heroCurve}
                className="absolute top-full left-0 w-full xl:-mt-2"
                width={624}
                height={28}
                alt="Curve"
                style={{ width: "100%", height: "auto" }}
              />
            </span>
          </h1>
          <p
            className="text-xl max-w-3xl mx-auto mb-6 text-white lg:mb-8 bg-black/60 backdrop-blur-md px-8 py-6 rounded-xl font-medium shadow-lg"
            dir={textDirection}
          >
            {copy.description}
          </p>
          <Button onClick={scrollToFeatures} white>
            {copy.cta}
          </Button>
          <div className="flex flex-wrap justify-center gap-4 mt-6 text-sm">
            <Link
              href="/what-is-idirak"
              className="text-n-3 hover:text-color-1 transition-colors underline-offset-4 hover:underline"
            >
              {language === "uy" ? "ئىدراك ھەققىدە →" : "About Idirak →"}
            </Link>
            <span className="text-n-5">|</span>
            <Link
              href="/uyghur-ai"
              className="text-n-3 hover:text-color-1 transition-colors underline-offset-4 hover:underline"
            >
              {language === "uy" ? "ئۇيغۇر AI قوراللىرى →" : "Uyghur AI Tools →"}
            </Link>
          </div>
          <p
            className="mt-4 text-sm text-n-3/90"
            dir={textDirection}
          >
            {copy.domainNote}
          </p>
        </div>

        <div
          style={{ direction: textDirection }}
          className="relative max-w-[23rem] mx-auto md:max-w-5xl xl:mb-24"
        >
          <div className="relative z-1 p-0.5 rounded-2xl bg-conic-gradient">
            <div className="relative bg-n-8 rounded-[1rem]">
              <div className="h-[1.4rem] bg-n-10 rounded-t-[0.9rem]" />
              <div className="aspect-[33/40] rounded-b-[0.9rem] overflow-hidden md:aspect-[688/490] lg:aspect-[1024/490]">
                <video
                  src="/assets/ai-v/uyghur-ai.mp4"
                  className="w-full h-full object-cover scale-[1.7] translate-y-[8%] md:scale-[1] md:-translate-y-[10%] lg:-translate-y-[23%]"
                  width={1024}
                  height={490}
                  autoPlay
                  loop
                  muted
                  playsInline
                  aria-label="Uyghur AI Demo"
                />
                <Generating className="absolute left-4 right-30 bottom-5 md:right-1/2 md:left-auto md:bottom-8 md:w-[31rem] md:translate-x-1/2" />
                <ScrollParallax isAbsolutelyPositioned>
                  <ul className="hidden absolute -left-[5.5rem] bottom-[7.5rem] px-1 py-1 bg-n-9/40 backdrop-blur border-n-1/10 rounded-2xl xl:flex">
                    {heroIcons.map((icon, index) => (
                      <li className="p-5" key={index}>
                        <Image src={icon} width={24} height={25} alt="icon" style={{ width: "auto", height: "auto" }} />
                      </li>
                    ))}
                  </ul>
                </ScrollParallax>

                <ScrollParallax isAbsolutelyPositioned>
                  <Notification
                    className="hidden absolute -right-[5.5rem] bottom-[11rem] w-[20rem] xl:flex"
                    title={copy.notificationTitle}
                  />
                </ScrollParallax>
              </div>
            </div>

            <Gradient />
          </div>
          <BackgroundCircles parallaxRef={parallaxRef} />
        </div>
        <CompanyLogo className="hidden relative z-10 mt-20 lg:block" />
      </div>
      <BottomLine />
    </Section>
  );
}
