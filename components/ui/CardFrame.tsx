"use client";

import styles from "./CardFrame.module.css";

// One observer for the whole grid, including cards mounted by filters or pagination.
let observer: IntersectionObserver | undefined;

function watchFrame(frame: HTMLSpanElement | null) {
  if (
    !frame ||
    !("IntersectionObserver" in window) ||
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  ) return;

  observer ??= new IntersectionObserver((entries, source) => {
    for (const entry of entries) {
      if (!entry.isIntersecting || entry.intersectionRatio < 0.2) continue;
      source.unobserve(entry.target);
      entry.target.classList.add(styles.arriving);
    }
  }, { threshold: 0.2 });

  observer.observe(frame);
  return () => observer?.unobserve(frame);
}

/** Place inside a positioned card. The decorative edge never intercepts input. */
export default function CardFrame() {
  return (
    <span
      aria-hidden="true"
      ref={watchFrame}
      className={styles.frame}
      onAnimationEnd={(event) => event.currentTarget.classList.remove(styles.arriving)}
    />
  );
}
