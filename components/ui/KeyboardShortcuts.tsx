"use client";

import { useEffect } from "react";
import { useLanguage } from "@/lib/i18n/context";

export default function KeyboardShortcuts() {
  const { toggleLanguage } = useLanguage();

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Don't trigger shortcuts when typing in inputs
      if (
        e.target instanceof HTMLInputElement ||
        e.target instanceof HTMLTextAreaElement
      ) {
        return;
      }

      // L key - Toggle language
      if (e.key === "l" || e.key === "L") {
        toggleLanguage();
      }

      // / key - Focus search (if exists)
      if (e.key === "/") {
        e.preventDefault();
        const searchInput = document.querySelector<HTMLInputElement>(
          'input[type="text"], input[type="search"]'
        );
        if (searchInput) {
          searchInput.focus();
        }
      }

      // H key - Go to hero/home
      if (e.key === "h" || e.key === "H") {
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [toggleLanguage]);

  return null;
}
