"use client";

import NextLink from "next/link";
import { createContext, useContext, useSyncExternalStore, type ComponentProps, type ReactNode } from "react";

// A touch can focus a link just before leaving the page. Speculative route
// fetches then race navigation and surface as failed requests in mobile WebKit.
const desktopPointer = "(hover: hover) and (pointer: fine)";
const PrefetchEnabled = createContext(false);

function connection() {
  return (navigator as Navigator & {
    connection?: EventTarget & { saveData?: boolean; effectiveType?: string };
  }).connection;
}

function canPrefetch() {
  const network = connection();
  return window.matchMedia(desktopPointer).matches && navigator.onLine &&
    !network?.saveData && !network?.effectiveType?.includes("2g");
}

function subscribe(update: () => void) {
  const pointer = window.matchMedia(desktopPointer);
  const network = connection();
  pointer.addEventListener("change", update);
  network?.addEventListener("change", update);
  window.addEventListener("online", update);
  window.addEventListener("offline", update);
  return () => {
    pointer.removeEventListener("change", update);
    network?.removeEventListener("change", update);
    window.removeEventListener("online", update);
    window.removeEventListener("offline", update);
  };
}

// One subscription for the entire page. Start disabled during hydration so
// visible links cannot queue requests before the input device is known.
export function PrefetchProvider({ children }: { children: ReactNode }) {
  const enabled = useSyncExternalStore(subscribe, canPrefetch, () => false);
  return <PrefetchEnabled.Provider value={enabled}>{children}</PrefetchEnabled.Provider>;
}

export function usePrefetchEnabled() {
  return useContext(PrefetchEnabled);
}

export default function SiteLink(props: ComponentProps<typeof NextLink>) {
  const enabled = usePrefetchEnabled();
  return <NextLink {...props} prefetch={enabled ? props.prefetch : false} />;
}
