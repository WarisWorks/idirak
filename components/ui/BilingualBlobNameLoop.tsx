"use client";

import * as React from "react";
import {
  AnimatePresence,
  animate,
  motion,
  useMotionValue,
  useReducedMotion,
  useTransform,
} from "framer-motion";

const NAME_PAIRS = [
  { latin: "Idirak", uyghur: "ئىدراك" },
  { latin: "UyghurAI", uyghur: "سۈنئىي ئىدراك" },
] as const;

const LONGEST_LATIN_NAME = "UyghurAI";
const LONGEST_UYGHUR_NAME = "سۈنئىي ئىدراك";
const BLOB_SIZE = 10;
const BLOB_STRETCH = 1.75;
const HOLD_MS = 1_700;
const CHARACTER_BLUR = 12;
const CHARACTER_START_Y = 10;
const WIPE_COLOR = "#f4f1ff";
const REVEAL_COLOR = "#7c5cff";
const MOTION_EASE = [0.215, 0.61, 0.355, 1] as const;

type NamePairIndex = 0 | 1;
type LoopPhase = "rest" | "wipe" | "reveal";

type CharacterMetric = {
  left: number;
  right: number;
};

type MeasuredName = {
  characters: CharacterMetric[];
  homeX: number;
  leftX: number;
  nodes: HTMLSpanElement[];
};

type StoppableAnimation = {
  stop: () => void;
};

export interface BilingualBlobNameLoopProps {
  className?: string;
}

/**
 * A fixed, paired Idirak/UyghurAI identity loop for the ecosystem Core card.
 * The Latin label receives the blob wipe while its Uyghur translation changes
 * as one indivisible, synchronized phrase.
 */
