"use client";

import { useEffect, useRef, useState } from "react";
import { Check, Link2, Share2 } from "lucide-react";

interface Props {
  url: string;
  title: string;
  summary?: string;
  /** Language of the labels; news is Uyghur-only, articles and tools follow the reader. */
  language?: "uy" | "en";
}

const COPY = {
  uy: {
    share: "ھەمبەھىرلەش",
    shareOn: (name: string) => `${name} دا ھەمبەھىرلەش`,
    copy: "ئۇلانمىنى كۆچۈرۈش",
    copied: "ئۇلانما كۆچۈرۈلدى",
  },
  en: {
    share: "Share",
    shareOn: (name: string) => `Share on ${name}`,
    copy: "Copy link",
    copied: "Link copied",
  },
} as const;

function XIcon() {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden>
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}
function TelegramIcon() {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden>
      <path d="M21.94 4.3 18.9 19.04c-.23 1.02-.83 1.27-1.69.79l-4.66-3.43-2.25 2.16c-.25.25-.46.46-.94.46l.34-4.74 8.63-7.8c.38-.33-.08-.52-.58-.19L7.08 13.01 2.5 11.58c-1-.31-1.01-1 .21-1.48L20.6 3.2c.83-.31 1.56.19 1.34 1.1z" />
    </svg>
  );
}
function WhatsAppIcon() {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden>
      <path d="M17.47 14.38c-.3-.15-1.75-.86-2.02-.96-.27-.1-.47-.15-.67.15-.2.3-.77.96-.94 1.16-.17.2-.35.22-.64.07-.3-.15-1.25-.46-2.38-1.47-.88-.78-1.47-1.75-1.64-2.05-.17-.3-.02-.46.13-.6.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.03-.52-.07-.15-.67-1.6-.92-2.2-.24-.58-.49-.5-.67-.5h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.21 3.08c.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.7.63.71.22 1.36.19 1.87.12.57-.09 1.75-.72 2-1.41.25-.69.25-1.29.17-1.41-.07-.12-.27-.2-.57-.35zM12.04 21.5h-.01a9.45 9.45 0 0 1-4.82-1.32l-.35-.21-3.58.94.96-3.49-.23-.36a9.43 9.43 0 0 1-1.45-5.03c0-5.22 4.25-9.47 9.48-9.47a9.4 9.4 0 0 1 6.7 2.78 9.4 9.4 0 0 1 2.77 6.7c0 5.22-4.25 9.46-9.47 9.46zm8.06-17.53A11.33 11.33 0 0 0 12.04.63C5.76.63.65 5.74.65 12.02c0 2 .52 3.96 1.52 5.69L.55 23.6l6.02-1.58a11.36 11.36 0 0 0 5.46 1.39h.01c6.28 0 11.39-5.11 11.39-11.39 0-3.04-1.18-5.9-3.33-8.05z" />
    </svg>
  );
}
function FacebookIcon() {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden>
      <path d="M24 12.07C24 5.41 18.63 0 12 0S0 5.4 0 12.07C0 18.1 4.39 23.1 10.13 24v-8.44H7.08v-3.49h3.04V9.41c0-3.02 1.8-4.7 4.54-4.7 1.31 0 2.68.24 2.68.24v2.97h-1.5c-1.5 0-1.96.93-1.96 1.89v2.26h3.32l-.53 3.5h-2.8V24C19.62 23.1 24 18.1 24 12.07" />
    </svg>
  );
}

export default function ShareButton({ url, title, summary, language = "uy" }: Props) {
  const text = COPY[language];
  const uyghurFont = language === "uy" ? "font-uyghur" : "";
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onPointer = (event: PointerEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false);
    };
    const onKey = (event: KeyboardEvent) => event.key === "Escape" && setOpen(false);
    document.addEventListener("pointerdown", onPointer);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onPointer);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  useEffect(() => {
    if (!copied) return;
    const timer = window.setTimeout(() => setCopied(false), 2200);
    return () => window.clearTimeout(timer);
  }, [copied]);

  const encodedUrl = encodeURIComponent(url);
  const encodedText = encodeURIComponent(title);
  const targets = [
    { name: "X", icon: <XIcon />, href: `https://x.com/intent/post?text=${encodedText}&url=${encodedUrl}` },
    { name: "Telegram", icon: <TelegramIcon />, href: `https://t.me/share/url?url=${encodedUrl}&text=${encodedText}` },
    { name: "WhatsApp", icon: <WhatsAppIcon />, href: `https://wa.me/?text=${encodeURIComponent(`${title}\n${url}`)}` },
    { name: "Facebook", icon: <FacebookIcon />, href: `https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}` },
  ];

  async function copyLink() {
    try {
      await navigator.clipboard.writeText(url);
    } catch {
      const input = document.createElement("textarea");
      input.value = url;
      document.body.appendChild(input);
      input.select();
      document.execCommand("copy");
      input.remove();
    }
    setCopied(true);
    setOpen(false);
  }

  async function onShare() {
    // Phones get the system share sheet; desktops get the menu below.
    const coarse = window.matchMedia("(pointer: coarse)").matches;
    if (coarse && typeof navigator.share === "function") {
      try {
        await navigator.share({ title, text: summary ?? title, url });
        return;
      } catch (error) {
        if ((error as DOMException)?.name === "AbortError") return;
      }
    }
    setOpen((value) => !value);
  }

  return (
    <div ref={rootRef} className="relative inline-flex">
      <button
        type="button"
        onClick={onShare}
        aria-haspopup="menu"
        aria-expanded={open}
        className={`inline-flex min-h-11 items-center gap-2 rounded-full border border-n-1/10 bg-n-7/50 px-4 py-2 ${uyghurFont} text-sm text-n-1 transition-colors hover:border-color-1/50 hover:bg-color-1/10`}
      >
        <Share2 size={16} aria-hidden />
        {text.share}
      </button>

      {open ? (
        <div
          role="menu"
          className="absolute end-0 top-full z-30 mt-2 w-60 overflow-hidden rounded-2xl border border-n-1/10 bg-n-8/95 p-1.5 shadow-2xl backdrop-blur-xl"
        >
          {targets.map((target) => (
            <a
              key={target.name}
              role="menuitem"
              href={target.href}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setOpen(false)}
              className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm text-n-2 transition-colors hover:bg-n-1/5 hover:text-n-1"
            >
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-n-1/5 text-n-1">
                {target.icon}
              </span>
              <span className={uyghurFont}>{text.shareOn(target.name)}</span>
            </a>
          ))}
          <button
            type="button"
            role="menuitem"
            onClick={copyLink}
            className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm text-n-2 transition-colors hover:bg-n-1/5 hover:text-n-1"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-n-1/5 text-n-1">
              <Link2 size={18} aria-hidden />
            </span>
            <span className={uyghurFont}>{text.copy}</span>
          </button>
        </div>
      ) : null}

      <div
        role="status"
        aria-live="polite"
        className={`pointer-events-none fixed inset-x-0 bottom-6 z-50 flex justify-center px-4 transition-all duration-300 ${
          copied ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
        }`}
      >
        {copied ? (
          <span className={`inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-n-8/95 px-5 py-3 ${uyghurFont} text-sm text-n-1 shadow-2xl backdrop-blur-xl`}>
            <Check size={16} className="text-emerald-400" aria-hidden />
            {text.copied}
          </span>
        ) : null}
      </div>
    </div>
  );
}
