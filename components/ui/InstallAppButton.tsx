"use client";

import { useState, useSyncExternalStore } from "react";
import { Download, Share } from "lucide-react";
import { useLanguage } from "@/lib/i18n/context";

/** Chrome's install event; not yet in the DOM typings. */
interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed" }>;
}

type InstallState = "none" | "prompt" | "ios";

const listeners = new Set<() => void>();
let deferredPrompt: BeforeInstallPromptEvent | null = null;
let installed = false;

const notify = () => listeners.forEach((listener) => listener());

// Register once at module load so an early event is not missed while React
// is still hydrating.
if (typeof window !== "undefined") {
  window.addEventListener("beforeinstallprompt", (event) => {
    event.preventDefault();
    deferredPrompt = event as BeforeInstallPromptEvent;
    notify();
  });
  window.addEventListener("appinstalled", () => {
    installed = true;
    deferredPrompt = null;
    notify();
  });
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

function readState(): InstallState {
  const standalone =
    window.matchMedia("(display-mode: standalone)").matches ||
    (navigator as Navigator & { standalone?: boolean }).standalone === true;
  if (installed || standalone) return "none";
  if (deferredPrompt) return "prompt";
  // iOS has no install event; Safari installs through Share → Add to Home Screen.
  const ios =
    /iPad|iPhone|iPod/.test(navigator.userAgent) ||
    (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
  return ios ? "ios" : "none";
}

const readServerState = (): InstallState => "none";

const copy = {
  uy: {
    install: "ئەپ قىلىپ ئورنىتىش",
    iosHint: "Safari دا «ھەمبەھىرلەش» نى بېسىپ، «باش ئېكرانغا قوشۇش» نى تاللاڭ.",
  },
  en: {
    install: "Install the app",
    iosHint: "In Safari, tap Share, then choose Add to Home Screen.",
  },
};

export default function InstallAppButton({ className = "" }: { className?: string }) {
  const { language } = useLanguage();
  const content = copy[language];
  const state = useSyncExternalStore(subscribe, readState, readServerState);
  const [showHint, setShowHint] = useState(false);

  if (state === "none") return null;

  const install = async () => {
    if (state === "ios") {
      setShowHint((value) => !value);
      return;
    }
    const prompt = deferredPrompt;
    if (!prompt) return;
    deferredPrompt = null;
    await prompt.prompt();
    await prompt.userChoice.catch(() => undefined);
    notify();
  };

  return (
    <div className={className}>
      <button
        type="button"
        onClick={install}
        aria-expanded={state === "ios" ? showHint : undefined}
        className="v2-secondary-button w-full px-4 py-2"
      >
        {state === "ios" ? (
          <Share aria-hidden="true" className="h-4 w-4" />
        ) : (
          <Download aria-hidden="true" className="h-4 w-4" />
        )}
        {content.install}
      </button>
      {state === "ios" && showHint ? (
        <p className="mt-2 text-xs leading-5 text-n-3" role="status">
          {content.iosHint}
        </p>
      ) : null}
    </div>
  );
}
