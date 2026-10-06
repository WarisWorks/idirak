export interface PreviewEntry {
  ok: boolean;
  shot?: string;
  shotLanguage?: "ug" | "en";
  shotVersion?: string;
}

/** Screenshot content language does not control availability in the directory UI. */
export function projectPreviewUrl(entry: PreviewEntry | undefined): string | undefined {
  if (!entry?.ok || !entry.shot) return undefined;
  if (!entry.shotVersion) return entry.shot;
  return `${entry.shot}${entry.shot.includes("?") ? "&" : "?"}v=${entry.shotVersion}`;
}
