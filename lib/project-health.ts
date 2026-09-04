import manifest from "@/public/project-health.json";

export type CaptureStatus = "ok" | "timeout" | "failed";

export interface ProjectHealthEntry {
  /** Application health. Decided only by what the page served. */
  ok: boolean;
  status: number | null;
  /**
   * Web path of the thumbnail. Present only when that file exists — a failed
   * refresh keeps the previous thumbnail and this keeps pointing at it.
   */
  shot?: string;
  failures?: string[];
  detail?: string[];
  /** Result of the most recent thumbnail refresh, separate from `ok`. */
  captureStatus?: CaptureStatus;
  /** Whether this run replaced the thumbnail, as opposed to keeping the old one. */
  shotUpdated?: boolean;
  /**
   * The page had not finished painting when its budget ran out, so the
   * thumbnail may show a splash. Quality only — `ok` is unaffected.
   */
  capturedWhileLoading?: boolean;
}

export interface ProjectHealthManifest {
  /** ISO timestamp of the last capture run, or null before the first one. */
  checkedAt: string | null;
  total: number;
  healthy: number;
  projects: Record<string, ProjectHealthEntry>;
}

/**
 * Written by `npm run shots`. Committed so the site can ship thumbnails
 * without a browser at build time; empty until the first capture run.
 */
export const projectHealth = manifest as ProjectHealthManifest;

/**
 * Thumbnail for a project, or undefined when it has never been captured or its
 * last capture failed. A failing page has its thumbnail deleted by the capture
 * run, so a card falls back to its icon rather than showing a picture of a 404.
 */
export function getProjectShot(slug: string): string | undefined {
  const entry = projectHealth.projects[slug];
  return entry?.ok ? entry.shot : undefined;
}

export function getProjectHealth(slug: string): ProjectHealthEntry | undefined {
  return projectHealth.projects[slug];
}
