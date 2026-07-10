"use client";

import { useState, useMemo } from "react";
import { useLanguage } from "@/lib/i18n/context";
import { Send, CheckCircle } from "lucide-react";

const newsletterCopy = {
  uy: {
    title: "يېڭىلىقلاردىن خەۋەردار بولۇڭ",
    description:
      "يېڭى AI قوراللىرى ۋە يېڭىلىقلار ھەققىدە ئالدىن بىلىڭ. ھەپتىدە بىر قېتىم ئەۋەتىلىدۇ.",
    placeholder: "ئېلېكترونلۇق خەت ئادرېسىڭىز",
    button: "مۇشتەرى بولۇش",
    success: "رەھمەت! مۇۋەپپەقىيەتلىك قوشۇلدىڭىز.",
    error: "خاتالىق! قايتا سىناڭ.",
  },
  en: {
    title: "Stay Updated",
    description:
      "Be the first to know about new AI tools and updates. Weekly newsletter, no spam.",
    placeholder: "Your email address",
    button: "Subscribe",
    success: "Thanks! You've been subscribed.",
    error: "Error! Please try again.",
  },
};

export default function Newsletter() {
  const { language, dir } = useLanguage();
  const copy = useMemo(
    () => newsletterCopy[language] || newsletterCopy.uy,
    [language]
  );
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!email) return;

    setIsLoading(true);

    try {
      // Send to Netlify Forms
      const response = await fetch("/", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: new URLSearchParams({
          "form-name": "newsletter",
          email: email,
        }).toString(),
      });

      if (response.ok) {
        setStatus("success");
        setEmail("");
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }

    setIsLoading(false);
    setTimeout(() => setStatus("idle"), 3000);
  };

  return (
    <section
      className="py-16 lg:py-24 bg-gradient-to-b from-n-8 to-n-8/50"
      dir={dir}
    >
      <div className="container max-w-2xl text-center">
        <h2 className="h3 mb-4 text-white">{copy.title}</h2>
        <p className="text-n-3 mb-8">{copy.description}</p>

        {status === "success" ? (
          <div aria-live="polite" className="flex items-center justify-center gap-2 rounded-xl bg-green-400/10 px-6 py-4 text-green-400">
            <CheckCircle className="w-5 h-5" />
            <span>{copy.success}</span>
          </div>
        ) : (
          <form
            name="newsletter"
            method="POST"
            data-netlify="true"
            netlify-honeypot="bot-field"
            onSubmit={handleSubmit}
            className="mx-auto flex max-w-md flex-col gap-3 sm:flex-row"
          >
            {/* Hidden fields for Netlify */}
            <input type="hidden" name="form-name" value="newsletter" />
            <input type="hidden" name="bot-field" />

            <input
              type="email"
              name="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder={copy.placeholder}
              autoComplete="email"
              inputMode="email"
              className="min-w-0 flex-1 rounded-xl border border-n-6 bg-n-7 px-4 py-3 text-n-1 placeholder:text-n-4 transition-colors focus:border-color-1 focus:outline-none"
              required
              dir="ltr"
            />
            <button
              type="submit"
              disabled={isLoading}
              className="flex min-h-12 shrink-0 items-center justify-center gap-2 rounded-xl bg-color-1 px-6 py-3 font-medium text-white transition-colors hover:bg-color-1/80 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {isLoading ? (
                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              ) : (
                <>
                  <Send className="w-4 h-4" />
                  <span>{copy.button}</span>
                </>
              )}
            </button>
          </form>
        )}

        {status === "error" && (
          <p aria-live="polite" className="mt-4 text-sm text-red-400">{copy.error}</p>
        )}
      </div>
    </section>
  );
}
