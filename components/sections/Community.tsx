"use client";

import { useState } from "react";
import PublicFormTurnstile from "@/components/ui/PublicFormTurnstile";
import { usePathname } from "next/navigation";
import {
  CheckCircle,
  Instagram,
  Send,
  Twitter,
  Youtube,
  type LucideIcon,
} from "lucide-react";
import { Sparkles } from "@/components/ui/SpriteIcon";
import { useLanguage } from "@/lib/i18n/context";
import { SOCIAL_PROFILES } from "@/lib/seo";
import {
  FEEDBACK_CONTACT_MAX,
  FEEDBACK_KINDS,
  FEEDBACK_KIND_LABELS,
  FEEDBACK_MESSAGE_MAX,
  type FeedbackKind,
} from "@/lib/feedback";

const copy = {
  uy: {
    tag: "جەمئىيەت",
    title: "ئىدراكنى بىرلىكتە ياخشىلايلى.",
    text: "يېڭى قورال تەكلىپ قىلىڭ، تەرجىمە ياكى ئىملا خاتالىقىنى مەلۇم قىلىڭ، ياكى پىكرىڭىزنى يوللاڭ. ھەر بىر ئۇچۇرنى ئوقۇيمىز.",
    follow: "بىزگە ئەگىشىڭ",
    kind: "ئۇچۇر تۈرى",
    message: "ئۇچۇرىڭىز",
    messagePlaceholder: "نېمىنى ياخشىلىساق بولىدۇ؟",
    contact: "ئېلېكترونلۇق خەت ئادرېسىڭىز (ئىختىيارىي)",
    contactHint: "پەقەت سىزگە جاۋاب قايتۇرۇش ئۈچۈنلا ئىشلىتىلىدۇ.",
    send: "يوللاش",
    sending: "يوللىنىۋاتىدۇ",
    success: "رەھمەت! ئۇچۇرىڭىزنى تاپشۇرۇۋالدۇق.",
    again: "يەنە بىر ئۇچۇر يوللاش",
    error: "ھازىر يوللىغىلى بولمىدى. سەل تۇرۇپ قايتا سىناڭ.",
    invalidMessage: "ئۇچۇرىڭىزنى يېزىڭ.",
    invalidEmail: "توغرا ئېلېكترونلۇق خەت ئادرېسى كىرگۈزۈڭ.",
  },
  en: {
    tag: "Community",
    title: "Help make Idirak better.",
    text: "Suggest a new tool, report a translation or spelling mistake, or tell us what you think. Every message is read.",
    follow: "Follow us",
    kind: "Type of message",
    message: "Your message",
    messagePlaceholder: "What should we improve?",
    contact: "Your email address (optional)",
    contactHint: "Used only to reply to you.",
    send: "Send",
    sending: "Sending",
    success: "Thank you! We received your message.",
    again: "Send another message",
    error: "We couldn't send that right now. Please try again shortly.",
    invalidMessage: "Please write your message.",
    invalidEmail: "Enter a valid email address.",
  },
} as const;

const channels: { label: string; href: string; icon: LucideIcon }[] = [
  { label: "Instagram", href: SOCIAL_PROFILES.instagram, icon: Instagram },
  { label: "X", href: SOCIAL_PROFILES.x, icon: Twitter },
  { label: "YouTube", href: SOCIAL_PROFILES.youtube, icon: Youtube },
];

type Status = "idle" | "success" | "error" | "invalidMessage" | "invalidEmail";

const fieldClass =
  "w-full min-w-0 rounded-lg border border-n-6 bg-n-7 px-4 py-3 text-n-1 placeholder:text-n-4 transition-colors focus:border-color-1 focus:outline-none disabled:opacity-60";

/**
 * Where visitors talk back: the official channels to follow and a short form
 * for tool suggestions and mistake reports (app/api/feedback).
 */
