"use client";

import { useLayoutEffect } from "react";
import { usePathname } from "next/navigation";
import { applyStoredTheme } from "@/lib/theme";

/**
 * Keeps the saved theme on <html> after client-side navigation.
 *
 * Switching language moves to the other [locale] root layout, and React then
 * rebuilds <html> from the server's markup, whose class list cannot include
 * the reader's theme (pages are prerendered; the theme lives in their
 * browser). The <head> script only runs on a full load, so without this a
 * reader in dark mode was dropped into light mode. Layout effects run before
 * paint, so the light frame is never shown.
 */
export default function ThemeSync() {
  const pathname = usePathname();
  useLayoutEffect(() => {
    applyStoredTheme();
  }, [pathname]);
  return null;
}
