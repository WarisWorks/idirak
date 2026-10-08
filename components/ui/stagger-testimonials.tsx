"use client";

import Image, { type ImageProps } from "next/image";
import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type CSSProperties,
  type PointerEvent as ReactPointerEvent,
} from "react";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { Star } from "@/components/ui/SpriteIcon";
import { cn } from "@/lib/utils";

export type StaggerTestimonial = {
  id: string | number;
  /** The testimonial body. Rendered as a blockquote. */
  quote: string;
  name: string;
  role: string;
  /** Optional local image. Falls back to a gradient monogram tile. */
  avatar?: ImageProps["src"];
  /** 0–5. Omit to hide the star row. */
  rating?: number;
};

type StaggerTestimonialsProps = {
  testimonials: StaggerTestimonial[];
  dir?: "ltr" | "rtl";
  /** Milliseconds between automatic advances. `0` disables autoplay. */
  autoplayMs?: number;
  labels?: {
    previous: string;
    next: string;
    region: string;
    goTo: (name: string) => string;
  };
  className?: string;
};

type StageItem = StaggerTestimonial & { key: number };

/** Accent tokens from `globals.css`, cycled so neighbouring cards differ. */
const ACCENTS = [
  "--accent-violet",
  "--accent-emerald",
  "--accent-blue",
  "--accent-gold",
  "--accent-pink",
  "--accent-coral",
] as const;

/** Cards further than this from the centre are faded out entirely. */
const VISIBLE_DEPTH = 3;

const DRAG_THRESHOLD = 48;

const defaultLabels: NonNullable<StaggerTestimonialsProps["labels"]> = {
  previous: "Previous testimonial",
  next: "Next testimonial",
  region: "Testimonials",
  goTo: (name) => `Show testimonial from ${name}`,
};

