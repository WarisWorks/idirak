"use client";

import { useEffect, useState, useRef, useMemo } from "react";
import { useLanguage } from "@/lib/i18n/context";
import { Sparkles, Users, Globe, Zap } from "lucide-react";

const statsCopy = {
  uy: {
    title: "ئىشەنچلىك سانلار",
    stats: [
      { value: 51, suffix: "+", label: "AI قوراللىرى", icon: Sparkles },
      { value: 10, suffix: "K+", label: "ئىشلەتكۈچىلەر", icon: Users },
      { value: 4, suffix: "+", label: "تىل قوللايدۇ", icon: Globe },
      { value: 99, suffix: "%", label: "ئىشەنچلىك", icon: Zap },
    ],
  },
  en: {
    title: "Trusted Numbers",
    stats: [
      { value: 51, suffix: "+", label: "AI Tools", icon: Sparkles },
      { value: 10, suffix: "K+", label: "Users", icon: Users },
      { value: 4, suffix: "+", label: "Languages", icon: Globe },
      { value: 99, suffix: "%", label: "Uptime", icon: Zap },
    ],
  },
};

function AnimatedCounter({ value, suffix }: { value: number; suffix: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const [hasAnimated, setHasAnimated] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated) {
          setHasAnimated(true);
          let start = 0;
          const duration = 2000;
          const increment = value / (duration / 16);

          const timer = setInterval(() => {
            start += increment;
            if (start >= value) {
              setCount(value);
              clearInterval(timer);
            } else {
              setCount(Math.floor(start));
            }
          }, 16);

          return () => clearInterval(timer);
        }
      },
      { threshold: 0.5 }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => observer.disconnect();
  }, [value, hasAnimated]);

  return (
    <span ref={ref} className="text-4xl md:text-5xl font-bold text-white">
      {count}
      {suffix}
    </span>
  );
}

export default function Stats() {
  const { language, dir } = useLanguage();
  const copy = useMemo(() => statsCopy[language] || statsCopy.uy, [language]);

  return (
    <section className="py-16 lg:py-24 bg-n-8/50 backdrop-blur-sm" dir={dir}>
      <div className="container">
        <h2 className="h3 text-center mb-12 text-white">{copy.title}</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {copy.stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <div
                key={index}
                className="text-center p-6 rounded-2xl bg-n-7/50 border border-n-6 hover:border-color-1/50 transition-all duration-300 hover:scale-105"
              >
                <div className="flex justify-center mb-4">
                  <div className="p-3 rounded-full bg-color-1/20">
                    <Icon className="w-6 h-6 text-color-1" />
                  </div>
                </div>
                <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                <p className="text-n-3 mt-2 text-sm">{stat.label}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
