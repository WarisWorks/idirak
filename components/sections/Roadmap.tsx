"use client";

import { useMemo } from "react";
import Image from "next/image";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "framer-motion";
import { CheckCircle2, Clock } from "lucide-react";
import Heading from "@/components/ui/Heading";
import Section from "@/components/ui/Section";
import Button from "@/components/ui/Button";
import { useLanguage } from "@/lib/i18n/context";
import { roadmap } from "@/lib/constants";

const parallaxRoadmapImages = new Set([
  "/assets/roadmap/image-2.png",
  "/assets/roadmap/image-3.png",
]);

const parallaxSpring = {
  stiffness: 220,
  damping: 22,
  mass: 0.55,
};

interface RoadmapImageProps {
  src: string;
  alt: string;
  parallax: boolean;
}

function RoadmapImage({ src, alt, parallax }: RoadmapImageProps) {
  const prefersReducedMotion = useReducedMotion();
  const rotateX = useSpring(useMotionValue(0), parallaxSpring);
  const rotateY = useSpring(useMotionValue(0), parallaxSpring);
  const x = useSpring(useMotionValue(0), parallaxSpring);
  const y = useSpring(useMotionValue(0), parallaxSpring);
  const enableMotion = parallax && !prefersReducedMotion;

  const resetPosition = () => {
    rotateX.set(0);
    rotateY.set(0);
    x.set(0);
    y.set(0);
  };

  const handlePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    if (!enableMotion || event.pointerType === "touch") {
      return;
    }

    const bounds = event.currentTarget.getBoundingClientRect();
    const horizontal = (event.clientX - bounds.left) / bounds.width - 0.5;
    const vertical = (event.clientY - bounds.top) / bounds.height - 0.5;

    rotateX.set(vertical * -16);
    rotateY.set(horizontal * 18);
    x.set(horizontal * 20);
    y.set(vertical * 14);
  };

  return (
    <div
      className={`group absolute inset-0 ${
        parallax ? "overflow-visible" : "overflow-hidden rounded-2xl bg-n-7"
      }`}
      onPointerMove={handlePointerMove}
      onPointerLeave={resetPosition}
      onPointerCancel={resetPosition}
      style={parallax ? { perspective: "1000px" } : undefined}
    >
      {parallax && (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -inset-5 rounded-[2rem] bg-[radial-gradient(circle,rgb(var(--accent-blue)/0.34),transparent_68%)] opacity-0 blur-2xl transition-opacity duration-300 group-hover:opacity-100"
        />
      )}

      <motion.div
        data-roadmap-image={src}
        className={`absolute inset-0 overflow-hidden rounded-2xl bg-n-7 ${
          parallax
            ? "border border-[color:rgb(var(--accent-blue)/0.24)] shadow-[0_18px_45px_rgb(0_0_0/0.28)] will-change-transform group-hover:shadow-[0_34px_80px_rgb(0_0_0/0.48)]"
            : ""
        }`}
        style={
          enableMotion
            ? {
                rotateX,
                rotateY,
                x,
                y,
                transformStyle: "preserve-3d",
              }
            : undefined
        }
        whileHover={enableMotion ? { scale: 1.14, z: 48 } : undefined}
        transition={{ type: "spring", stiffness: 240, damping: 20 }}
      >
        <Image
          className="h-full w-full object-contain"
          src={src}
          width={640}
          height={360}
          alt={alt}
        />
        {parallax && (
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-br from-white/16 via-transparent to-[color:rgb(var(--accent-blue)/0.18)] opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          />
        )}
      </motion.div>
    </div>
  );
}