function useStageMetrics() {
  const [metrics, setMetrics] = useState({ cardSize: 300, stageHeight: 520 });

  useEffect(() => {
    const update = () => {
      const width = window.innerWidth;
      if (width >= 1024) setMetrics({ cardSize: 372, stageHeight: 600 });
      else if (width >= 640) setMetrics({ cardSize: 324, stageHeight: 560 });
      else setMetrics({ cardSize: 268, stageHeight: 480 });
    };

    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  return metrics;
}

function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduced(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  return reduced;
}

function monogram(name: string) {
  return Array.from(name.trim())[0]?.toUpperCase() ?? "?";
}

type TestimonialCardProps = {
  testimonial: StaggerTestimonial;
  accent: string;
  position: number;
  cardSize: number;
  rtlSign: 1 | -1;
  onSelect: (steps: number) => void;
};

function TestimonialCard({
  testimonial,
  accent,
  position,
  cardSize,
  rtlSign,
  onSelect,
}: TestimonialCardProps) {
  const depth = Math.abs(position);
  const isCenter = position === 0;
  const isHidden = depth > VISIBLE_DEPTH;
  const side = Math.sign(position) * rtlSign;

  const style: CSSProperties = {
    width: cardSize,
    height: cardSize * 1.06,
    zIndex: 30 - depth,
    opacity: isHidden ? 0 : Math.max(0, 1 - depth * 0.24),
    filter: depth > 1 ? `blur(${(depth - 1) * 1.1}px)` : undefined,
    pointerEvents: isHidden ? "none" : "auto",
    transform: [
      "translate(-50%, -50%)",
      `translateX(${side * depth * cardSize * 0.6}px)`,
      `translateY(${isCenter ? -22 : 16 + depth * 7}px)`,
      `rotate(${isCenter ? 0 : side * (2.4 + depth * 0.8)}deg)`,
      `scale(${isCenter ? 1 : 1 - depth * 0.055})`,
    ].join(" "),
    ["--card-accent" as string]: `rgb(var(${accent}))`,
  };

  return (
    <article
      aria-hidden={isHidden || undefined}
      className={cn(
        "v2-testimonial-card",
        isCenter && "v2-testimonial-card-active",
      )}
      style={style}
      onClick={() => onSelect(position)}
    >
      <div aria-hidden="true" className="v2-testimonial-card-sheen" />
      <Quote
        aria-hidden="true"
        className="v2-testimonial-quote-mark h-9 w-9 shrink-0"
      />

      <blockquote className="v2-testimonial-quote">
        {testimonial.quote}
      </blockquote>

      <footer className="mt-auto flex items-center gap-3 pt-5">
        <span className="v2-testimonial-avatar">
          {testimonial.avatar ? (
            <Image
              src={testimonial.avatar}
              alt=""
              fill
              sizes="56px"
              className="object-cover"
            />
          ) : (
            <span aria-hidden="true" className="v2-testimonial-monogram">
              {monogram(testimonial.name)}
            </span>
          )}
        </span>

        <span className="min-w-0">
          <span className="block truncate text-sm font-semibold text-n-1">
            {testimonial.name}
          </span>
          <span className="block truncate text-xs text-n-3">
            {testimonial.role}
          </span>
          {typeof testimonial.rating === "number" && (
            <span className="mt-1 flex gap-0.5">
              {Array.from({ length: 5 }).map((_, index) => (
                <Star
                  key={index}
                  aria-hidden="true"
                  className={cn(
                    "h-3 w-3",
                    index < testimonial.rating!
                      ? "fill-color-2 text-color-2"
                      : "text-n-5",
                  )}
                />
              ))}
            </span>
          )}
        </span>
      </footer>
    </article>
  );
}

export function StaggerTestimonials({
  testimonials,
  dir = "ltr",
  autoplayMs = 5200,
  labels,
  className,
}: StaggerTestimonialsProps) {
  const copy = { ...defaultLabels, ...labels };
  const rtlSign: 1 | -1 = dir === "rtl" ? -1 : 1;
  const { cardSize, stageHeight } = useStageMetrics();
  const prefersReducedMotion = usePrefersReducedMotion();

  const keyRef = useRef(testimonials.length);
  const [items, setItems] = useState<StageItem[]>(() =>
    testimonials.map((testimonial, index) => ({ ...testimonial, key: index })),
  );
  const [paused, setPaused] = useState(false);

  // Rebuild the stage when the caller swaps the source list (e.g. a language
  // change). Compared by content so an inline array literal cannot loop, and
  // adjusted during render rather than in an effect so the stage never paints
  // a frame of the previous language.
  const signature = useMemo(
    () =>
      testimonials
        .map((item) => `${item.id}\u0000${item.name}\u0000${item.quote}`)
        .join("|"),
    [testimonials],
  );
  const [renderedSignature, setRenderedSignature] = useState(signature);

  if (renderedSignature !== signature) {
    setRenderedSignature(signature);
    // `keyRef` only ever moves forward, so it can never collide with the
    // index-based keys handed out here.
    setItems(testimonials.map((item, index) => ({ ...item, key: index })));
  }

  const accentById = useMemo(() => {
    const map = new Map<StaggerTestimonial["id"], string>();
    testimonials.forEach((item, index) => {
      map.set(item.id, ACCENTS[index % ACCENTS.length]);
    });
    return map;
  }, [testimonials]);

  const handleMove = useCallback((steps: number) => {
    if (!steps) return;
    setItems((previous) => {
      if (previous.length < 2) return previous;
      const next = [...previous];
      const count = Math.min(Math.abs(steps), next.length);

      for (let i = 0; i < count; i += 1) {
        if (steps > 0) {
          const item = next.shift();
          if (!item) return previous;
          // A fresh key remounts the wrapping card so it fades in at its new
          // edge instead of sliding across the whole stage.
          next.push({ ...item, key: (keyRef.current += 1) });
        } else {
          const item = next.pop();
          if (!item) return previous;
          next.unshift({ ...item, key: (keyRef.current += 1) });
        }
      }
      return next;
    });
  }, []);

  useEffect(() => {
    if (!autoplayMs || paused || prefersReducedMotion) return;
    const timer = window.setInterval(() => handleMove(1), autoplayMs);
    return () => window.clearInterval(timer);
  }, [autoplayMs, paused, prefersReducedMotion, handleMove]);

  const dragOrigin = useRef<number | null>(null);

  const handlePointerDown = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (event.pointerType === "mouse" && event.button !== 0) return;
    dragOrigin.current = event.clientX;
  };

  const handlePointerUp = (event: ReactPointerEvent<HTMLDivElement>) => {
    const origin = dragOrigin.current;
    dragOrigin.current = null;
    if (origin === null) return;

    const delta = event.clientX - origin;
    if (Math.abs(delta) < DRAG_THRESHOLD) return;
    handleMove(delta * rtlSign < 0 ? 1 : -1);
  };

  const middle = Math.floor(items.length / 2);
  const activeId = items[middle]?.id;

  return (
    <div
      dir={dir}
      className={cn("v2-testimonial-stage-wrap", className)}
      role="group"
      aria-roledescription="carousel"
      aria-label={copy.region}
      tabIndex={0}
      onKeyDown={(event) => {
        if (event.key === "ArrowRight") {
          event.preventDefault();
          handleMove(rtlSign);
        } else if (event.key === "ArrowLeft") {
          event.preventDefault();
          handleMove(-rtlSign);
        }
      }}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <div
        className="v2-testimonial-stage"
        style={{ height: stageHeight }}
        onPointerDown={handlePointerDown}
        onPointerUp={handlePointerUp}
        onPointerCancel={() => {
          dragOrigin.current = null;
        }}
      >
        <div aria-hidden="true" className="v2-testimonial-glow" />

        {items.map((item, index) => (
          <TestimonialCard
            key={item.key}
            testimonial={item}
            accent={accentById.get(item.id) ?? ACCENTS[0]}
            position={index - middle}
            cardSize={cardSize}
            rtlSign={rtlSign}
            onSelect={handleMove}
          />
        ))}
      </div>

      <div className="mt-6 flex items-center justify-center gap-4">
        <button
          type="button"
          onClick={() => handleMove(-1)}
          className="v2-icon-button"
          aria-label={copy.previous}
        >
          {dir === "rtl" ? (
            <ChevronRight aria-hidden="true" className="h-5 w-5" />
          ) : (
            <ChevronLeft aria-hidden="true" className="h-5 w-5" />
          )}
        </button>

        <div className="flex items-center">
          {testimonials.map((item) => (
            <button
              key={item.id}
              type="button"
              className={cn(
                "v2-testimonial-dot",
                item.id === activeId && "v2-testimonial-dot-active",
              )}
              aria-label={copy.goTo(item.name)}
              aria-current={item.id === activeId || undefined}
              onClick={() => {
                const target = items.findIndex(
                  (candidate) => candidate.id === item.id,
                );
                if (target >= 0) handleMove(target - middle);
              }}
            />
          ))}
        </div>

        <button
          type="button"
          onClick={() => handleMove(1)}
          className="v2-icon-button"
          aria-label={copy.next}
        >
          {dir === "rtl" ? (
            <ChevronLeft aria-hidden="true" className="h-5 w-5" />
          ) : (
            <ChevronRight aria-hidden="true" className="h-5 w-5" />
          )}
        </button>
      </div>
    </div>
  );
}

export default StaggerTestimonials;
