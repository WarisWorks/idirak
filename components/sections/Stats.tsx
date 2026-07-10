"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Globe, Sparkles, Users, Zap } from "lucide-react";
import BorderGlow from "@/components/ui/BorderGlow";
import { useLanguage } from "@/lib/i18n/context";
import { tools } from "@/lib/constants";

const statGlows = [
  { glowColor: "263 92 72", colors: ["#7c5cff", "#a78bfa", "#38bdf8"] },
  { glowColor: "190 88 62", colors: ["#22d3ee", "#38bdf8", "#7c5cff"] },
  { glowColor: "158 78 52", colors: ["#34d399", "#22d3ee", "#38bdf8"] },
  { glowColor: "350 92 70", colors: ["#fb7185", "#f472b6", "#7c5cff"] },
];

const statsCopy = {
  uy: {
    title: "ئىشەنچلىك سانلار",
    stats: [
      { value: tools.length, suffix: "+", label: "AI قوراللىرى", icon: Sparkles },
      { value: 10, suffix: "K+", label: "ئىشلەتكۈچىلەر", icon: Users },
      { value: 4, suffix: "+", label: "تىل قوللايدۇ", icon: Globe },
      { value: 99, suffix: "%", label: "ئىشەنچلىك", icon: Zap },
    ],
  },
  en: {
    title: "Trusted Numbers",
    stats: [
      { value: tools.length, suffix: "+", label: "AI Tools", icon: Sparkles },
      { value: 10, suffix: "K+", label: "Users", icon: Users },
      { value: 4, suffix: "+", label: "Languages", icon: Globe },
      { value: 99, suffix: "%", label: "Uptime", icon: Zap },
    ],
  },
};

function AnimatedCounter({ value, suffix }: { value: number; suffix: string }) {
  const [count, setCount] = useState(0);
  const elementRef = useRef<HTMLSpanElement>(null);
  const hasAnimated = useRef(false);

  useEffect(() => {
    const element = elementRef.current;
    if (!element) return;

    let animationFrame = 0;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting || hasAnimated.current) return;
        hasAnimated.current = true;
        observer.disconnect();

        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
          setCount(value);
          return;
        }

        const startedAt = performance.now();
        const duration = 1500;
        const tick = () => {
          const progress = Math.min((performance.now() - startedAt) / duration, 1);
          const eased = 1 - Math.pow(1 - progress, 3);
          setCount(Math.round(value * eased));
          if (progress < 1) animationFrame = requestAnimationFrame(tick);
        };
        animationFrame = requestAnimationFrame(tick);
      },
      { threshold: 0.45 },
    );

    observer.observe(element);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(animationFrame);
    };
  }, [value]);

  return (
    <span
      ref={elementRef}
      aria-label={`${value}${suffix}`}
      className="text-3xl font-bold tabular-nums tracking-tight text-n-1 sm:text-4xl md:text-5xl"
    >
      {count}
      {suffix}
    </span>
  );
}

export default function Stats() {
  const { language, dir } = useLanguage();
  const copy = useMemo(() => statsCopy[language] || statsCopy.uy, [language]);

  return (
    <section
      className="border-y border-n-1/10 bg-n-8/50 py-16 backdrop-blur-sm lg:py-24"
      dir={dir}
      aria-labelledby="trusted-numbers-title"
    >
      <div className="container">
        <h2 id="trusted-numbers-title" className="v2-section-title text-center">
          {copy.title}
        </h2>
        <div className="mt-10 grid grid-cols-2 gap-3 sm:mt-12 sm:gap-6 md:grid-cols-4">
          {copy.stats.map((stat, index) => {
            const Icon = stat.icon;
            const glow = statGlows[index];

            return (
              <BorderGlow
                key={stat.label}
                className="h-full"
                edgeSensitivity={24}
                glowColor={glow.glowColor}
                backgroundColor="rgb(var(--n-7))"
                borderRadius={22}
                glowRadius={24}
                glowIntensity={0.78}
                coneSpread={24}
                colors={glow.colors}
                fillOpacity={0.2}
              >
                <div className="flex h-full min-h-44 flex-col items-center justify-center p-3 text-center sm:min-h-52 sm:p-6">
                  <span className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl border border-n-1/10 bg-color-1/10 text-color-1">
                    <Icon aria-hidden="true" className="h-6 w-6" />
                  </span>
                  <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                  <p className="mt-2 text-sm text-n-3">{stat.label}</p>
                </div>
              </BorderGlow>
            );
          })}
        </div>
      </div>
    </section>
  );
}
