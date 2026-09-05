"use client";

import { useEffect, useId, useRef, useState, useSyncExternalStore, type CSSProperties, type RefObject } from "react";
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

function Particle({
  path,
  index,
  onArrival,
}: {
  path: string;
  index: number;
  onArrival: (index: number) => void;
}) {
  const motionRef = useRef<SVGAnimateMotionElement>(null);
  const duration = 6.5 + (index % 3) * 0.6;
  const begin = -index * 0.83;

  useEffect(() => {
    const motion = motionRef.current;
    if (!motion) return;
    const arrive = () => onArrival(index);
    // The loop boundary is when the dot touches the receiving card.
    motion.addEventListener("repeatEvent", arrive);
    return () => motion.removeEventListener("repeatEvent", arrive);
  }, [index, onArrival]);

  return (
    <circle className={styles.particle} r="3.4">
      <animateMotion
        ref={motionRef}
        path={path}
        dur={`${duration}s`}
        begin={`${begin}s`}
        repeatCount="indefinite"
        keyPoints="0;1"
        keyTimes="0;1"
        calcMode="linear"
      />
      <animate
        attributeName="opacity"
        values="0;0.9;0.9"
        keyTimes="0;0.08;1"
        dur={`${duration}s`}
        begin={`${begin}s`}
        repeatCount="indefinite"
      />
    </circle>
  );
}

export default function EcosystemConnections({
  activeIndex,
  running,
  stageRef,
  onArrival,
}: {
  activeIndex: number | null;
  running: boolean;
  stageRef: RefObject<HTMLDivElement | null>;
  onArrival: (index: number) => void;
}) {
  const id = useId().replace(/:/g, "");
  const mapRef = useRef<SVGSVGElement>(null);
  const [measuredRoutes, setMeasuredRoutes] = useState(routes);
  const motionAllowed = useSyncExternalStore(
    subscribeMotionAllowed,
    getMotionAllowed,
    getServerMotionAllowed,
  );
  const animate = running && motionAllowed;

  useEffect(() => {
    const map = mapRef.current;
    const stage = stageRef.current;
    if (!map || !stage) return;
    // Measure wrappers so hovering a card never moves its connection target.
    const cards = [...stage.querySelectorAll<HTMLElement>("[data-connection-index]")];
    const observer = new ResizeObserver(() => {
      const bounds = map.getBoundingClientRect();
      if (!bounds.width || !bounds.height) return;
      const next = routes.map((fallback, index) => {
        const card = cards[index]?.getBoundingClientRect();
        if (!card) return fallback;
        const x = Number((((index < 4 ? card.right : card.left) - bounds.left) / bounds.width * 1200).toFixed(2));
        const y = Number(((card.top + card.height / 2 - bounds.top) / bounds.height * 840).toFixed(2));
        return {
          x,
          y,
          path: `M600 420C${600 + (x - 600) * 0.38} ${420 + (y - 420) * 0.4} ${600 + (x - 600) * 0.6} ${y} ${x} ${y}`,
        };
      });
      setMeasuredRoutes((previous) => next.every((route, index) => route.path === previous[index].path) ? previous : next);
    });
    observer.observe(map);
    cards.forEach((card) => observer.observe(card));
    return () => observer.disconnect();
  }, [stageRef]);

  return (
    <svg
      ref={mapRef}
      aria-hidden="true"
      focusable="false"
      className={styles.map}
      viewBox="0 0 1200 840"
      preserveAspectRatio="none"
      data-has-active={activeIndex !== null}
    >
      <defs>
        {measuredRoutes.map((route, index) => (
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
      </defs>

      {measuredRoutes.map((route, index) => (
        <g
          key={index}
          className={styles.route}
          data-active={activeIndex === index}
          style={
            {
              "--route-color": colors[index],
            } as CSSProperties
          }
        >
          <path
            className={styles.connection}
            d={route.path}
            fill="none"
            stroke={`url(#${id}-route-${index})`}
          />
          {animate && <Particle path={route.path} index={index} onArrival={onArrival} />}
        </g>
      ))}
    </svg>
  );
}
