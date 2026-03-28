"use client";

import { useMemo, useRef, useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { useLanguage } from "@/lib/i18n/context";
import { benefits } from "@/lib/constants";

const copy = {
  uy: {
    heading: "ئىدراك قوراللىرى",
    subheading: "سۈنئىي ئىدراك تېخنىكىسى بىلەن قوللانمىلارنى كەشىپ قىلىڭ",
    cta: "ئاۋازنى تېكىستقا",
  },
  en: {
    heading: "Idirak Tools",
    subheading: "Discover AI-powered applications for the Uyghur language",
    cta: "Try it",
  },
};

// 3D Tilt Card Component
function TiltCard({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [transform, setTransform] = useState("");
  const [glarePosition, setGlarePosition] = useState({ x: 50, y: 50 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const rotateX = (y - centerY) / 10;
    const rotateY = (centerX - x) / 10;

    setTransform(
      `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`
    );
    setGlarePosition({
      x: (x / rect.width) * 100,
      y: (y / rect.height) * 100,
    });
  };

  const handleMouseLeave = () => {
    setTransform("");
    setGlarePosition({ x: 50, y: 50 });
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`relative transition-transform duration-200 ease-out ${className}`}
      style={{ transform }}
    >
      {/* Glare effect */}
      <div
        className="absolute inset-0 opacity-0 group-hover:opacity-20 transition-opacity duration-300 pointer-events-none rounded-2xl"
        style={{
          background: `radial-gradient(circle at ${glarePosition.x}% ${glarePosition.y}%, rgba(255,255,255,0.3) 0%, transparent 60%)`,
        }}
      />
      {children}
    </div>
  );
}

// Animated counter for stats
function useScrollAnimation() {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => observer.disconnect();
  }, []);

  return { ref, isVisible };
}

