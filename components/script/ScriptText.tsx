"use client";

import { inScript } from "@/lib/uyghur-script";
import { useUyghurScript } from "@/lib/use-uyghur-script";

/** Uyghur text in the reader's chosen script; usable from server components. */
export default function ScriptText({ children }: { children: string }) {
  const script = useUyghurScript();
  return <>{inScript(children, script)}</>;
}
