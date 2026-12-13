"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "@/components/ui/SiteLink";
import { useLanguage } from "@/lib/i18n/context";
import type { StatusReport, ToolState } from "@/lib/status-verdict";

const copy = {
  uy: {
    checking: "تەكشۈرۈۋاتىدۇ…",
    failed: "ھالەتنى ئالغىلى بولمىدى. سەل تۇرۇپ قايتا سىناڭ.",
    summary: (up: number, total: number) => `${total} قورالدىن ${up} سى نورمال ئىشلەۋاتىدۇ`,
    allGood: "ھەممە قورال نورمال ئىشلەۋاتىدۇ",
    checkedAt: "ئاخىرقى تەكشۈرۈش",
    refresh: "يېڭىلاش",
    report: "مەسىلە مەلۇم قىلىش",
    states: { up: "نورمال", slow: "ئاستا", error: "خاتالىق", down: "ئۇلانمىدى" },
    ms: "مىللىسېكۇنت",
  },
  en: {
    checking: "Checking…",
    failed: "Couldn't load the status. Please try again shortly.",
    summary: (up: number, total: number) => `${up} of ${total} tools are working normally`,
    allGood: "All tools are working normally",
    checkedAt: "Last checked",
    refresh: "Refresh",
    report: "Report a problem",
    states: { up: "Working", slow: "Slow", error: "Error", down: "Unreachable" },
    ms: "ms",
  },
} as const;

const DOT: Record<ToolState, string> = {
  up: "bg-emerald-500",
  slow: "bg-amber-400",
  error: "bg-rose-500",
  down: "bg-rose-600",
};

/**
 * In the reader's own time zone. Browsers have no Uyghur date format, so the
 * Uyghur form is spelled out the way the news pages write dates.
 */
function formatCheckedAt(iso: string, language: "uy" | "en") {
  const date = new Date(iso);
  if (language === "en") {
    return date.toLocaleString("en-US", { dateStyle: "medium", timeStyle: "short" });
  }
  const time = `${String(date.getHours()).padStart(2, "0")}:${String(date.getMinutes()).padStart(2, "0")}`;
  return `${date.getFullYear()}-يىلى ${date.getMonth() + 1}-ئاينىڭ ${date.getDate()}-كۈنى، ${time}`;
}

/** Live tool status from /api/status, which the CDN refreshes every five minutes. */
export default function StatusBoard() {
  const { language, dir } = useLanguage();
  const text = copy[language];
  const [report, setReport] = useState<StatusReport | null>(null);
  const [failed, setFailed] = useState(false);
  const [loading, setLoading] = useState(true);

  const load = useCallback((signal?: AbortSignal) => {
    return fetch("/api/status", { signal })
      .then((response) => {
        if (!response.ok) throw new Error(String(response.status));
        return response.json() as Promise<StatusReport>;
      })
      .then((data) => {
        setReport(data);
        setFailed(false);
      })
      .catch((error: unknown) => {
        if ((error as DOMException)?.name !== "AbortError") setFailed(true);
      })
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    const controller = new AbortController();
    load(controller.signal);
    return () => controller.abort();
  }, [load]);

  const working = report ? report.counts.up + report.counts.slow : 0;

  return (
    <div dir={dir}>
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-n-1/10 bg-n-7/40 p-6" aria-live="polite">
        <div>
          {report ? (
            <>
              <p className="flex items-center gap-3 text-xl font-semibold text-n-1">
                <span
                  aria-hidden="true"
                  className={`h-3 w-3 rounded-full ${working === report.total ? DOT.up : DOT.error}`}
                />
                {working === report.total ? text.allGood : text.summary(working, report.total)}
              </p>
              <p className="mt-2 text-sm text-n-4">
                {text.checkedAt}:{" "}
                <time dateTime={report.checkedAt}>
                  {formatCheckedAt(report.checkedAt, language)}
                </time>
              </p>
            </>
          ) : (
            <p className="text-lg text-n-3">{failed ? text.failed : text.checking}</p>
          )}
        </div>
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => {
              setLoading(true);
              load();
            }}
            disabled={loading}
            className="v2-secondary-button px-4 py-2 disabled:opacity-60"
          >
            {loading ? text.checking : text.refresh}
          </button>
          <Link href="/ug#community" className="inline-flex min-h-11 items-center whitespace-nowrap px-2 text-sm font-semibold text-color-1 hover:underline">
            {text.report}
          </Link>
        </div>
      </div>

      {report && (
        <ul className="mt-6 divide-y divide-n-1/10 rounded-2xl border border-n-1/10">
          {report.tools.map((tool) => (
            <li key={tool.id} className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 px-5 py-3">
              <a
                href={tool.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-11 min-w-0 items-center gap-3 text-n-1 hover:text-color-1"
              >
                <span aria-hidden="true" className={`h-2.5 w-2.5 shrink-0 rounded-full ${DOT[tool.state]}`} />
                <span className="truncate">{tool.name[language]}</span>
                <span dir="ltr" className="hidden truncate text-xs text-n-4 sm:inline">
                  {tool.url.replace(/^https:\/\//, "").replace(/\/$/, "")}
                </span>
              </a>
              <span className="flex items-center gap-3 text-sm">
                {tool.ms !== null && (
                  <span dir="ltr" className="text-n-4">
                    {tool.ms} {text.ms}
                  </span>
                )}
                <span className={tool.state === "up" ? "text-emerald-500" : tool.state === "slow" ? "text-amber-500" : "text-rose-500"}>
                  {text.states[tool.state]}
                  {tool.status !== null && tool.state === "error" ? <span dir="ltr"> ({tool.status})</span> : null}
                </span>
              </span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
