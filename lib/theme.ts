/**
 * Puts the saved colour theme on <html>: the reader's choice from the theme
 * toggle ("idirak-theme" in localStorage), else their system preference.
 *
 * Self-contained on purpose: the <head> script in app/[locale]/layout.tsx is
 * this function's own source text, run before first paint, and ThemeSync
 * calls it again whenever React rebuilds <html> — so both apply one rule.
 */
export function applyStoredTheme() {
  const root = document.documentElement;
  try {
    const stored = window.localStorage.getItem("idirak-theme");
    const dark = stored
      ? stored === "dark"
      : window.matchMedia("(prefers-color-scheme: dark)").matches;
    root.classList.toggle("dark", dark);
    root.style.colorScheme = dark ? "dark" : "light";
  } catch {
    root.classList.add("dark");
    root.style.colorScheme = "dark";
  }
}

/** The <head> script: the function above, run once as the page loads. */
export const THEME_SCRIPT = `(${applyStoredTheme.toString()})();`;
