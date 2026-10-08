"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

/**
 * Marks each top-level section of the page `data-offscreen` while it is out of
 * view, and app/globals.css pauses every animation inside it. Off screen the
 * animations show nothing, yet Chrome kept working on them every frame, so a
 * long page of decorated sections kept a phone's main thread busy wherever
 * the reader was.
 */
export default function OffscreenMotion() {
  const pathname = usePathname();

  useEffect(() => {
    if (!("IntersectionObserver" in window)) return;
    const sections = Array.from(document.querySelectorAll("main > *"));
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        entry.target.toggleAttribute("data-offscreen", !entry.isIntersecting);
      }
    });
    for (const section of sections) observer.observe(section);

    return () => {
      observer.disconnect();
      for (const section of sections) section.removeAttribute("data-offscreen");
    };
  }, [pathname]);

  return null;
}
