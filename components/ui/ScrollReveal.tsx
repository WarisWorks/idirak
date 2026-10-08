"use client";

import { useRef, useEffect, ReactNode } from "react";

interface ScrollRevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  direction?: "up" | "down" | "left" | "right" | "none";
}

const OFFSETS = {
  up: "translate3d(0, 40px, 0)",
  down: "translate3d(0, -40px, 0)",
  left: "translate3d(40px, 0, 0)",
  right: "translate3d(-40px, 0, 0)",
  none: "none",
} as const;

/**
 * Slides content in as it is scrolled into view. It is rendered visible, and
 * only content that starts below the fold is hidden once the page runs, so
 * what is on screen paints at once and everything stays readable without
 * JavaScript. It used to render hidden and reveal itself after hydration,
 * which held back the largest paint of every page that opened with it.
 */
export default function ScrollReveal({
  children,
  className = "",
  delay = 0,
  direction = "up",
}: ScrollRevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  // Read when the observer reports, so new props (a filtered list reorders
  // the stagger) never restart the effect and hide a revealed element again.
  const motion = useRef({ delay, direction });
  useEffect(() => {
    motion.current = { delay, direction };
  }, [delay, direction]);

  useEffect(() => {
    const element = ref.current;
    if (
      !element ||
      typeof IntersectionObserver === "undefined" ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    let hidden = false;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!hidden) {
          // The first report decides. Its geometry comes with it, so a page
          // full of these is not laid out once per instance while hydrating.
          if (
            entry.isIntersecting ||
            entry.boundingClientRect.top < window.innerHeight
          ) {
            observer.disconnect();
            return;
          }
          hidden = true;
          element.style.opacity = "0";
          element.style.transform = OFFSETS[motion.current.direction];
          return;
        }
        if (!entry.isIntersecting) return;
        observer.disconnect();
        const { delay } = motion.current;
        element.style.transition = `transform 0.6s ease-out ${delay}ms, opacity 0.6s ease-out ${delay}ms`;
        element.style.opacity = "";
        element.style.transform = "";
      },
      { threshold: 0.1, rootMargin: "0px 0px -50px 0px" }
    );
    observer.observe(element);

    return () => {
      observer.disconnect();
      element.style.opacity = "";
      element.style.transform = "";
    };
  }, []);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
