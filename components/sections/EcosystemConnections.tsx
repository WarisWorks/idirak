"use client";

import { useId, useSyncExternalStore, type CSSProperties } from "react";
import styles from "./EcosystemConnections.module.css";

const routes = [
  { path: "M600 420C486 286 442 116 300 90", x: 300, y: 90 },
  { path: "M600 420C491 367 439 300 312 300", x: 312, y: 300 },
  { path: "M600 420C494 462 439 505 312 510", x: 312, y: 510 },
  { path: "M600 420C486 566 442 694 300 720", x: 300, y: 720 },
  { path: "M600 420C714 286 758 116 900 90", x: 900, y: 90 },
  { path: "M600 420C709 367 761 300 888 300", x: 888, y: 300 },
  { path: "M600 420C706 462 761 505 888 510", x: 888, y: 510 },
  { path: "M600 420C714 566 758 694 900 720", x: 900, y: 720 },
];

const colors = ["#A78BFA", "#36D8FF", "#34D399", "#A78BFA", "#36D8FF", "#34D399", "#A78BFA", "#36D8FF"];

const motionQuery = "(min-width: 1280px) and (prefers-reduced-motion: no-preference)";

function subscribeMotionAllowed(onChange: () => void) {
  const query = window.matchMedia(motionQuery);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
}

function getMotionAllowed() {
  return window.matchMedia(motionQuery).matches;
}

function getServerMotionAllowed() {
  return false;
}

function Comet({
  path,
  index,
  phase,
  tailId,
}: {
  path: string;
  index: number;
  phase: number;
  tailId: string;
}) {
  const duration = 3.6 + (index % 3) * 0.45;
  const begin = -index * 0.47 - (phase * duration) / 2;
  const reverse = index % 2 === 1;

  return (
    <g className={styles.comet}>
      <path d="M-38 0Q-13-2.8 0-1.8L3 0 0 1.8Q-13 2.8-38 0Z" fill={`url(#${tailId})`} />
      <ellipse className={styles.cometAura} cx="-1" rx="10" ry="6" />
      <circle className={styles.cometGlow} r="4.5" />
      <circle className={styles.cometHead} r="1.8" />
      <animateMotion
        path={path}
        dur={`${duration}s`}
        begin={`${begin}s`}
        repeatCount="indefinite"
        rotate={reverse ? "auto-reverse" : "auto"}
        keyPoints={reverse ? "1;0" : "0;1"}
        keyTimes="0;1"
        calcMode="linear"
      />
      <animate
        attributeName="opacity"
        values="0;1;1;0"
        keyTimes="0;0.08;0.9;1"
        dur={`${duration}s`}
        begin={`${begin}s`}
        repeatCount="indefinite"
      />
    </g>
  );
}

export default function EcosystemConnections({
  activeIndex,
  running,
}: {
  activeIndex: number | null;
  running: boolean;
}) {
  const id = useId().replace(/:/g, "");
  const motionAllowed = useSyncExternalStore(
    subscribeMotionAllowed,
    getMotionAllowed,
    getServerMotionAllowed,
  );
  const animate = running && motionAllowed;

  return (
    <svg
      aria-hidden="true"
      focusable="false"
      className={`${styles.map} ${animate ? styles.running : ""}`}
      viewBox="0 0 1200 840"
      preserveAspectRatio="none"
      data-has-active={activeIndex !== null}
    >
      <defs>
        {routes.map((route, index) => (
          <linearGradient
            key={`route-${index}`}
            id={`${id}-route-${index}`}
            gradientUnits="userSpaceOnUse"
            x1="600"
            y1="420"
            x2={route.x}
            y2={route.y}
          >
            <stop offset="0%" stopColor="#8B5CFF" />
            <stop offset="58%" stopColor={colors[index]} />
            <stop offset="100%" stopColor={colors[index]} stopOpacity="0.62" />
          </linearGradient>
        ))}
        {colors.map((color, index) => (
          <linearGradient
            key={`tail-${index}`}
            id={`${id}-tail-${index}`}
            gradientUnits="userSpaceOnUse"
            x1="-38"
            y1="0"
            x2="3"
            y2="0"
          >
            <stop offset="0%" stopColor={color} stopOpacity="0" />
            <stop offset="60%" stopColor={color} stopOpacity="0.72" />
            <stop offset="100%" stopColor="#FFFFFF" />
          </linearGradient>
        ))}
      </defs>

      {routes.map((route, index) => (
        <g
          key={index}
          className={styles.route}
          data-active={activeIndex === index}
          style={
            {
              "--route-color": colors[index],
              "--route-delay": `${index * -0.48}s`,
            } as CSSProperties
          }
        >
          <g fill="none" stroke={`url(#${id}-route-${index})`}>
            <path className={styles.cableAura} d={route.path} />
            <path className={styles.cableGlow} d={route.path} />
            <path className={styles.cable} d={route.path} />
            <path className={styles.current} d={route.path} pathLength="100" />
          </g>
          <g className={styles.endpoint} transform={`translate(${route.x} ${route.y})`}>
            <circle className={styles.endpointOuter} r="10" />
            <circle className={styles.endpointInner} r="5" />
            <circle className={styles.endpointDot} r="2.2" />
          </g>
          {animate && (
            <g className={styles.packets}>
              <Comet path={route.path} index={index} phase={0} tailId={`${id}-tail-${index}`} />
              <Comet path={route.path} index={index} phase={1} tailId={`${id}-tail-${index}`} />
            </g>
          )}
        </g>
      ))}
    </svg>
  );
}
