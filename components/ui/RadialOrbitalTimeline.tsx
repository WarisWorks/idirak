"use client";

import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import type { LucideIcon } from "lucide-react";
import { Link2, X } from "lucide-react";
import { ArrowUpRight } from "@/components/ui/SpriteIcon";

export type OrbitalStatus = "active" | "beta" | "paused";

export interface OrbitalItem {
  id: number;
  /** Node label, shown under the icon and as the card heading. */
  title: string;
  /** Short tag shown next to the status badge (a category, a date, ...). */
  category?: string;
  /** The description revealed when the node is clicked. */
  content: string;
  icon: LucideIcon;
  /** Ids of the items offered as shortcuts at the bottom of the card. */
  relatedIds?: number[];
  status?: OrbitalStatus;
  /** When set, the card shows a link out to the tool. */
  url?: string;
}

interface RadialOrbitalTimelineProps {
  items: OrbitalItem[];
  /** Rendered in the middle of the orbit while no node is selected. */
  hub?: ReactNode;
  className?: string;
  /** Heading above the shortcut chips. */
  relatedLabel?: string;
  /** Label of the link out to `item.url`. */
  ctaLabel?: string;
  closeLabel?: string;
  statusLabels?: Partial<Record<OrbitalStatus, string>>;
  /** Degrees per tick (50ms). Set to 0 to disable the auto rotation. */
  rotationSpeed?: number;
}

const TICK_MS = 50;
const NODE_SIZE = 40;
const FALLBACK_SIZE = 352;

const STATUS_STYLES: Record<OrbitalStatus, string> = {
  active: "border-color-4/40 bg-color-4/10 text-color-4",
  beta: "border-color-2/40 bg-color-2/10 text-color-2",
  paused: "border-n-1/20 bg-n-1/5 text-n-4",
};

