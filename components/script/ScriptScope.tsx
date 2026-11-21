"use client";

import type { ReactNode } from "react";
import { scriptAttributes } from "@/lib/uyghur-script";
import { useUyghurScript } from "@/lib/use-uyghur-script";

/**
 * A block of Uyghur text whose direction and language follow the chosen
 * script: right to left in Arabic script, left to right in Latin and Cyrillic.
 */
export default function ScriptScope({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  const script = useUyghurScript();
  const { lang, dir } = scriptAttributes(script);
  return (
    <div lang={lang} dir={dir} className={className}>
      {children}
    </div>
  );
}
