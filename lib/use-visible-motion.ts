"use client";

import { useEffect, useRef, useState } from "react";

/** Decorative loops run only while visible on a desktop with motion enabled. */
export function useVisibleMotion() {
  const ref = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element || typeof IntersectionObserver === "undefined") return;

    const media = window.matchMedia(
      "(min-width: 768px) and (prefers-reduced-motion: no-preference)",
    );
    let visible = false;
    let disposed = false;
    const update = () => {
      if (!disposed) setActive(visible && media.matches && !document.hidden);
    };
    const observer = new IntersectionObserver((entries) => {
      const entry = entries[entries.length - 1];
      if (!entry || disposed) return;
      visible = entry.isIntersecting;
      update();
    });
    observer.observe(element);
    media.addEventListener("change", update);
    document.addEventListener("visibilitychange", update);

    return () => {
      disposed = true;
      observer.disconnect();
      media.removeEventListener("change", update);
      document.removeEventListener("visibilitychange", update);
    };
  }, []);

  return { ref, active };
}
