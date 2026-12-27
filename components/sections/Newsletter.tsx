"use client";

import { useMemo, useState } from "react";
import { useLanguage } from "@/lib/i18n/context";
import { CalendarDays, CheckCircle, Send } from "lucide-react";

const newsletterCopy = {
  uy: {
    title: "يېڭىلىقلاردىن خەۋەردار بولۇڭ",
    description: (projectCount: number) =>
      `ھەر دۈشەنبە كۈنى ئىدراكتىكى ${projectCount} تۈرنىڭ بىرى بىلەن تونۇشۇڭ.`,
    placeholder: "ئېلېكترونلۇق خەت ئادرېسىڭىز",
    button: "مۇشتەرى بولۇش",
    loading: "قوشۇلۇۋاتىدۇ",
    success: "خەت ساندۇقىڭىزنى تەكشۈرۈپ، مۇشتەرىلىكنى جەزملەڭ.",
    error: "ھازىر مۇشتەرى قىلغىلى بولمىدى. سەل تۇرۇپ قايتا سىناڭ.",
    limited: "بەك كۆپ سىنىدىڭىز. ئون مىنۇتتىن كېيىن قايتا سىناڭ.",
    invalid: "توغرا ئېلېكترونلۇق خەت ئادرېسى كىرگۈزۈڭ.",
    cadence: "ھەر دۈشەنبە كۈنى بىر ئىدراك تۈرى",
    privacy: "خالىغان ۋاقىتتا مۇشتەرىلىكتىن چىقالايسىز.",
  },
  en: {
    title: "Stay Updated",
    description: (projectCount: number) =>
      `Discover one of Idirak's ${projectCount} projects every Monday. No spam.`,
    placeholder: "Your email address",
    button: "Subscribe",
    loading: "Subscribing",
    success: "Check your inbox and confirm your subscription.",
    error: "We couldn't subscribe you right now. Please try again shortly.",
    limited: "Too many attempts. Please try again in ten minutes.",
    invalid: "Enter a valid email address.",
    cadence: "One Idirak project every Monday",
    privacy: "Unsubscribe anytime.",
  },
};

export default function Newsletter({ projectCount }: { projectCount: number }) {
  const { language, dir } = useLanguage();
  const copy = useMemo(
    () => newsletterCopy[language] || newsletterCopy.uy,
    [language]
  );
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<
    "idle" | "success" | "error" | "invalid" | "limited"
  >("idle");
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const company = String(formData.get("company") || "");

    if (!email) {
      setStatus("invalid");
      return;
    }

    setIsLoading(true);
    setStatus("idle");

    try {
      const response = await fetch("/api/newsletter/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, company }),
      });
      const result = (await response.json().catch(() => null)) as {
        code?: string;
      } | null;

      if (response.ok) {
        setStatus("success");
        setEmail("");
      } else if (result?.code === "invalid_email") {
        setStatus("invalid");
      } else if (result?.code === "rate_limited") {
        setStatus("limited");
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    } finally {
      setIsLoading(false);
    }
  };

  const errorMessage =
    status === "error" || status === "invalid" || status === "limited"
      ? copy[status]
      : null;

  return (
    <section
      className="py-16 lg:py-24 bg-gradient-to-b from-n-8 to-n-8/50"
      dir={dir}
    >
      <div className="container max-w-2xl text-center">
        <h2 className="h3 mb-4 text-white">{copy.title}</h2>
        <p className="text-n-3 mb-8">{copy.description(projectCount)}</p>

        {status === "success" ? (
          <div
            aria-live="polite"
            className="flex items-center justify-center gap-2 rounded-lg border border-green-400/20 bg-green-400/10 px-6 py-4 text-green-300"
          >
            <CheckCircle className="h-5 w-5 shrink-0" aria-hidden="true" />
            <span>{copy.success}</span>
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            className="relative mx-auto flex max-w-md flex-col gap-3 sm:flex-row"
          >
            <input
              type="text"
              name="company"
              tabIndex={-1}
              autoComplete="off"
              aria-hidden="true"
              inert
              className="pointer-events-none absolute -left-[10000px] top-auto h-px w-px overflow-hidden"
            />

            <label htmlFor="newsletter-email" className="sr-only">
              {copy.placeholder}
            </label>
            <input
              id="newsletter-email"
              type="email"
              name="email"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                if (status !== "idle") setStatus("idle");
              }}
              placeholder={copy.placeholder}
              autoComplete="email"
              inputMode="email"
              aria-invalid={status === "invalid"}
              aria-describedby={
                errorMessage
                  ? "newsletter-details newsletter-error"
                  : "newsletter-details"
              }
              disabled={isLoading}
              className="min-w-0 flex-1 rounded-lg border border-n-6 bg-n-7 px-4 py-3 text-n-1 placeholder:text-n-4 transition-colors focus:border-color-1 focus:outline-none disabled:opacity-60"
              required
              dir="ltr"
            />
            <button
              type="submit"
              disabled={isLoading}
              className="flex min-h-12 shrink-0 items-center justify-center gap-2 rounded-lg bg-color-1 px-6 py-3 font-medium text-white transition-colors hover:bg-color-1/80 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {isLoading ? (
                <>
                  <span
                    className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white"
                    aria-hidden="true"
                  />
                  <span>{copy.loading}</span>
                </>
              ) : (
                <>
                  <Send className="h-4 w-4" aria-hidden="true" />
                  <span>{copy.button}</span>
                </>
              )}
            </button>
          </form>
        )}

        {errorMessage && (
          <p
            id="newsletter-error"
            aria-live="polite"
            className="mt-4 text-sm text-red-400"
          >
            {errorMessage}
          </p>
        )}

        <div
          id="newsletter-details"
          className="mt-5 flex flex-wrap items-center justify-center gap-x-2 gap-y-1 text-sm text-n-4"
        >
          <CalendarDays className="h-4 w-4" aria-hidden="true" />
          <span>{copy.cadence}</span>
          <span aria-hidden="true">·</span>
          <span>{copy.privacy}</span>
        </div>
      </div>
    </section>
  );
}
