import { projectRegistry } from "@/lib/project-registry";
import { summarize, verdict, type StatusReport, type ToolCheck } from "@/lib/status-verdict";

/** Long enough for a cold serverless start, short enough to keep the page usable. */
const TIMEOUT_MS = 8_000;
/** Checks in flight at once: polite to the hosts, and done in a few rounds. */
const CONCURRENCY = 20;

async function checkOne(project: (typeof projectRegistry)[number]): Promise<ToolCheck> {
  const started = Date.now();
  let status: number | null = null;
  let ms: number | null = null;
  try {
    const response = await fetch(project.canonicalUrl, {
      redirect: "follow",
      cache: "no-store",
      signal: AbortSignal.timeout(TIMEOUT_MS),
      headers: { "User-Agent": "IdirakStatus/1.0 (+https://www.idirak.com/status)" },
    });
    status = response.status;
    ms = Date.now() - started;
    // Only the status line matters; do not download the page.
    await response.body?.cancel().catch(() => {});
  } catch {
    // Network error or timeout: no answer at all.
  }
  return {
    id: project.id,
    slug: project.slug,
    name: project.name,
    url: project.canonicalUrl,
    state: verdict(status, ms),
    status,
    ms,
  };
}

/** Checks every active tool's live address now. */
export async function checkAllTools(): Promise<StatusReport> {
  const projects = projectRegistry.filter((project) => project.status === "active");
  const results: ToolCheck[] = new Array(projects.length);
  let next = 0;
  await Promise.all(
    Array.from({ length: Math.min(CONCURRENCY, projects.length) }, async () => {
      while (next < projects.length) {
        const index = next;
        next += 1;
        results[index] = await checkOne(projects[index]);
      }
    }),
  );
  return summarize(new Date().toISOString(), results);
}
