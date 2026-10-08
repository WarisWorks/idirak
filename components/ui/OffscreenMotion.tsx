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
    const main = document.querySelector("main");
    if (!main || !("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        entry.target.toggleAttribute("data-offscreen", !entry.isIntersecting);
      }
    });
    for (const section of main.children) observer.observe(section);

    // React can replace a section after this runs — the homepage directory's
    // Suspense fallback is swapped for the real one — so sections that arrive
    // later are watched too, and removed ones are let go.
    const changes = new MutationObserver((records) => {
      for (const record of records) {
        for (const node of record.addedNodes) {
          if (node instanceof Element) observer.observe(node);
        }
        for (const node of record.removedNodes) {
          if (node instanceof Element) observer.unobserve(node);
        }
      }
    });
    changes.observe(main, { childList: true });

    return () => {
      changes.disconnect();
      observer.disconnect();
      for (const section of main.children) section.removeAttribute("data-offscreen");
    };
  }, [pathname]);

  return null;
}
