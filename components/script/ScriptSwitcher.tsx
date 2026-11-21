"use client";

import { UYGHUR_SCRIPTS, type UyghurScript } from "@/lib/uyghur-script";
import { setUyghurScript, useUyghurScript } from "@/lib/use-uyghur-script";

const LABELS: Record<UyghurScript, { text: string; lang: string; title: string }> = {
  arabic: { text: "ئۇيغۇرچە", lang: "ug", title: "ئۇيغۇرچە يېزىق · Uyghur script" },
  latin: { text: "Latin", lang: "ug-Latn", title: "Uyghur Latin (ULY)" },
  cyrillic: { text: "Кирил", lang: "ug-Cyrl", title: "Уйғур кирил йезиқи · Cyrillic" },
};

/**
 * Lets a reader see Uyghur text in Arabic, Latin or Cyrillic script. The
 * choice is remembered in this browser for every article and news post.
 */
export default function ScriptSwitcher({ className = "" }: { className?: string }) {
  const script = useUyghurScript();
  return (
    <div
      role="group"
      aria-label="يېزىق · Script"
      className={`inline-flex rounded-full border border-n-1/10 bg-n-7/50 p-1 ${className}`}
    >
      {UYGHUR_SCRIPTS.map((option) => (
        <button
          key={option}
          type="button"
          lang={LABELS[option].lang}
          title={LABELS[option].title}
          aria-pressed={script === option}
          onClick={() => setUyghurScript(option)}
          className={`min-h-11 rounded-full px-3.5 text-sm font-semibold transition-colors ${
            option === "arabic" ? "font-uyghur" : ""
          } ${script === option ? "bg-color-1 text-white" : "text-n-3 hover:text-n-1"}`}
        >
          {LABELS[option].text}
        </button>
      ))}
    </div>
  );
}
