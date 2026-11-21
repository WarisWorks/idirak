/**
 * Puts the colour theme on <html>: the reader's choice from the theme toggle
 * (kept in localStorage as "idirak-theme", and in memory for this visit),
 * else their system preference.
 *
 * Self-contained on purpose: the <head> script in app/[locale]/layout.tsx is
 * this function's own source text, run before first paint, and ThemeSync
 * calls it again whenever React rebuilds <html> — so both apply one rule.
 */
export function applyStoredTheme() {
  const root = document.documentElement;
  let stored: string | null = null;
  let storageWorks = true;
  try {
    stored = window.localStorage.getItem("idirak-theme");
  } catch {
    storageWorks = false;
  }
  // The toggle also keeps the choice in memory, so a browser that refuses
  // storage still keeps it from page to page within this visit.
  const remembered = (window as unknown as { __idirakTheme?: string }).__idirakTheme;
  const choice = remembered ?? stored;
  const dark = choice
    ? choice === "dark"
    : storageWorks
      ? window.matchMedia("(prefers-color-scheme: dark)").matches
      : true;
  root.classList.toggle("dark", dark);
  root.style.colorScheme = dark ? "dark" : "light";
}

/** Records the reader's choice for applyStoredTheme, in memory and, when allowed, storage. */
export function rememberTheme(theme: "light" | "dark") {
  (window as unknown as { __idirakTheme?: string }).__idirakTheme = theme;
  try {
    window.localStorage.setItem("idirak-theme", theme);
  } catch {
    // Storage refused: the in-memory choice still lasts for this visit.
  }
}

/** The <head> script: the function above, run once as the page loads. */
export const THEME_SCRIPT = `(${applyStoredTheme.toString()})();`;
