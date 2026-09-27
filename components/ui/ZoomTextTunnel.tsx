"use client";

import { useEffect, useMemo, useRef, type CSSProperties } from "react";
import { useVisibleMotion } from "@/lib/use-visible-motion";

const DEFAULT_TEXTS = ["EXPLORE", "CREATE", "INNOVATE", "FUTURE"];

interface ZoomTextTunnelProps {
  texts?: string[];
  font?: CSSProperties;
  color?: string;
  tag?: "h1" | "h2" | "h3" | "p" | "div";
  maxScale?: number;
  hold?: number;
  style?: CSSProperties;
}

export default function ZoomTextTunnel({
  texts = DEFAULT_TEXTS,
  font = { fontFamily: "Inter", fontWeight: 400, fontSize: 120, lineHeight: "1em", textAlign: "center" },
  color = "#FFFFFF",
  tag: Tag = "h2",
  maxScale = 35,
  hold = 600,
  style,
}: ZoomTextTunnelProps) {
  const { ref, active } = useVisibleMotion();
  const firstRef = useRef<HTMLSpanElement>(null);
  const secondRef = useRef<HTMLSpanElement>(null);
  const safeTexts = useMemo(() => {
    const cleaned = texts.filter((text) => text.trim().length > 0);
    return cleaned.length ? cleaned : ["ZOOM"];
  }, [texts]);
  const longest = safeTexts.reduce((a, b) => (b.length > a.length ? b : a));

  useEffect(() => {
    const first = firstRef.current;
    const second = secondRef.current;
    if (!first || !second) return;
    first.textContent = safeTexts[0];
    first.style.opacity = "1";
    first.style.transform = "scale(1)";
    second.style.opacity = "0";
    if (!active || safeTexts.length < 2 || typeof first.animate !== "function") return;

    const slots = [first, second];
    let slot = 0;
    let index = 0;
    let cancelled = false;
    let timer: ReturnType<typeof setTimeout>;
    let animations: Animation[] = [];
    const holdMs = Number.isFinite(hold) ? Math.max(0, hold) : 600;
    const scale = Number.isFinite(maxScale) ? Math.max(1, maxScale) : 35;

    const next = () => {
      if (cancelled) return;
      const incoming = slots[1 - slot];
      const outgoing = slots[slot];
      index = (index + 1) % safeTexts.length;
      incoming.textContent = safeTexts[index];
      const timing = { duration: 1200, easing: "cubic-bezier(0.7, 0, 0.25, 1)", fill: "forwards" as const };
      animations = [
        incoming.animate([{ transform: "scale(0.05)", opacity: 0 }, { transform: "scale(1)", opacity: 1 }], timing),
        outgoing.animate([{ transform: "scale(1)", opacity: 1 }, { transform: `scale(${scale})`, opacity: 0 }], timing),
      ];
      void Promise.all(animations.map((animation) => animation.finished)).then(() => {
        if (cancelled) return;
        incoming.style.transform = "scale(1)";
        incoming.style.opacity = "1";
        outgoing.style.opacity = "0";
        animations.forEach((animation) => animation.cancel());
        animations = [];
        slot = 1 - slot;
        timer = setTimeout(next, holdMs);
      }).catch(() => {
        // Cancelling on scroll, reduced motion or unmount rejects finished.
      });
    };
    timer = setTimeout(next, holdMs);
    return () => {
      cancelled = true;
      clearTimeout(timer);
      animations.forEach((animation) => animation.cancel());
    };
  }, [active, safeTexts, maxScale, hold]);

  const slotStyle: CSSProperties = {
    position: "absolute", inset: 0, display: "flex", alignItems: "center",
    justifyContent: "center", whiteSpace: "pre", color, transformOrigin: "center",
    ...font,
  };

  return (
    <div ref={ref} style={{ position: "relative", display: "flex", alignItems: "center", justifyContent: "center", overflow: "hidden", minWidth: 1, minHeight: 1, width: "100%", height: "100%", ...style }}>
      <Tag className="sr-only">{safeTexts.join(", ")}</Tag>
      <span aria-hidden="true" style={{ visibility: "hidden", whiteSpace: "pre", ...font }}>{longest}</span>
      <span ref={firstRef} aria-hidden="true" style={slotStyle}>{safeTexts[0]}</span>
      <span ref={secondRef} aria-hidden="true" style={{ ...slotStyle, opacity: 0 }} />
    </div>
  );
}