const Roadmap: React.FC = () => {
  const { language, dir } = useLanguage();
  const items = useMemo(() => roadmap[language] || roadmap.uy, [language]);
  const copy = useMemo(
    () =>
      ({
        uy: {
          tag: "ئىشلىتىشكە تەييارلاندىڭىزمۇ؟",
          title: "قانداق ئىشلىندىغانلىقىنى كۆرۈڭ",
          kicker: "ئىدراك يېڭىلىنىش يولى",
          done: "پۈتتى",
          progress: "سىناقتا",
          cta: "نىشانىمىز",
        },
        en: {
          tag: "Ready to get started?",
          title: "See how it all comes together",
          kicker: "IDIRAK ROADMAP",
          done: "Shipped",
          progress: "In progress",
          cta: "Our vision",
        },
      })[language] || {
        tag: "ئىشلىتىشكە تەييارلاندىڭىزمۇ؟",
        title: "قانداق ئىشلىندىغانلىقىنى كۆرۈڭ",
        kicker: "ئىدراك يېڭىلىنىش يولى",
        done: "پۈتتى",
        progress: "سىناقتا",
        cta: "نىشانىمىز",
      },
    [language]
  );

  return (
    <Section
      className="overflow-hidden"
      id="roadmap"
      customPaddings="py-14 lg:py-20"
    >
      <div className="container">
        <Heading
          className="mb-8 lg:mb-10"
          tag={copy.tag}
          title={<span className="roadmap-title-trace">{copy.title}</span>}
        />

        <ol
          className="mx-auto grid max-w-6xl grid-cols-1 gap-5 md:grid-cols-2 lg:gap-6"
          dir={dir}
        >
          {items.map((item, index) => {
            const isDone = item.status === "done";
            const status = isDone ? copy.done : copy.progress;

            return (
              <li key={item.id} className="relative h-full hover:z-20">
                <article className="flex h-full flex-col rounded-[1.75rem] border border-n-6 bg-n-8 p-5 sm:p-6">
                  <div className="mb-5 flex items-start justify-between gap-4">
                    <div className="flex min-w-0 items-center gap-3">
                      <span
                        className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full border bg-n-8 ${
                          isDone
                            ? "border-[color:rgb(var(--accent-emerald)/0.4)] text-[color:rgb(var(--accent-emerald))]"
                            : "border-[color:rgb(var(--accent-gold)/0.4)] text-[color:rgb(var(--accent-gold))]"
                        }`}
                      >
                        {isDone ? (
                          <CheckCircle2 aria-hidden="true" className="h-4 w-4" />
                        ) : (
                          <Clock aria-hidden="true" className="h-4 w-4" />
                        )}
                      </span>
                      <div className="min-w-0">
                        <p className="v2-kicker">
                          {copy.kicker} / 0{index + 1}
                        </p>
                        <p className="mt-1 text-sm text-n-4">{item.date}</p>
                      </div>
                    </div>
                    <span
                      className={`inline-flex shrink-0 items-center gap-1.5 rounded-full border px-3 py-1 text-[0.68rem] font-semibold ${
                        isDone
                          ? "border-[color:rgb(var(--accent-emerald)/0.28)] bg-[color:rgb(var(--accent-emerald)/0.1)] text-[color:rgb(var(--accent-emerald))]"
                          : "border-[color:rgb(var(--accent-gold)/0.32)] bg-[color:rgb(var(--accent-gold)/0.12)] text-[color:rgb(var(--accent-gold))]"
                      }`}
                    >
                      {!isDone && (
                        <span className="h-1.5 w-1.5 rounded-full bg-current animate-pulse" />
                      )}
                      {status}
                    </span>
                  </div>

                  <div
                    className={`relative mb-5 aspect-[16/9] shrink-0 ${
                      item.imageUrl && parallaxRoadmapImages.has(item.imageUrl)
                        ? "overflow-visible"
                        : "overflow-hidden rounded-2xl bg-n-7"
                    }`}
                  >
                    {item.videoUrl ? (
                      <video
                        className="h-full w-full object-contain"
                        src={item.videoUrl}
                        width={640}
                        height={360}
                        autoPlay
                        loop
                        muted
                        playsInline
                      />
                    ) : (
                      <RoadmapImage
                        src={item.imageUrl || ""}
                        alt={item.title}
                        parallax={
                          !!item.imageUrl &&
                          parallaxRoadmapImages.has(item.imageUrl)
                        }
                      />
                    )}
                  </div>

                  <h3 className="mb-2 text-xl font-semibold text-n-1 sm:text-2xl">
                    {item.title}
                  </h3>
                  <p className="body-2 text-n-4">{item.text}</p>

                  {item.games && (
                    <div className="mt-auto flex flex-wrap gap-3 pt-5">
                      {item.games.map((game, i) => (
                        <Button
                          key={i}
                          href={game.url}
                          className="min-w-[112px] flex-1 sm:flex-none"
                          white
                        >
                          {game.title}
                        </Button>
                      ))}
                    </div>
                  )}

                  {item.links && (
                    <div className="mt-auto flex flex-wrap gap-3 pt-5">
                      {item.links.map((link, i) => (
                        <Button
                          key={i}
                          href={link.url}
                          className="min-w-[112px] flex-1 sm:flex-none"
                          white
                        >
                          {link.title}
                        </Button>
                      ))}
                    </div>
                  )}
                </article>
              </li>
            );
          })}
        </ol>

        <div className="mt-10 flex justify-center lg:mt-12">
          <Button href="#">{copy.cta}</Button>
        </div>
      </div>
    </Section>
  );
};

export default Roadmap;
