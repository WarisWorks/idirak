import manifest from "@/public/project-health.json";

export interface ProjectHealthEntry {
  ok: boolean;
  status: number | null;
  /** Web path of the thumbnail. Present only when the page captured cleanly. */
  shot?: string;
  failures?: string[];
  detail?: string[];
  /**
   * The readiness budget ran out while the page still looked like it was
   * loading, or the page could not be read or photographed within its budget.
   * Either way the thumbnail may be missing or show a splash screen. Quality
   * only — the project is healthy and `ok` is unaffected.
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
