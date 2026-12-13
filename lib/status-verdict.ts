/**
 * How one live check of a tool's address is read. No imports, so tests and
 * the browser can load it.
 */
export type ToolState = "up" | "slow" | "error" | "down";

export interface ToolCheck {
  id: number;
  slug: string;
  name: { uy: string; en: string };
  url: string;
  state: ToolState;
  /** HTTP status of the final response, or null if none arrived. */
  status: number | null;
  /** Time to the response headers, in milliseconds, or null on failure. */
  ms: number | null;
}

export interface StatusReport {
  checkedAt: string;
  total: number;
  counts: Record<ToolState, number>;
  tools: ToolCheck[];
}

/** Answering, but slower than a reader would wait for comfortably. */
export const SLOW_MS = 4_000;

/**
 * - up: answered with a page (2xx/3xx after redirects)
 * - slow: answered with a page, but slowly
 * - error: the server answered with an error (4xx/5xx)
 * - down: no answer at all (network error or timeout)
 */
export function verdict(status: number | null, ms: number | null): ToolState {
  if (status === null) return "down";
  if (status >= 400) return "error";
  return ms !== null && ms > SLOW_MS ? "slow" : "up";
}

export function summarize(checkedAt: string, tools: ToolCheck[]): StatusReport {
  const counts: Record<ToolState, number> = { up: 0, slow: 0, error: 0, down: 0 };
  for (const tool of tools) counts[tool.state] += 1;
  const order: Record<ToolState, number> = { down: 0, error: 1, slow: 2, up: 3 };
  // Problems first, so the page answers "is anything broken?" at the top.
  const sorted = [...tools].sort((a, b) => order[a.state] - order[b.state] || a.id - b.id);
  return { checkedAt, total: tools.length, counts, tools: sorted };
}

/** Never report a stale failure as current or treat a slow response as down. */
export function unavailableTools(report: StatusReport, now = Date.now()) {
  const age = now - Date.parse(report.checkedAt);
  if (!Number.isFinite(age) || age < -60000 || age > 15 * 60000) return [];
  return report.tools.filter(tool => tool.state === "down" || tool.state === "error").map(tool => tool.id);
}
