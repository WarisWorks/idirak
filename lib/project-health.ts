import { projectPreviewUrl, type PreviewEntry } from "./project-preview";
import manifest from "@/public/project-health.json";

export type CaptureStatus = "ok" | "timeout" | "failed";

export interface ProjectHealthEntry extends PreviewEntry {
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
 * last capture failed. Known English previews use the icon fallback in Uyghur
 * views. The capture run preserves good thumbnails when a refresh fails.
 */
export function getProjectShot(slug: string, language: "uy" | "en" = "uy"): string | undefined {
  return projectPreviewUrl(projectHealth.projects[slug], language);
}

export function getProjectHealth(slug: string): ProjectHealthEntry | undefined {
  return projectHealth.projects[slug];
}
