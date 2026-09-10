/**
 * Keyboard containment for the site's two overlays: the global search dialog
 * and the full-screen mobile menu.
 *
 * Both cover the page, so Tab must not walk into the content behind them and
 * Escape must dismiss them. The DOM is read on every key press rather than
 * captured once, because an overlay's contents change while it is open — search
 * results appear and disappear as the visitor types.
 */

const FOCUSABLE_SELECTOR = [
  "a[href]",
  "button:not([disabled])",
  "input:not([disabled])",
  "select:not([disabled])",
  "textarea:not([disabled])",
  '[tabindex]:not([tabindex="-1"])',
].join(",");

type Focusable = HTMLElement | null | undefined;

export interface FocusTrapOptions {
  /**
   * Elements holding the trapped controls. A container that is itself focusable
   * — the menu button that doubles as the close button — joins the cycle.
   */
  containers: Focusable[];
  /** Focused when the trap binds; defaults to the first control in the cycle. */
  initialFocus?: Focusable;
  /** Focused when the trap is released; defaults to whatever had focus before. */
  returnFocus?: Focusable;
  onEscape?: () => void;
}

function isTabbable(element: HTMLElement) {
  // `a[href]` matches regardless of tabindex, so opt-outs are filtered here to
  // match what the browser's own Tab order would do.
  if (element.getAttribute?.("tabindex") === "-1") return false;
  if (typeof element.getClientRects !== "function") return true;
  return element.getClientRects().length > 0;
}

function inDocumentOrder(a: HTMLElement, b: HTMLElement) {
  if (typeof a.compareDocumentPosition !== "function") return 0;
  const relation = a.compareDocumentPosition(b);
  if (relation & Node.DOCUMENT_POSITION_FOLLOWING) return -1;
  if (relation & Node.DOCUMENT_POSITION_PRECEDING) return 1;
  return 0;
}

export function collectFocusable(containers: Focusable[]): HTMLElement[] {
  const found: HTMLElement[] = [];

  for (const container of containers) {
    if (!container) continue;
    if (container.matches?.(FOCUSABLE_SELECTOR) && isTabbable(container)) {
      found.push(container);
    }
    const descendants =
      container.querySelectorAll?.<HTMLElement>(FOCUSABLE_SELECTOR) ?? [];
    for (const element of Array.from(descendants)) {
      if (isTabbable(element)) found.push(element);
    }
  }

  return [...new Set(found)].sort(inDocumentOrder);
}

/** Binds the trap and returns the release function. */
export function bindFocusTrap(options: FocusTrapOptions): () => void {
  const previouslyFocused =
    options.returnFocus ?? (document.activeElement as HTMLElement | null);

  const handleKeyDown = (event: KeyboardEvent) => {
    if (event.key === "Escape") {
      event.preventDefault();
      options.onEscape?.();
      return;
    }
    if (event.key !== "Tab") return;

    const focusable = collectFocusable(options.containers);
    if (focusable.length === 0) {
      event.preventDefault();
      return;
    }

    const current = document.activeElement as HTMLElement | null;
    const index = current ? focusable.indexOf(current) : -1;
    const last = focusable.length - 1;
    const next = event.shiftKey
      ? focusable[index <= 0 ? last : index - 1]
      : focusable[index === -1 || index === last ? 0 : index + 1];

    event.preventDefault();
    next?.focus();
  };

  // Capture phase, so the trap runs before anything inside the overlay.
  document.addEventListener("keydown", handleKeyDown, true);

  const target = options.initialFocus ?? collectFocusable(options.containers)[0];
  target?.focus();

  return () => {
    document.removeEventListener("keydown", handleKeyDown, true);
    if (previouslyFocused?.isConnected) previouslyFocused.focus();
  };
}