export default function Community() {
  const { language, dir } = useLanguage();
  const pathname = usePathname();
  const text = copy[language];
  const [kind, setKind] = useState<FeedbackKind>("tool");
  const [message, setMessage] = useState("");
  const [contact, setContact] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const [isSending, setIsSending] = useState(false);
  const [turnstileToken, setTurnstileToken] = useState("");
  const [verificationReset, setVerificationReset] = useState(0);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!turnstileToken || isSending) return;
    const company = String(new FormData(event.currentTarget).get("company") || "");

    if (message.trim().length < 3) {
      setStatus("invalidMessage");
      return;
    }

    setIsSending(true);
    setStatus("idle");

    try {
      const response = await fetch("/api/feedback", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          kind,
          message,
          contact: contact.trim(),
          company,
          turnstileToken,
          language,
          page: pathname,
        }),
      });
      const result = (await response.json().catch(() => null)) as {
        code?: string;
      } | null;

      if (response.ok) {
        setStatus("success");
        setMessage("");
      } else if (result?.code === "invalid_email") {
        setStatus("invalidEmail");
      } else if (result?.code === "invalid_message") {
        setStatus("invalidMessage");
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    } finally {
      setIsSending(false);
      setTurnstileToken("");
      setVerificationReset(n => n + 1);
    }
  };

  const problem =
    status === "error" || status === "invalidMessage" || status === "invalidEmail"
      ? text[status]
      : null;

  return (
    <section
      id="community"
      className="relative border-t border-n-1/10 py-16 lg:py-24"
      dir={dir}
      aria-labelledby="community-title"
    >
      <div className="container grid gap-10 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
        <div>
          <span className="v2-eyebrow">
            <Sparkles aria-hidden="true" className="h-4 w-4" />
            {text.tag}
          </span>
          <h2 id="community-title" className="v2-section-title mt-5">
            {text.title}
          </h2>
          <p className="v2-section-copy mt-4">{text.text}</p>

          <p className="mt-8 text-sm font-semibold text-n-2">{text.follow}</p>
          <ul className="mt-3 flex flex-wrap gap-2">
            {channels.map(({ label, href, icon: Icon }) => (
              <li key={href}>
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="v2-secondary-button px-4 py-3"
                >
                  <Icon aria-hidden="true" className="h-4 w-4" strokeWidth={1.8} />
                  <span dir="ltr">{label}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-2xl border border-n-1/10 bg-n-7/40 p-6 sm:p-8">
          {status === "success" ? (
            <div aria-live="polite" className="flex flex-col items-start gap-4">
              <p className="flex items-center gap-2 rounded-lg border border-green-400/20 bg-green-400/10 px-5 py-4 text-green-300">
                <CheckCircle className="h-5 w-5 shrink-0" aria-hidden="true" />
                <span>{text.success}</span>
              </p>
              <button
                type="button"
                onClick={() => setStatus("idle")}
                className="v2-secondary-button px-4 py-3"
              >
                {text.again}
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="relative grid gap-5" noValidate>
              <input
                type="text"
                name="company"
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
                inert
                className="pointer-events-none absolute -left-[10000px] top-auto h-px w-px overflow-hidden"
              />

              <fieldset>
                <legend className="text-sm font-semibold text-n-2">{text.kind}</legend>
                <div className="mt-3 flex flex-wrap gap-2">
                  {FEEDBACK_KINDS.map((option) => (
                    <label
                      key={option}
                      className={`v2-filter-chip cursor-pointer has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-color-1 ${kind === option ? "v2-filter-chip-active" : ""}`}
                    >
                      <input
                        type="radio"
                        name="kind"
                        value={option}
                        checked={kind === option}
                        onChange={() => setKind(option)}
                        className="sr-only"
                      />
                      {FEEDBACK_KIND_LABELS[option][language]}
                    </label>
                  ))}
                </div>
              </fieldset>

              <div>
                <label htmlFor="feedback-message" className="text-sm font-semibold text-n-2">
                  {text.message}
                </label>
                <textarea
                  id="feedback-message"
                  name="message"
                  rows={5}
                  value={message}
                  maxLength={FEEDBACK_MESSAGE_MAX}
                  onChange={(event) => {
                    setMessage(event.target.value);
                    if (status !== "idle") setStatus("idle");
                  }}
                  placeholder={text.messagePlaceholder}
                  aria-invalid={status === "invalidMessage"}
                  aria-describedby={problem ? "feedback-problem" : undefined}
                  disabled={isSending}
                  required
                  dir="auto"
                  className={`${fieldClass} mt-2 resize-y leading-7`}
                />
              </div>

              <div>
                <label htmlFor="feedback-contact" className="text-sm font-semibold text-n-2">
                  {text.contact}
                </label>
                <input
                  id="feedback-contact"
                  type="email"
                  name="contact"
                  value={contact}
                  maxLength={FEEDBACK_CONTACT_MAX}
                  onChange={(event) => {
                    setContact(event.target.value);
                    if (status !== "idle") setStatus("idle");
                  }}
                  autoComplete="email"
                  inputMode="email"
                  aria-invalid={status === "invalidEmail"}
                  aria-describedby="feedback-contact-hint"
                  disabled={isSending}
                  dir="ltr"
                  className={`${fieldClass} mt-2`}
                />
                <p id="feedback-contact-hint" className="mt-2 text-xs text-n-4">
                  {text.contactHint}
                </p>
              </div>

              {problem && (
                <p id="feedback-problem" aria-live="polite" className="text-sm text-red-400">
                  {problem}
                </p>
              )}

              <PublicFormTurnstile action="feedback" onToken={setTurnstileToken} resetKey={verificationReset} language={language} />
              <button
                type="submit"
                disabled={isSending || !turnstileToken}
                className="flex min-h-12 items-center justify-center gap-2 rounded-lg bg-color-1 px-6 py-3 font-medium text-white transition-colors hover:bg-color-1/80 disabled:cursor-not-allowed disabled:opacity-60 sm:justify-self-start"
              >
                {isSending ? (
                  <>
                    <span
                      className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white"
                      aria-hidden="true"
                    />
                    <span>{text.sending}</span>
                  </>
                ) : (
                  <>
                    <Send className="h-4 w-4 rtl:-scale-x-100" aria-hidden="true" />
                    <span>{text.send}</span>
                  </>
                )}
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