export default function Benefits() {
  const { language, dir } = useLanguage();
  const { ref: sectionRef, isVisible } = useScrollAnimation();

  const localCopy = useMemo(() => copy[language] || copy.uy, [language]);
  const cards = useMemo(() => benefits[language] || benefits.uy, [language]);

  return (
    <section
      id="features"
      className="py-20 lg:py-32 relative overflow-hidden"
      dir={dir}
      ref={sectionRef}
    >
      {/* Animated background gradient */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-1/4 -left-1/4 w-1/2 h-1/2 bg-color-1/10 rounded-full blur-[120px] animate-pulse" />
        <div className="absolute bottom-1/4 -right-1/4 w-1/2 h-1/2 bg-color-2/10 rounded-full blur-[120px] animate-pulse delay-1000" />
      </div>

      <div className="container">
        {/* Heading with gradient animation */}
        <div
          className={`text-center mb-16 transition-all duration-1000 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          <div className="inline-block mb-4">
            <span className="px-4 py-2 rounded-full bg-color-1/10 text-color-1 text-sm font-medium border border-color-1/20">
              {language === "uy" ? "🚀 AI قوراللىرى" : "🚀 AI Tools"}
            </span>
          </div>
          <h2 className="h2 mb-6 bg-gradient-to-r from-white via-color-1 to-color-2 bg-clip-text text-transparent animate-gradient bg-[length:200%_auto]">
            {localCopy.heading}
          </h2>
          <p className="body-1 text-n-3 max-w-2xl mx-auto">
            {localCopy.subheading}
            {" - "}
            <Link
              href="/suniy-idrak"
              className="text-color-1 hover:underline inline-flex items-center gap-1"
            >
              سۈنئىي ئىدراك
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </Link>
          </p>
        </div>

        {/* Cards grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {cards.map((item, index) => (
            <TiltCard
              key={item.id}
              className={`group transition-all duration-700 ${
                isVisible
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-20"
              }`}
            >
              <a
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
                className="block relative h-full"
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                {/* Card with animated border */}
                <div className="relative h-full rounded-2xl p-[1px] bg-gradient-to-br from-n-6 via-n-7 to-n-6 group-hover:from-color-1/50 group-hover:via-color-2/50 group-hover:to-color-1/50 transition-all duration-500">
                  <div className="relative h-full bg-n-8 rounded-2xl p-8 overflow-hidden">
                    {/* Background pattern with parallax */}
                    <div
                      className="absolute inset-0 opacity-5 group-hover:opacity-15 bg-cover bg-center transition-all duration-500 group-hover:scale-110"
                      style={{ backgroundImage: `url(${item.backgroundUrl})` }}
                    />

                    {/* Floating particles */}
                    <div className="absolute inset-0 overflow-hidden pointer-events-none">
                      <div className="absolute w-2 h-2 bg-color-1/30 rounded-full top-1/4 left-1/4 animate-float-slow" />
                      <div className="absolute w-1 h-1 bg-color-2/30 rounded-full top-1/2 right-1/4 animate-float-medium" />
                      <div className="absolute w-1.5 h-1.5 bg-color-1/20 rounded-full bottom-1/4 left-1/2 animate-float-fast" />
                    </div>

                    <div className="relative z-10">
                      {/* Icon with glow effect */}
                      <div className="flex items-center gap-4 mb-6">
                        <div className="relative">
                          <div className="absolute inset-0 bg-color-1/20 rounded-xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                          <div className="relative w-16 h-16 bg-gradient-to-br from-n-6 to-n-7 rounded-xl flex items-center justify-center group-hover:from-color-1/20 group-hover:to-color-2/20 transition-all duration-500 group-hover:scale-110 group-hover:rotate-3">
                            <Image
                              src={item.iconUrl}
                              alt={item.title}
                              width={32}
                              height={32}
                              className="transition-transform duration-500 group-hover:scale-110"
                            />
                          </div>
                        </div>
                        <div>
                          <h3 className="h5 font-bold group-hover:text-color-1 transition-colors duration-300">
                            {item.title}
                          </h3>
                          {item.light && (
                            <span className="text-xs text-color-1 bg-color-1/10 px-2 py-0.5 rounded-full">
                              {language === "uy" ? "يېڭى" : "Popular"}
                            </span>
                          )}
                        </div>
                      </div>

                      {/* Description */}
                      <p className="body-2 text-n-3 mb-8 leading-relaxed group-hover:text-n-2 transition-colors duration-300">
                        {item.text}
                      </p>

                      {/* CTA with animated arrow */}
                      <div className="flex items-center justify-between">
                        <span className="inline-flex items-center text-sm font-medium text-color-1 group-hover:text-white transition-colors duration-300">
                          {localCopy.cta}
                          <svg
                            className="w-5 h-5 ms-2 rtl:rotate-180 transition-transform duration-300 group-hover:translate-x-2 rtl:group-hover:-translate-x-2"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M17 8l4 4m0 0l-4 4m4-4H3"
                            />
                          </svg>
                        </span>

                        {/* External link indicator */}
                        <div className="w-8 h-8 rounded-full bg-n-6 flex items-center justify-center group-hover:bg-color-1 transition-all duration-300 group-hover:rotate-45">
                          <svg
                            className="w-4 h-4 text-n-3 group-hover:text-white transition-colors duration-300"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M14 5l7 7m0 0l-7 7m7-7H3"
                            />
                          </svg>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </a>
            </TiltCard>
          ))}
        </div>

        {/* Bottom CTA section */}
        <div
          className={`mt-16 text-center transition-all duration-1000 delay-500 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          <div className="inline-flex flex-col sm:flex-row items-center gap-4 p-6 rounded-2xl bg-gradient-to-r from-n-7/50 to-n-8/50 border border-n-6">
            <p className="text-n-3">
              {language === "uy"
                ? "تېخىمۇ كۆپ قوراللارنى بىلمەكچىمۇ؟"
                : "Want to explore more tools?"}
            </p>
            <div className="flex gap-3">
              <Link
                href="/what-is-idirak"
                className="px-4 py-2 rounded-lg bg-n-6 hover:bg-n-5 transition-colors text-sm"
              >
                {language === "uy" ? "ئىدراك ھەققىدە" : "About Idirak"}
              </Link>
              <Link
                href="/#projects"
                className="px-4 py-2 rounded-lg bg-color-1 hover:bg-color-1/80 text-white transition-colors text-sm"
              >
                {language === "uy" ? "بارلىق قوراللار" : "All Tools"}
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
