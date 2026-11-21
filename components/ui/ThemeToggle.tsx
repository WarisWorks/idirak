"use client";

import { useSyncExternalStore } from "react";
import { Moon, Sun } from "lucide-react";
import { rememberTheme } from "@/lib/theme";

type Theme = "light" | "dark";

type ThemeToggleProps = {
  className?: string;
  showLabel?: boolean;
  labels?: {
    light: string;
    dark: string;
  };
};

function getActiveTheme(): Theme {
  return document.documentElement.classList.contains("dark") ? "dark" : "light";
}

function subscribeTheme(onChange: () => void) {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
  return () => observer.disconnect();
}

const getServerTheme = (): Theme => "dark";

export default function ThemeToggle({
  className = "",
  showLabel = false,
  labels = { light: "Light mode", dark: "Dark mode" },
}: ThemeToggleProps) {
  const theme = useSyncExternalStore(subscribeTheme, getActiveTheme, getServerTheme);

  const nextTheme: Theme = theme === "dark" ? "light" : "dark";

  const toggleTheme = () => {
    document.documentElement.classList.toggle("dark", nextTheme === "dark");
    document.documentElement.style.colorScheme = nextTheme;
    // Kept in memory too, so ThemeSync does not undo it on the next page
    // when the browser refuses storage.
    rememberTheme(nextTheme);
  };

  return (
    <button
      type="button"
      onClick={toggleTheme}
      onPointerUp={(event) => {
        if (event.pointerType !== "mouse") event.currentTarget.blur();
      }}
      className={`v2-icon-button ${className}`}
      aria-label={theme === "dark" ? "Use light theme" : "Use dark theme"}
      title={theme === "dark" ? "Light theme" : "Dark theme"}
      data-theme-toggle
      data-active-theme={theme}
    >
      {theme === "dark" ? (
        <Sun aria-hidden="true" className="h-[1.125rem] w-[1.125rem]" />
      ) : (
        <Moon aria-hidden="true" className="h-[1.125rem] w-[1.125rem]" />
      )}
      {showLabel && (
        <span className="v2-theme-toggle-label">{labels[nextTheme]}</span>
      )}
    </button>
  );
}
