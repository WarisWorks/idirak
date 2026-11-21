"use client";

import { useSyncExternalStore } from "react";
import { UYGHUR_SCRIPTS, type UyghurScript } from "@/lib/uyghur-script";

/**
 * The script a reader chose for Uyghur text (lib/uyghur-script.ts), kept in
 * this browser and shared by every switch and text on the page. Pages are
 * prerendered in Arabic script; the server snapshot is Arabic, and React
 * moves to the saved choice straight after hydrating.
 */
const KEY = "idirak-uyghur-script";
const EVENT = "idirak-uyghur-script";

function read(): UyghurScript {
  try {
    const saved = window.localStorage.getItem(KEY);
    return UYGHUR_SCRIPTS.includes(saved as UyghurScript) ? (saved as UyghurScript) : "arabic";
  } catch {
    return "arabic";
  }
}

let current: UyghurScript | null = null;

function subscribe(onChange: () => void) {
  const handle = () => {
    current = read();
    onChange();
  };
  window.addEventListener(EVENT, handle);
  window.addEventListener("storage", handle);
  return () => {
    window.removeEventListener(EVENT, handle);
    window.removeEventListener("storage", handle);
  };
}

function snapshot(): UyghurScript {
  if (current === null) current = read();
  return current;
}

export function useUyghurScript(): UyghurScript {
  return useSyncExternalStore(subscribe, snapshot, () => "arabic");
}

export function setUyghurScript(script: UyghurScript) {
  try {
    window.localStorage.setItem(KEY, script);
  } catch {
    // Private windows may refuse storage; the choice still applies to this page.
  }
  current = script;
  window.dispatchEvent(new Event(EVENT));
}