export default function BilingualBlobNameLoop({
  className = "",
}: BilingualBlobNameLoopProps) {
  const shouldReduceMotion = useReducedMotion();
  const [pairIndex, setPairIndex] = React.useState<NamePairIndex>(0);
  const [blobVisible, setBlobVisible] = React.useState(false);

  const pairIndexRef = React.useRef<NamePairIndex>(0);
  const phaseRef = React.useRef<LoopPhase>("rest");
  const wrapperRef = React.useRef<HTMLSpanElement>(null);
  const characterRefs = React.useRef<(HTMLSpanElement | null)[]>([]);

  const blobLeft = useMotionValue(0);
  const blobWidth = useMotionValue(BLOB_SIZE);
  const blobColor = useMotionValue(REVEAL_COLOR);
  const blobMarginLeft = useTransform(blobWidth, (width) => -width / 2);

  const currentPair = NAME_PAIRS[pairIndex];
  const latinCharacters = React.useMemo(
    () => Array.from(currentPair.latin),
    [currentPair.latin],
  );

  React.useLayoutEffect(() => {
    characterRefs.current.length = latinCharacters.length;
  }, [latinCharacters.length]);

  const getCharacterNodes = React.useCallback(
    () =>
      characterRefs.current.filter(
        (node): node is HTMLSpanElement => node !== null,
      ),
    [],
  );

  const measureName = React.useCallback((): MeasuredName | null => {
    const wrapper = wrapperRef.current;
    const nodes = getCharacterNodes();

    if (!wrapper || nodes.length === 0 || wrapper.offsetWidth < 1) return null;

    const wrapperRect = wrapper.getBoundingClientRect();
    if (wrapperRect.width < 1) return null;

    const characters = nodes.map((node) => {
      const rect = node.getBoundingClientRect();
      return {
        left: rect.left - wrapperRect.left,
        right: rect.right - wrapperRect.left,
      };
    });

    if (
      characters.some(
        ({ left, right }) =>
          !Number.isFinite(left) || !Number.isFinite(right) || right <= left,
      )
    ) {
      return null;
    }

    const first = characters[0];
    const last = characters.at(-1);
    if (!first || !last) return null;

    const parkGap = Math.max(6, Math.round(BLOB_SIZE * 0.45));
    const parkInset = BLOB_SIZE / 2 + parkGap;

    return {
      characters,
      homeX: last.right + parkInset,
      leftX: Math.max(BLOB_SIZE / 2, first.left - parkInset),
      nodes,
    };
  }, [getCharacterNodes]);

  const setCharactersVisible = React.useCallback((nodes: HTMLSpanElement[]) => {
    nodes.forEach((node) => {
      node.style.opacity = "1";
      node.style.filter = "blur(0px)";
      node.style.transform = "translateY(0px)";
    });
  }, []);

  const setCharactersHidden = React.useCallback((nodes: HTMLSpanElement[]) => {
    nodes.forEach((node) => {
      node.style.opacity = "0";
      node.style.filter = `blur(${CHARACTER_BLUR}px)`;
      node.style.transform = `translateY(${CHARACTER_START_Y}px)`;
    });
  }, []);

  const parkBlob = React.useCallback(() => {
    if (phaseRef.current !== "rest") return;
    const measurement = measureName();
    if (!measurement) return;

    blobLeft.set(measurement.homeX);
    blobWidth.set(BLOB_SIZE);
    blobColor.set(REVEAL_COLOR);
    setCharactersVisible(measurement.nodes);
    setBlobVisible(!shouldReduceMotion);
  }, [
    blobColor,
    blobLeft,
    blobWidth,
    measureName,
    setCharactersVisible,
    shouldReduceMotion,
  ]);

  React.useLayoutEffect(() => {
    parkBlob();
  }, [currentPair.latin, parkBlob]);

  React.useEffect(() => {
    const wrapper = wrapperRef.current;
    if (!wrapper || typeof ResizeObserver === "undefined") return;

    const observer = new ResizeObserver(() => parkBlob());
    observer.observe(wrapper);
    return () => observer.disconnect();
  }, [parkBlob]);

  React.useEffect(() => {
    if (shouldReduceMotion) {
      pairIndexRef.current = 0;
      phaseRef.current = "rest";
      setPairIndex(0);
      setBlobVisible(false);

      const measurement = measureName();
      if (measurement) setCharactersVisible(measurement.nodes);
      return;
    }

    let cancelled = false;
    const timers = new Set<number>();
    const animations = new Set<StoppableAnimation>();

    const wait = (milliseconds: number) =>
      new Promise<void>((resolve) => {
        const timer = window.setTimeout(() => {
          timers.delete(timer);
          resolve();
        }, milliseconds);
        timers.add(timer);
      });

    const waitForLayout = async () => {
      for (let attempt = 0; attempt < 30 && !cancelled; attempt += 1) {
        await new Promise<void>((resolve) => {
          window.requestAnimationFrame(() => resolve());
        });
        const measurement = measureName();
        if (measurement) return measurement;
      }
      return null;
    };

    const track = <T extends StoppableAnimation>(animation: T) => {
      animations.add(animation);
      void Promise.resolve(animation).then(
        () => animations.delete(animation),
        () => animations.delete(animation),
      );
      return animation;
    };

    const animateBlob = (
      destination: number,
      duration: number,
      onUpdate?: (position: number) => void,
    ) =>
      new Promise<void>((resolve) => {
        track(
          animate(blobLeft, destination, {
            duration,
            ease: "linear",
            onUpdate,
            onComplete: () => {
              resolve();
            },
          }),
        );
      });

    const animateBlobWidth = (width: number) => {
      track(
        animate(blobWidth, width, {
          duration: 0.15,
          ease: MOTION_EASE,
        }),
      );
    };

    const animateBlobColor = (color: string) => {
      track(
        animate(blobColor, color, {
          duration: 0.28,
          ease: MOTION_EASE,
        }),
      );
    };

    const revealCharacter = (node: HTMLSpanElement) => {
      track(
        animate(
          node,
          {
            opacity: 1,
            filter: "blur(0px)",
            transform: "translateY(0px)",
          },
          {
            duration: 0.42,
            ease: MOTION_EASE,
          },
        ),
      );
    };

    const runLoop = async () => {
      let measurement = await waitForLayout();
      if (!measurement || cancelled) return;

      phaseRef.current = "rest";
      blobLeft.set(measurement.homeX);
      blobWidth.set(BLOB_SIZE);
      blobColor.set(REVEAL_COLOR);
      setCharactersVisible(measurement.nodes);
      setBlobVisible(true);

      while (!cancelled) {
        await wait(HOLD_MS);
        if (cancelled) return;

        measurement = await waitForLayout();
        if (!measurement || cancelled) return;

        phaseRef.current = "wipe";
        animateBlobColor(WIPE_COLOR);
        animateBlobWidth(BLOB_SIZE * BLOB_STRETCH);

        const hidden = new Set<number>();
        await animateBlob(measurement.leftX, 0.48, (position) => {
          const leadingEdge = position - blobWidth.get() / 2;
          measurement?.nodes.forEach((node, characterIndex) => {
            const metric = measurement?.characters[characterIndex];
            if (!metric || hidden.has(characterIndex)) return;
            if (leadingEdge <= metric.right) {
              hidden.add(characterIndex);
              node.style.opacity = "0";
              node.style.filter = `blur(${CHARACTER_BLUR}px)`;
              node.style.transform = `translateY(${CHARACTER_START_Y}px)`;
            }
          });
        });
        if (cancelled) return;

        const nextIndex: NamePairIndex = pairIndexRef.current === 0 ? 1 : 0;
        pairIndexRef.current = nextIndex;
        setPairIndex(nextIndex);

        measurement = await waitForLayout();
        if (!measurement || cancelled) return;

        phaseRef.current = "reveal";
        setCharactersHidden(measurement.nodes);
        blobLeft.set(measurement.leftX);
        blobWidth.set(BLOB_SIZE);
        animateBlobColor(REVEAL_COLOR);

        const revealed = new Set<number>();
        await animateBlob(measurement.homeX, 0.58, (position) => {
          const leadingEdge = position + blobWidth.get() / 2;
          measurement?.nodes.forEach((node, characterIndex) => {
            const metric = measurement?.characters[characterIndex];
            if (!metric || revealed.has(characterIndex)) return;
            if (leadingEdge >= metric.left) {
              revealed.add(characterIndex);
              revealCharacter(node);
            }
          });
        });
        if (cancelled) return;

        setCharactersVisible(measurement.nodes);
        phaseRef.current = "rest";
      }
    };

    void runLoop();

    return () => {
      cancelled = true;
      timers.forEach((timer) => window.clearTimeout(timer));
      animations.forEach((animation) => animation.stop());
      timers.clear();
      animations.clear();
    };
  }, [
    blobColor,
    blobLeft,
    blobWidth,
    setCharactersHidden,
    setCharactersVisible,
    measureName,
    shouldReduceMotion,
  ]);

  return (
    <div
      className={`mx-auto flex w-full min-w-0 max-w-full flex-col items-center text-center ${className}`}
      role="group"
      aria-live="polite"
      aria-atomic="true"
    >
      <h3
        className="mt-4 w-full min-w-0 max-w-full text-3xl font-semibold tracking-tight text-n-1"
        dir="ltr"
      >
        <span className="sr-only">{currentPair.latin}</span>
        <span
          ref={wrapperRef}
          aria-hidden="true"
          className="relative inline-grid max-w-full place-items-center align-baseline"
          style={{ paddingInlineEnd: BLOB_SIZE + 8 }}
        >
          <span
            aria-hidden="true"
            className="invisible col-start-1 row-start-1 whitespace-nowrap"
          >
            {LONGEST_LATIN_NAME}
          </span>
          <span className="col-start-1 row-start-1 whitespace-nowrap">
            {latinCharacters.map((character, characterIndex) => (
              <span
                key={`${currentPair.latin}-${characterIndex}`}
                ref={(node) => {
                  characterRefs.current[characterIndex] = node;
                }}
                className="inline-block will-change-[transform,opacity,filter]"
              >
                {character}
              </span>
            ))}
          </span>
          <motion.span
            aria-hidden="true"
            className="pointer-events-none absolute bottom-[0.08em] left-0 block rounded-full"
            style={{
              x: blobLeft,
              width: blobWidth,
              height: BLOB_SIZE,
              marginLeft: blobMarginLeft,
              backgroundColor: blobColor,
              opacity: blobVisible ? 1 : 0,
              willChange: "transform, width, background-color",
            }}
          />
        </span>
      </h3>

      <p
        className="relative mt-1 grid min-h-7 w-full min-w-0 max-w-full place-items-center overflow-visible font-uyghur text-lg text-color-1"
        dir="rtl"
      >
        <span className="sr-only">{currentPair.uyghur}</span>
        <span
          aria-hidden="true"
          className="invisible col-start-1 row-start-1 whitespace-nowrap"
        >
          {LONGEST_UYGHUR_NAME}
        </span>
        <AnimatePresence initial={false} mode="sync">
          <motion.span
            key={currentPair.uyghur}
            aria-hidden="true"
            className="col-start-1 row-start-1 whitespace-nowrap"
            initial={shouldReduceMotion ? false : { opacity: 0, filter: "blur(8px)", y: 4 }}
            animate={{ opacity: 1, filter: "blur(0px)", y: 0 }}
            exit={
              shouldReduceMotion
                ? { opacity: 1 }
                : { opacity: 0, filter: "blur(8px)", y: -4 }
            }
            transition={
              shouldReduceMotion
                ? { duration: 0 }
                : { duration: 0.42, ease: MOTION_EASE }
            }
          >
            {currentPair.uyghur}
          </motion.span>
        </AnimatePresence>
      </p>
    </div>
  );
}
