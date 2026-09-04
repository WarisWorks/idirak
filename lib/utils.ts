/**
 * Class-name joiner used by the components in `components/ui`.
 *
 * This project does not ship `clsx` / `tailwind-merge`, so this is the
 * dependency-free equivalent: falsy values are dropped and the rest are
 * joined with a space. It does not de-duplicate conflicting Tailwind
 * utilities — put the conditional class last when two rules overlap.
 */
export type ClassValue = string | number | null | undefined | false;

export function cn(...classes: ClassValue[]): string {
  return classes.filter(Boolean).join(" ");
}
