"use client";

import { useMemo } from "react";
import Image from "next/image";
import Heading from "@/components/ui/Heading";
import Section from "@/components/ui/Section";
import Tagline from "@/components/ui/Tagline";
import Button from "@/components/ui/Button";
import { Gradient } from "@/components/design/Roadmap";
import { useLanguage } from "@/lib/i18n/context";
import { check2, grid, loading, roadmap } from "@/lib/constants";

const Roadmap: React.FC = () => {
  const { language } = useLanguage();
  const items = useMemo(() => roadmap[language] || roadmap.uy, [language]);
  const dir = language === "uy" ? "rtl" : "ltr";
  const copy = useMemo(
    () =>
      ({
        uy: {
          tag: "ئىشلىتىشكە تەييارلاندىڭىزمۇ؟",
          title: "قانداق ئىشلىندىغانلىقىنى كۆرۈڭ",
          done: "پۈتتى",
          progress: "سىناقتا",
          cta: "نىشانىمىز",
        },
        en: {
          tag: "Ready to get started?",
          title: "See how it all comes together",
          done: "Shipped",
          progress: "In progress",
          cta: "Our vision",
        },
      })[language] || {
        tag: "ئىشلىتىشكە تەييارلاندىڭىزمۇ؟",
        title: "قانداق ئىشلىندىغانلىقىنى كۆرۈڭ",
        done: "پۈتتى",
        progress: "سىناقتا",
        cta: "نىشانىمىز",
      },
    [language]
  );

  return (
    <Section className="overflow-hidden" id="roadmap">
      <div className="container md:pb-10">
        <Heading
          tag={copy.tag}
          title={<span className="roadmap-title-trace">{copy.title}</span>}
        />
        <div className="relative grid gap-6 md:grid-cols-2 md:gap-4 md:pb-[7rem]">
          {items.map((item) => {
            const status = item.status === "done" ? copy.done : copy.progress;
            const imageClassName = item.imageUrl
              ? `w-full ${
                  item.imageUrl.includes("image-3.png")
                    ? "float-animate scale-75"
                    : ""
                } ${item.imageUrl.includes("image-2.png") ? "pulse-glow" : ""}`
              : "w-full";

            return (
              <div
                className={`md:flex even:md:translate-y-[7rem] p-0.25 rounded-[2.5rem] ${
                  item.colorful ? "bg-conic-gradient" : "bg-n-6"
                }`}
                key={item.id}
              >
                <div className="relative overflow-hidden rounded-[2.4rem] bg-n-8 p-5 sm:p-8 xl:p-15">
                  <div className="absolute top-0 left-0 max-w-full">
                    <Image
                      className="w-full"
                      src={grid}
                      width={550}
                      height={550}
                      alt="Grid"
                    />
                  </div>
                  <div className="relative z-1">
                    <div className="mb-8 flex max-w-[27rem] flex-wrap items-center justify-between gap-3 md:mb-20">
                      <Tagline>{item.date}</Tagline>

                      <div className="flex shrink-0 items-center rounded bg-n-1 px-3 py-1 text-n-8 sm:px-4">
                        <Image
                          className="me-2.5"
                          src={item.status === "done" ? check2 : loading}
                          width={16}
                          height={16}
                          alt={status}
                        />
                        <div className="tagline">{status}</div>
                      </div>
                    </div>

                    <div className="-mx-5 -my-6 mb-8 sm:-mx-8 sm:-my-10 sm:mb-10 xl:-mx-15">
                      {item.videoUrl ? (
                        <video
                          className="w-full rounded-2xl"
                          src={item.videoUrl}
                          width={640}
                          height={420}
                          autoPlay
                          loop
                          muted
                          playsInline
                        />
                      ) : (
                        <Image
                          className={imageClassName}
                          src={item.imageUrl || ""}
                          width={640}
                          height={420}
                          alt={item.title}
                        />
                      )}
                    </div>

                    <h4 className="h4 mb-4" dir={dir}>
                      {item.title}
                    </h4>
                    <p className="body-2 text-n-4" dir={dir}>
                      {item.text}
                    </p>

                    {item.games && (
                      <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:gap-4">
                        {item.games.map((game, index) => (
                          <Button
                            key={index}
                            href={game.url}
                            className="w-full sm:w-auto sm:min-w-[120px]"
                            white
                          >
                            {game.title}
                          </Button>
                        ))}
                      </div>
                    )}

                    {item.links && (
                      <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:gap-4">
                        {item.links.map((link, index) => (
                          <Button
                            key={index}
                            href={link.url}
                            className="w-full sm:w-auto sm:min-w-[120px]"
                            white
                          >
                            {link.title}
                          </Button>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            );
          })}

          <Gradient />
        </div>
        <div className="flex justify-center mt-12 md:mt-15 xl:mt-20">
          <Button href="#">{copy.cta}</Button>
        </div>
      </div>
    </Section>
  );
};

export default Roadmap;
