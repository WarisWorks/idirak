"use client";

import { useEffect, useState } from "react";
import { Moon, Sun } from "lucide-react";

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

export default function ThemeToggle({
  className = "",
  showLabel = false,
  labels = { light: "Light mode", dark: "Dark mode" },
}: ThemeToggleProps) {
  const [theme, setTheme] = useState<Theme>("dark");

  useEffect(() => {
    setTheme(getActiveTheme());
  }, []);

  const nextTheme: Theme = theme === "dark" ? "light" : "dark";

  const toggleTheme = () => {
    document.documentElement.classList.toggle("dark", nextTheme === "dark");
    document.documentElement.style.colorScheme = nextTheme;
    window.localStorage.setItem("idirak-theme", nextTheme);
    setTheme(nextTheme);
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