export default function RadialOrbitalTimeline({
  items,
  hub,
  className = "",
  relatedLabel = "Connected tools",
  ctaLabel = "Open",
  closeLabel = "Close",
  statusLabels,
  rotationSpeed = 0.3,
}: RadialOrbitalTimelineProps) {
  const [rotationAngle, setRotationAngle] = useState(0);
  const [activeId, setActiveId] = useState<number | null>(null);
  const [size, setSize] = useState(FALLBACK_SIZE);
  const [holdStill, setHoldStill] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const [isHovered, setIsHovered] = useState(false);

  const containerRef = useRef<HTMLDivElement>(null);
  const nodeRefs = useRef<Record<number, HTMLButtonElement | null>>({});

  const activeItem = useMemo(
    () => items.find((item) => item.id === activeId) ?? null,
    [items, activeId]
  );

  // The orbit radius follows the container so the nodes stay inside it on
  // every breakpoint instead of using the fixed 200px of the original design.
  useEffect(() => {
    const element = containerRef.current;
    if (!element) return;

    const observer = new ResizeObserver(([entry]) => {
      setSize(entry.contentRect.width);
    });
    observer.observe(element);

    return () => observer.disconnect();
  }, []);

  // The orbit turns by re-rendering every node 20 times a second, a quarter
  // of a mid-range phone's main thread while it is on screen. It turns only on
  // desktop-class devices, the ones that also autoplay the video previews
  // (lib/viewport-video.ts); elsewhere it stays put and still opens on tap.
  useEffect(() => {
    const query = window.matchMedia(
      "(prefers-reduced-motion: reduce), not all and (hover: hover) and (pointer: fine)"
    );
    const update = () => setHoldStill(query.matches);

    update();
    query.addEventListener("change", update);

    return () => query.removeEventListener("change", update);
  }, []);

  // Off-screen orbits should not keep re-rendering 20 times a second.
  useEffect(() => {
    const element = containerRef.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => setIsVisible(entry.isIntersecting),
      { threshold: 0 }
    );
    observer.observe(element);

    return () => observer.disconnect();
  }, []);

  const autoRotate =
    rotationSpeed > 0 &&
    !holdStill &&
    isVisible &&
    !isHovered &&
    activeId === null;

  useEffect(() => {
    if (!autoRotate) return;

    const timer = setInterval(() => {
      setRotationAngle((previous) =>
        Number(((previous + rotationSpeed) % 360).toFixed(3))
      );
    }, TICK_MS);

    return () => clearInterval(timer);
  }, [autoRotate, rotationSpeed]);

  // Bring the selected node to the top of the orbit so the card below it is
  // never covered by the node itself.
  const centerViewOnNode = useCallback(
    (nodeId: number) => {
      const index = items.findIndex((item) => item.id === nodeId);
      if (index < 0) return;

      setRotationAngle(((270 - (index / items.length) * 360) % 360 + 360) % 360);
    },
    [items]
  );

  const selectNode = useCallback(
    (nodeId: number) => {
      setActiveId((previous) => {
        if (previous === nodeId) return null;

        centerViewOnNode(nodeId);
        return nodeId;
      });
    },
    [centerViewOnNode]
  );

  const close = useCallback(() => setActiveId(null), []);

  useEffect(() => {
    if (activeId === null) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        close();
        nodeRefs.current[activeId]?.focus();
      }
    };

    document.addEventListener("keydown", onKeyDown);

    return () => document.removeEventListener("keydown", onKeyDown);
  }, [activeId, close]);

  const radius = Math.max(size * 0.38, NODE_SIZE);
  const relatedIds = activeItem?.relatedIds ?? [];

  return (
    <div
      ref={containerRef}
      className={`relative mx-auto aspect-square w-full max-w-[22rem] md:max-w-[26rem] ${className}`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={(event) => {
        if (event.target === containerRef.current) close();
      }}
    >
      <div className="pointer-events-none absolute inset-0 rounded-full border border-n-6" />
      <div className="pointer-events-none absolute inset-[16%] rounded-full border border-n-6" />

      {hub && (
        <div
          className={`absolute left-1/2 top-1/2 z-[1] -translate-x-1/2 -translate-y-1/2 transition-all duration-500 ${
            activeItem ? "scale-75 opacity-0" : "scale-100 opacity-100"
          }`}
          aria-hidden={activeItem ? true : undefined}
        >
          {hub}
        </div>
      )}

      {items.map((item, index) => {
        const angle = ((index / items.length) * 360 + rotationAngle) % 360;
        const radian = (angle * Math.PI) / 180;
        // Rounded so the string React renders on the server survives the
        // browser's CSSOM serialisation untouched and hydration stays quiet.
        const x = Math.round(radius * Math.cos(radian) * 100) / 100;
        const y = Math.round(radius * Math.sin(radian) * 100) / 100;
        const isActive = item.id === activeId;
        const isRelated = relatedIds.includes(item.id);
        const Icon = item.icon;

        return (
          <div
            key={item.id}
            className="absolute left-1/2 top-1/2"
            style={{
              transform: `translate(${x}px, ${y}px)`,
              zIndex: isActive ? 30 : Math.round(10 + 5 * Math.cos(radian)),
              opacity: isActive || !activeItem ? 1 : 0.55,
              transitionProperty: "opacity",
              transitionDuration: "300ms",
            }}
          >
            <button
              type="button"
              ref={(element) => {
                nodeRefs.current[item.id] = element;
              }}
              aria-expanded={isActive}
              aria-controls={isActive ? "orbital-detail" : undefined}
              onClick={(event) => {
                event.stopPropagation();
                selectNode(item.id);
              }}
              onFocus={() => setIsHovered(true)}
              onBlur={() => setIsHovered(false)}
              className="flex -translate-x-1/2 -translate-y-1/2 flex-col items-center outline-none"
            >
              <span
                className={`flex h-10 w-10 items-center justify-center rounded-xl border transition duration-300 ${
                  isActive
                    ? "scale-110 border-color-1/60 bg-color-1/20 text-n-1 shadow-[0_0_24px_rgba(172,106,255,0.45)]"
                    : isRelated
                      ? "border-color-1/40 bg-n-7 text-color-1"
                      : "border-n-1/15 bg-n-7 text-color-1 hover:scale-110 hover:border-color-1/40"
                }`}
              >
                <Icon aria-hidden="true" className="h-5 w-5" />
              </span>
              <span
                className={`mt-2 line-clamp-2 w-24 text-center text-[0.65rem] leading-tight transition-colors duration-300 ${
                  isActive ? "text-n-1" : "text-n-4"
                }`}
              >
                {item.title}
              </span>
            </button>
          </div>
        );
      })}

      {activeItem && (
        <div
          id="orbital-detail"
          role="dialog"
          aria-label={activeItem.title}
          onClick={(event) => event.stopPropagation()}
          className="absolute left-1/2 top-1/2 z-40 w-[15rem] -translate-x-1/2 -translate-y-1/2 rounded-2xl border border-n-1/15 bg-n-8/90 p-4 text-start shadow-[0_20px_60px_rgba(0,0,0,0.55)] backdrop-blur-lg md:w-[17rem]"
        >
          <button
            type="button"
            onClick={close}
            aria-label={closeLabel}
            className="absolute end-2 top-2 flex h-6 w-6 items-center justify-center rounded-full text-n-4 transition-colors hover:text-n-1"
          >
            <X aria-hidden="true" className="h-3.5 w-3.5" />
          </button>

          <div className="flex flex-wrap items-center gap-2 pe-6">
            {activeItem.status && (
              <span
                className={`rounded-full border px-2 py-0.5 text-[0.6rem] uppercase tracking-tagline ${
                  STATUS_STYLES[activeItem.status]
                }`}
              >
                {statusLabels?.[activeItem.status] ?? activeItem.status}
              </span>
            )}
            {activeItem.category && (
              <span className="text-[0.65rem] text-n-4">
                {activeItem.category}
              </span>
            )}
          </div>

          <h3 className="mt-2 text-sm font-semibold text-n-1">
            {activeItem.title}
          </h3>
          <p className="mt-2 text-xs leading-5 text-n-3">
            {activeItem.content}
          </p>

          {activeItem.url && (
            <a
              href={activeItem.url}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-color-1 transition-colors hover:text-n-1"
            >
              {ctaLabel}
              <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5" />
            </a>
          )}

          {relatedIds.length > 0 && (
            <div className="mt-3 border-t border-n-1/10 pt-3">
              <div className="mb-2 flex items-center gap-1 text-[0.6rem] uppercase tracking-tagline text-n-4">
                <Link2 aria-hidden="true" className="h-3 w-3" />
                {relatedLabel}
              </div>
              <div className="flex flex-wrap gap-1.5">
                {relatedIds.map((relatedId) => {
                  const related = items.find((item) => item.id === relatedId);
                  if (!related) return null;

                  return (
                    <button
                      key={relatedId}
                      type="button"
                      onClick={() => selectNode(relatedId)}
                      className="rounded-lg border border-n-1/15 px-2 py-1 text-[0.65rem] text-n-3 transition-colors hover:border-color-1/40 hover:text-n-1"
                    >
                      {related.title}
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
