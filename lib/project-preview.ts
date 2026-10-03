export interface PreviewEntry {
  ok: boolean;
  shot?: string;
  shotLanguage?: "ug" | "en";
  shotVersion?: string;
}

/** Uyghur cards never lead with a known English screenshot; keep their icon fallback. */
export function projectPreviewUrl(entry: PreviewEntry | undefined, language: "uy" | "en" = "uy"): string | undefined {
  if (!entry?.ok || !entry.shot || (language === "uy" && entry.shotLanguage === "en")) return undefined;
  if (!entry.shotVersion) return entry.shot;
  return `${entry.shot}${entry.shot.includes("?") ? "&" : "?"}v=${entry.shotVersion}`;
}
