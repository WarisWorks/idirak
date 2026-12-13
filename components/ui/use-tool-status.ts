"use client";

import { useEffect, useRef, useState } from "react";
import { unavailableTools, type StatusReport } from "@/lib/status-verdict";

let pending: Promise<StatusReport> | undefined;
function statusReport() {
  pending ??= fetch("/api/status").then(response => {
    if (!response.ok) throw Error("Status unavailable");
    return response.json();
  }).finally(() => { pending = undefined; });
  return pending;
}

export function useToolStatus() {
  const grid = useRef<HTMLDivElement>(null);
  const [unavailable, setUnavailable] = useState<number[]>([]);
  useEffect(() => {
    if (!grid.current || !("IntersectionObserver" in window)) return;
    let active = false;
    let timer: number;
    function refresh() {
      if (!active || document.hidden) return;
      statusReport().then(report => {
        if (active) setUnavailable(unavailableTools(report));
      }).catch(() => { if (active) setUnavailable([]); });
    }
    const observer = new IntersectionObserver(([entry]) => {
      active = entry.isIntersecting;
      window.clearInterval(timer);
      if (active) {
        refresh();
        timer = window.setInterval(refresh, 300000);
      }
    });
    observer.observe(grid.current);
    document.addEventListener("visibilitychange", refresh);
    return () => {
      active = false;
      observer.disconnect();
      window.clearInterval(timer);
      document.removeEventListener("visibilitychange", refresh);
    };
  }, []);
  return { grid, unavailable };
}
