"use client";

import {
  useCallback,
  useEffect,
  useRef,
  type CSSProperties,
  type ReactNode,
  type PointerEvent as ReactPointerEvent,
} from "react";
import "./BorderGlow.css";

type BorderGlowProps = {
  children: ReactNode;
  className?: string;
  edgeSensitivity?: number;
  glowColor?: string;
  backgroundColor?: string;
  borderRadius?: number;
  glowRadius?: number;
  glowIntensity?: number;
  coneSpread?: number;
  animated?: boolean;
  colors?: string[];
  fillOpacity?: number;
};

type GlowStyle = CSSProperties & Record<`--${string}`, string | number>;

const GRADIENT_POSITIONS = [
  "80% 55%",
  "69% 34%",
  "8% 6%",
  "41% 38%",
  "86% 85%",
  "82% 18%",
  "51% 4%",
];
const GRADIENT_KEYS = [
  "--gradient-one",
  "--gradient-two",
  "--gradient-three",
  "--gradient-four",
  "--gradient-five",
  "--gradient-six",
  "--gradient-seven",
];
const COLOR_MAP = [0, 1, 2, 0, 1, 2, 1];
const DEFAULT_COLORS = ["#8b5cf6", "#ec4899", "#38bdf8"];

function parseHsl(value: string) {
  const match = value.match(/([\d.]+)\s*([\d.]+)%?\s*([\d.]+)%?/);
  if (!match) return { h: 263, s: 90, l: 72 };
  return {
    h: Number.parseFloat(match[1]),
    s: Number.parseFloat(match[2]),
    l: Number.parseFloat(match[3]),
  };
}

function buildGlowVars(glowColor: string, intensity: number) {
  const { h, s, l } = parseHsl(glowColor);
  const base = `${h}deg ${s}% ${l}%`;
  const opacities = [100, 60, 50, 40, 30, 20, 10];
  const keys = ["", "-60", "-50", "-40", "-30", "-20", "-10"];
  const variables: Record<string, string> = {};

  opacities.forEach((opacity, index) => {
    variables[`--glow-color${keys[index]}`] =
      `hsl(${base} / ${Math.min(opacity * intensity, 100)}%)`;
  });

  return variables;
}

function buildGradientVars(colors: string[]) {
  const palette = colors.length ? colors : DEFAULT_COLORS;
  const variables: Record<string, string> = {};

  GRADIENT_KEYS.forEach((key, index) => {
    const color = palette[Math.min(COLOR_MAP[index], palette.length - 1)];
    variables[key] =
      `radial-gradient(at ${GRADIENT_POSITIONS[index]}, ${color} 0px, transparent 50%)`;
  });
  variables["--gradient-base"] = `linear-gradient(${palette[0]} 0 100%)`;

  return variables;
}

const easeOutCubic = (value: number) => 1 - Math.pow(1 - value, 3);
const easeInCubic = (value: number) => value * value * value;

function animateValue({
  start = 0,
  end = 100,
  duration = 1000,
  delay = 0,
  ease = easeOutCubic,
  onUpdate,
  onEnd,
}: {
  start?: number;
  end?: number;
  duration?: number;
  delay?: number;
  ease?: (value: number) => number;
  onUpdate: (value: number) => void;
  onEnd?: () => void;
}) {
  let animationFrame = 0;
  let cancelled = false;

  const timeout = window.setTimeout(() => {
    const startedAt = performance.now();

    const tick = () => {
      if (cancelled) return;
      const progress = Math.min((performance.now() - startedAt) / duration, 1);
      onUpdate(start + (end - start) * ease(progress));
      if (progress < 1) animationFrame = requestAnimationFrame(tick);
      else onEnd?.();
    };

    animationFrame = requestAnimationFrame(tick);
  }, delay);

  return () => {
    cancelled = true;
    window.clearTimeout(timeout);
    cancelAnimationFrame(animationFrame);
  };
}

