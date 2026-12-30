"use client";

import { useEffect, useRef, useState } from "react";

type TurnstileApi = {
  render: (container: HTMLElement, options: {
    sitekey: string;
    action: string;
    appearance: "interaction-only";
    callback: (token: string) => void;
    "error-callback": () => void;
    "expired-callback": () => void;
    "timeout-callback": () => void;
  }) => string;
  reset: (widget: string) => void;
  remove: (widget: string) => void;
};

type TurnstileWindow = Window & { turnstile?: TurnstileApi };
const sitekey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;
let loader: Promise<TurnstileApi> | null = null;

function loadWidgetScript() {
  const current = (window as TurnstileWindow).turnstile;
  if (current) return Promise.resolve(current);
  if (!loader) {
    loader = new Promise<TurnstileApi>((resolve, reject) => {
      const script = document.createElement("script");
      script.src = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";
      script.async = true;
      script.defer = true;
      script.onload = () => {
        const api = (window as TurnstileWindow).turnstile;
        if (api) resolve(api);
        else { script.remove(); reject(new Error("Verification unavailable")); }
      };
      script.onerror = () => { script.remove(); reject(new Error("Verification unavailable")); };
      document.head.append(script);
    }).catch(error => { loader = null; throw error; });
  }
  return loader;
}

export default function PublicFormTurnstile({ action, onToken, resetKey, language }: {
  action: "feedback" | "newsletter";
  onToken: (token: string) => void;
  resetKey: number;
  language: string;
}) {
  const container = useRef<HTMLDivElement>(null);
  const instance = useRef<{ api: TurnstileApi; id: string } | null>(null);
  const [failed, setFailed] = useState(false);
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    let active = true;
    onToken("");
    if (!sitekey) return;
    loadWidgetScript().then(api => {
      if (!active || !container.current) return;
      const id = api.render(container.current, {
        sitekey,
        action,
        appearance: "interaction-only",
        callback: token => { if (active) { setFailed(false); onToken(token); } },
        "error-callback": () => { if (active) { onToken(""); setFailed(true); } },
        "expired-callback": () => { if (active) { onToken(""); instance.current?.api.reset(instance.current.id); } },
        "timeout-callback": () => { if (active) { onToken(""); setFailed(true); } },
      });
      instance.current = { api, id };
    }).catch(() => { if (active) setFailed(true); });
    return () => {
      active = false;
      if (instance.current) instance.current.api.remove(instance.current.id);
      instance.current = null;
    };
  }, [action, attempt, onToken]);

  useEffect(() => {
    onToken("");
    if (instance.current) instance.current.api.reset(instance.current.id);
  }, [resetKey, onToken]);

  const uy = language === "uy";
  return (
    <div className="min-w-0">
      <div ref={container} />
      {(failed || !sitekey) && (
        <p role="status" className="text-sm text-n-3">
          {uy ? "بىخەتەرلىك دەلىللەش مۇمكىن بولمىدى." : "Security verification is unavailable."}
          {sitekey && <button type="button" className="ml-2 underline" onClick={() => { setFailed(false); setAttempt(n => n + 1); }}>{uy ? "قايتا سىناڭ" : "Retry"}</button>}
        </p>
      )}
    </div>
  );
}
