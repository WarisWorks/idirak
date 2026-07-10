"use client";

import { useMemo, useRef, useEffect } from "react";
import Image from "next/image";
import Section from "@/components/ui/Section";
import Heading from "@/components/ui/Heading";
import Generating from "@/components/ui/Generating";
import {
  PhotoChatMessage,
  Gradient,
  VideoBar,
  VideoChatMessage,
} from "@/components/design/Services";
import { useLanguage } from "@/lib/i18n/context";
import {
  service1,
  service2,
  service3,
  check,
  brainwaveServices,
  brainwaveServicesIcons,
} from "@/lib/constants";

const Services: React.FC = () => {
  const { language } = useLanguage();
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (video) {
      video.play().catch(() => {
        // Autoplay was prevented, will show paused state
      });
    }

    // Reset video when switching between mobile/desktop
    let wasMobile = window.innerWidth < 768;
    const handleResize = () => {
      const isMobile = window.innerWidth < 768;
      if (isMobile !== wasMobile && video) {
        video.currentTime = 0;
        video.play().catch(() => {});
        wasMobile = isMobile;
      }
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);
  const copy = useMemo(
    () =>
      ({
        uy: {
          title: "ئىجادكارلار ئۈچۈن ياسالغان AI",
          text: "سۈنئىي ئىدراك قوللىنىشچان پروگراممىلارنىڭ يوشۇرۇن كۈچىنى ئاچىدۇ",
          aiTitle: "سۈنئ‍ىي ئىدراك",
          aiText: "كۈچلۈك مەنبە سىزنىڭ خىزمىتىڭزگە ئاسانلىق يارىتىدۇ",
          imageTitle: "رەسىم سۈزۈكلەشتۈرۈش",
          imageText:
            "غۇۋا، تۇتۇق رەسىملەرنى ئاسانلا يۇقىرى ئىنىقلىقتىكى رەسىمگە ئايلاندۇرالايسىز",
          videoTitle: "ۋىدىئو ھاسىللىغۇچ",
          videoText:
            "ئەڭ كۈچلۈك ۋىدىئو تەھرىرلىگۈچ، سۈنئىي ئىدراكتا ھوللىۋود فىلىملىرىنى ئۆيىڭىزدىلا ئىشلىيەلەيسىز",
        },
        en: {
          title: "AI built for creators",
          text: "Reveal the hidden power of AI-enabled creative tools.",
          aiTitle: "AI assistant",
          aiText: "Powerful resources that work effortlessly for you.",
          imageTitle: "Image enhancement",
          imageText:
            "Sharpen blurry shots into crisp, high-resolution visuals in one click.",
          videoTitle: "Video generator",
          videoText:
            "Hollywood-level editing tools let you craft cinematic stories at home.",
        },
      })[language] || {
        title: "ئىجادكارلار ئۈچۈن ياسالغان AI",
        text: "سۈنئىي ئىدراك قوللىنىشچان پروگراممىلارنىڭ يوشۇرۇن كۈچىنى ئاچىدۇ",
        aiTitle: "سۈنئ‍ىي ئىدراك",
        aiText: "كۈچلۈك مەنبە سىزنىڭ خىزمىتىڭزگە ئاسانلىق يارىتىدۇ",
        imageTitle: "رەسىم سۈزۈكلەشتۈرۈش",
        imageText:
          "غۇۋا، تۇتۇق رەسىملەرنى ئاسانلا يۇقىرى ئىنىقلىقتىكى رەسىمگە ئايلاندۇرالايسىز",
        videoTitle: "ۋىدىئو ھاسىللىغۇچ",
        videoText:
          "ئەڭ كۈچلۈك ۋىدىئو تەھرىرلىگۈچ، سۈنئىي ئىدراكتا ھوللىۋود فىلىملىرىنى ئۆيىڭىزدىلا ئىشلىيەلەيسىز",
      },
    [language]
  );

  const services = useMemo(
    () => brainwaveServices[language] || brainwaveServices.uy,
    [language]
  );
  const dir = language === "uy" ? "rtl" : "ltr";

  return (
    <Section className="overflow-hidden" id="how-to-use">
      <div className="container">
        <Heading
          title={<span className="services-title-sheen">{copy.title}</span>}
          text={copy.text}
        />
        <div className="relative">
          <div
            className="relative z-1 mb-5 flex min-h-[34rem] items-end overflow-hidden rounded-3xl border border-n-1/10 p-5 sm:min-h-[36rem] sm:items-center sm:p-8 lg:min-h-[39rem] lg:p-16 xl:min-h-[46rem] xl:p-20"
            style={{ direction: dir }}
          >
            <div className="pointer-events-none absolute inset-0 h-full w-full md:w-3/5 xl:w-auto">
              <Image
                className="h-full w-full object-cover object-center md:object-right"
                width={800}
                height={730}
                alt="Smartest AI"
                src={service1}
              />
            </div>
            <div className="relative z-1 ms-auto w-full max-w-[19rem] rounded-2xl bg-n-8/70 p-4 backdrop-blur-md sm:bg-transparent sm:p-0 sm:backdrop-blur-none">
              <h4 className="h4 mb-4">{copy.aiTitle}</h4>
              <p className="body-2 mb-[3rem] text-n-3">{copy.aiText}</p>
              <ul className="body-2">
                {services.map((item, index) => (
                  <li
                    key={index}
                    className="flex items-start py-4 border-t border-n-6"
                  >
                    <Image
                      className="me-3 mt-0.5 shrink-0"
                      width={24}
                      height={24}
                      src={check}
                      alt="check"
                    />
                    <p>{item}</p>
                  </li>
                ))}
              </ul>
            </div>
            <Generating className="absolute inset-x-4 bottom-4 border border-n-1 sm:inset-x-auto sm:left-1/2 sm:w-[24rem] sm:max-w-[calc(100%_-_2rem)] sm:-translate-x-1/2 lg:bottom-8" />
          </div>

          <div className="relative z-1 grid gap-5 lg:grid-cols-2">
            <div className="relative min-h-[31rem] overflow-hidden rounded-3xl border border-n-1/10 sm:min-h-[36rem] lg:min-h-[39rem]">
              <div className="absolute inset-0">
                <Image
                  src={service2}
                  className="h-full w-full object-cover"
                  width={630}
                  height={750}
                  alt="AI robot"
                />
              </div>

              <div
                className="absolute inset-0 flex flex-col justify-end bg-gradient-to-b from-n-8/0 to-n-8/90 p-5 sm:p-8 lg:p-15"
                dir={dir}
              >
                <h4 className="h4 mb-4">{copy.imageTitle}</h4>
                <p className="body-2 mb-[3rem] text-n-3">{copy.imageText}</p>
              </div>
              <PhotoChatMessage />
            </div>
            <div
              className="overflow-hidden rounded-3xl bg-n-7 p-3 sm:p-4 lg:min-h-[46rem]"
              dir={dir}
            >
              <div className="px-2 py-8 sm:px-4 sm:py-10 xl:px-8 xl:py-12">
                <h4 className="h4 mb-4">
                  <span className="ai-glow">{copy.videoTitle}</span>
                </h4>
                <p className="body-2 mb-[2rem] text-n-3">{copy.videoText}</p>
                <ul className="flex items-center justify-between gap-2">
                  {brainwaveServicesIcons.map((item, index) => (
                    <li
                      key={index}
                      className={`rounded-2xl flex items-center justify-center ${index === 2 ? "w-[3rem] h-[3rem] p-0.25 bg-conic-gradient md:w-[4.5rem] md:h-[4.5rem]" : "flex w-10 h-10 bg-n-6 md:w-15 md:h-15"}`}
                    >
                      <div
                        className={
                          index === 2
                            ? "flex items-center justify-center w-full h-full bg-n-7 rounded-[1rem]"
                            : ""
                        }
                      >
                        <Image src={item} width={24} height={24} alt={item} />
                      </div>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="relative h-[17rem] overflow-hidden rounded-xl bg-n-8 sm:h-[20rem] md:h-[25rem]">
                <video
                  ref={videoRef}
                  className="w-full h-full object-cover"
                  src={`${service3}?v=3`}
                  width={520}
                  height={400}
                  autoPlay
                  loop
                  muted
                  playsInline
                  preload="auto"
                  disablePictureInPicture
                  disableRemotePlayback
                  aria-label="Cool Robot"
                />
                <VideoChatMessage />
                <VideoBar />
              </div>
            </div>
          </div>
          <Gradient />
        </div>
      </div>
    </Section>
  );
};

export default Services;