export default function BorderGlow({
  children,
  className = "",
  edgeSensitivity = 30,
  glowColor = "263 90 72",
  backgroundColor = "rgb(var(--n-7))",
  borderRadius = 24,
  glowRadius = 32,
  glowIntensity = 0.8,
  coneSpread = 25,
  animated = false,
  colors = DEFAULT_COLORS,
  fillOpacity = 0.24,
}: BorderGlowProps) {
  const cardRef = useRef<HTMLDivElement>(null);

  const handlePointerMove = useCallback(
    (event: ReactPointerEvent<HTMLDivElement>) => {
      const card = cardRef.current;
      if (!card || event.pointerType === "touch") return;

      const rect = card.getBoundingClientRect();
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      const x = event.clientX - rect.left;
      const y = event.clientY - rect.top;
      const distanceX = x - centerX;
      const distanceY = y - centerY;
      const scaleX =
        distanceX === 0
          ? Number.POSITIVE_INFINITY
          : centerX / Math.abs(distanceX);
      const scaleY =
        distanceY === 0
          ? Number.POSITIVE_INFINITY
          : centerY / Math.abs(distanceY);
      const edge = Math.min(
        Math.max(1 / Math.min(scaleX, scaleY), 0),
        1,
      );
      const rawAngle =
        distanceX === 0 && distanceY === 0
          ? 0
          : Math.atan2(distanceY, distanceX) * (180 / Math.PI) + 90;
      const angle = rawAngle < 0 ? rawAngle + 360 : rawAngle;

      card.style.setProperty("--edge-proximity", (edge * 100).toFixed(3));
      card.style.setProperty("--cursor-angle", `${angle.toFixed(3)}deg`);
    },
    [],
  );

  useEffect(() => {
    const card = cardRef.current;
    if (
      !animated ||
      !card ||
      window.matchMedia("(prefers-reduced-motion: reduce), (max-width: 767px), (hover: none), (pointer: coarse)").matches
    ) {
      return;
    }

    const angleStart = 110;
    const angleEnd = 465;
    card.classList.add("sweep-active");
    card.style.setProperty("--cursor-angle", `${angleStart}deg`);

    const cleanups = [
      animateValue({
        duration: 500,
        onUpdate: (value) =>
          card.style.setProperty("--edge-proximity", value.toFixed(3)),
      }),
      animateValue({
        ease: easeInCubic,
        duration: 1500,
        end: 50,
        onUpdate: (value) =>
          card.style.setProperty(
            "--cursor-angle",
            `${(angleEnd - angleStart) * (value / 100) + angleStart}deg`,
          ),
      }),
      animateValue({
        ease: easeOutCubic,
        delay: 1500,
        duration: 2250,
        start: 50,
        end: 100,
        onUpdate: (value) =>
          card.style.setProperty(
            "--cursor-angle",
            `${(angleEnd - angleStart) * (value / 100) + angleStart}deg`,
          ),
      }),
      animateValue({
        ease: easeInCubic,
        delay: 2500,
        duration: 1500,
        start: 100,
        end: 0,
        onUpdate: (value) =>
          card.style.setProperty("--edge-proximity", value.toFixed(3)),
        onEnd: () => card.classList.remove("sweep-active"),
      }),
    ];

    return () => {
      cleanups.forEach((cleanup) => cleanup());
      card.classList.remove("sweep-active");
    };
  }, [animated]);

  const style: GlowStyle = {
    "--card-bg": backgroundColor,
    "--edge-sensitivity": edgeSensitivity,
    "--border-radius": `${borderRadius}px`,
    "--glow-padding": `${glowRadius}px`,
    "--cone-spread": coneSpread,
    "--fill-opacity": fillOpacity,
    ...buildGlowVars(glowColor, glowIntensity),
    ...buildGradientVars(colors),
  };

  return (
    <div
      ref={cardRef}
      onPointerMove={handlePointerMove}
      className={`border-glow-card ${className}`}
      style={style}
    >
      <span aria-hidden="true" className="edge-light" />
      <div className="border-glow-inner">{children}</div>
    </div>
  );
}
