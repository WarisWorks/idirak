"use client";

import { useMemo } from "react";
import Section from "@/components/ui/Section";
import Heading from "@/components/ui/Heading";
import ViewportVideo from "@/components/ui/ViewportVideo";
import { useLanguage } from "@/lib/i18n/context";

const AIVideos: React.FC = () => {
  const { language } = useLanguage();
  const copy = useMemo(
    () =>
      ({
        uy: {
          title: "AI ۋىدىئولار",
          text: "سۈنئىي ئىدراكنىڭ كۈچلۈك ئىقتىدارلىرىنى كۆرۈڭ",
          video1Title: "ئىلاستىك دۇنيا",
          video2Title: "ئىدراك ئاۋاز سېستىمىسى",
          video3Title: "AI ھەرىكەتلەندۈرۈش",
          video4Title: "ئىدراكلىك روبوت",
          video5Title: "ئىدراكلىق مەھسۇلاتلار",
          video6Title: "مەدەنىيەت + ئىدراك = AI",
        },
        en: {
          title: "AI Demo Videos",
          text: "Explore the powerful capabilities of artificial intelligence",
          video1Title: "AI Advanced Technology",
          video2Title: "Smart System",
          video3Title: "Future AI World",
          video4Title: "Emerging AI",
          video5Title: "AI Innovation",
          video6Title: "Intelligent World",
        },
      })[language] || {
        title: "AI ۋىدىئولار",
        text: "سۈنئىي ئىدراكنىڭ كۈچلۈك ئىقتىدارلىرىنى كۆرۈڭ",
        video1Title: "ئىلاستىك دۇنيا",
        video2Title: "ئىدراك ئاۋاز سېستىمىسى",
        video3Title: "AI ھەرىكەتلەندۈرۈش",
        video4Title: "ئىدراكلىك روبوت",
        video5Title: "ئىدراكلىق مەھسۇلاتلار",
        video6Title: "مەدەنىيەت + ئىدراك = AI",
      },
    [language]
  );

  const dir = language === "uy" ? "rtl" : "ltr";

  const videos = [
    { src: "/assets/ai-v/v-1.mp4", title: copy.video1Title },
    { src: "/assets/ai-v/v-2.mp4", title: copy.video2Title },
    { src: "/assets/ai-v/v-3.mp4", title: copy.video3Title },
    { src: "/assets/ai-v/v-4.mp4", title: copy.video4Title },
    { src: "/assets/ai-v/v-5.mp4", title: copy.video5Title },
    { src: "/assets/ai-v/v-6.mp4", title: copy.video6Title },
  ];

  return (
    <Section id="ai-videos">
      <div className="container">
        <Heading
          title={<span className="ai-glow">{copy.title}</span>}
          text={copy.text}
        />
        <div className="relative" dir={dir}>
          <div className="grid gap-6 lg:grid-cols-3 md:grid-cols-2 grid-cols-1">
            {videos.map((video, index) => (
              <div
                key={index}
                className="relative p-6 bg-n-7 border border-n-1/10 rounded-3xl overflow-hidden group hover:border-n-1/20 transition-all duration-300"
              >
                <h4 className="h5 mb-4 text-center">{video.title}</h4>
                <div className="relative h-[20rem] bg-n-8 rounded-xl overflow-hidden mb-4">
                  <ViewportVideo
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    src={video.src}
                    poster={video.src.replace(/\.mp4$/, "-poster.jpg")}
                    width={400}
                    height={300}
                    loop
                    muted
                    playsInline
                    aria-label={video.title}
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-n-8/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Section>
  );
};

export default AIVideos;
