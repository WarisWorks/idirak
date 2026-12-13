"use client";

import { useState } from "react";

type Props = {
  command: string;
  packageName: string;
  isUy: boolean;
};

export default function InstallCommand({ command, packageName, isUy }: Props) {
  const [result, setResult] = useState<"idle" | "copied" | "failed">("idle");
  const copyLabel = isUy ? "كۆچۈرۈش" : "Copy";
  const copiedLabel = isUy ? "كۆچۈرۈلدى" : "Copied";

  async function copyCommand() {
    try {
      await navigator.clipboard.writeText(command);
      setResult("copied");
    } catch {
      setResult("failed");
    }
  }

  return (
    <>
      <div className="mt-4 flex min-w-0 items-center gap-2 rounded-xl border border-n-1/10 bg-[#080b12] px-3">
        <code dir="ltr" lang="en" className="min-w-0 flex-1 py-3 text-left font-mono text-xs leading-5 text-sky-100 [overflow-wrap:anywhere]">
          {command}
        </code>
        <button
          type="button"
          aria-label={isUy ? `${packageName} قاچىلاش بۇيرۇقىنى كۆچۈرۈش` : `Copy install command for ${packageName}`}
          onClick={copyCommand}
          className={`min-h-11 shrink-0 rounded-lg px-2 text-xs font-semibold text-sky-100 hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-sky-200 ${isUy ? "font-uyghur" : ""}`}
        >
          {result === "copied" ? copiedLabel : copyLabel}
        </button>
      </div>
      <p role="status" className={result === "failed" ? "mt-2 text-sm text-n-3" : "sr-only"}>
        {result === "copied" ? copiedLabel : result === "failed" ? (
          isUy ? "بۇيرۇقنى تاللاپ كۆچۈرۈڭ." : "Select and copy the command."
        ) : ""}
      </p>
    </>
  );
}
