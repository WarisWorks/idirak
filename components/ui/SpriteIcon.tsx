import type { SVGProps } from "react";
import {
  ArrowUpRight as ArrowUpRightIcon,
  Chromium as ChromiumIcon,
  Gamepad2 as Gamepad2Icon,
  Play as PlayIcon,
  Sparkles as SparklesIcon,
  Star as StarIcon,
  Zap as ZapIcon,
  type LucideIcon,
} from "lucide-react";

/**
 * Lucide icons inline their full path data at every use. A few of them repeat
 * dozens of times on the homepage (five stars per testimonial, an arrow on
 * every directory card), and together they made up almost half of its HTML.
 * These are drawn once, as symbols in <SpriteDefs /> in the root layout, and
 * each use is a short <use> reference instead.
 *
 * The components below take the same props as the lucide icons they replace
 * and render the same outer <svg> with the same defaults. Fill, stroke and
 * stroke width are inherited into the symbol, so sizing and colour classes on
 * the icon — and CSS rules aimed at its <svg> — work as before.
 */
const SPRITES = {
  "arrow-up-right": ArrowUpRightIcon,
  chromium: ChromiumIcon,
  "gamepad-2": Gamepad2Icon,
  play: PlayIcon,
  sparkles: SparklesIcon,
  star: StarIcon,
  zap: ZapIcon,
} satisfies Record<string, LucideIcon>;

type SpriteName = keyof typeof SPRITES;

const symbolId = (name: SpriteName) => `icon-${name}`;

export function SpriteDefs() {
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      width="0"
      height="0"
      style={{ position: "absolute", overflow: "hidden" }}
    >
      {(Object.keys(SPRITES) as SpriteName[]).map((name) => {
        const Icon = SPRITES[name];
        return (
          <symbol key={name} id={symbolId(name)} viewBox="0 0 24 24">
            <Icon fill="inherit" stroke="inherit" strokeWidth="inherit" />
          </symbol>
        );
      })}
    </svg>
  );
}

type SpriteIconProps = Omit<SVGProps<SVGSVGElement>, "ref" | "children">;

/** Lucide's rule: an icon is decorative unless it is given a label or role. */
function isLabelled(props: SpriteIconProps) {
  return Object.keys(props).some(
    (prop) => prop.startsWith("aria-") || prop === "role" || prop === "title",
  );
}

function sprite(name: SpriteName, displayName: string) {
  function Icon(props: SpriteIconProps) {
    return (
      <svg
        width={24}
        height={24}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden={isLabelled(props) ? undefined : "true"}
        {...props}
      >
        <use href={`#${symbolId(name)}`} />
      </svg>
    );
  }
  Icon.displayName = displayName;
  return Icon;
}

export const ArrowUpRight = sprite("arrow-up-right", "ArrowUpRight");
export const Chromium = sprite("chromium", "Chromium");
export const Gamepad2 = sprite("gamepad-2", "Gamepad2");
export const Play = sprite("play", "Play");
export const Sparkles = sprite("sparkles", "Sparkles");
export const Star = sprite("star", "Star");
export const Zap = sprite("zap", "Zap");
