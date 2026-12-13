"use client";

import {
  Bell,
  Clock3,
  Database,
  MapPin,
  RefreshCw,
  ShieldCheck,
  UserRound,
  Wifi,
  type LucideIcon,
} from "lucide-react";
import { useLanguage } from "@/lib/i18n/context";

type Section = {
  title: string;
  icon: LucideIcon;
  paragraphs?: string[];
  items?: string[];
  important?: string;
};

const content: Record<"en" | "uy", { title: string; subtitle: string; updated: string; sections: Section[] }> = {
  en: {
    title: "Privacy Policy",
    subtitle: "Uyghur Prayer Times",
    updated: "Last updated: April 2026",
    sections: [
      {
        title: "About this extension",
        icon: Clock3,
        paragraphs: [
          "Uyghur Prayer Times is a Chrome browser extension that displays daily Islamic prayer times with a Uyghur-language interface.",
          "We are committed to protecting your privacy. This policy explains what data we collect and how we use it.",
        ],
      },
      {
        title: "Data we collect",
        icon: MapPin,
        paragraphs: ["We collect only one type of data:"],
        items: [
          "Location data: your geographic coordinates (latitude and longitude) to calculate accurate prayer times for your location.",
        ],
        important:
          "We do not collect your name, email, browsing history, or any other personal information.",
      },
      {
        title: "How we use your data",
        icon: ShieldCheck,
        paragraphs: [
          "Your location is used exclusively to calculate prayer times and display your city name.",
        ],
        items: [
          "Stored locally on your device only",
          "Never uploaded to our servers",
          "Never sold or shared with third parties",
        ],
      },
      {
        title: "Third-party services",
        icon: Wifi,
        paragraphs: [
          "These services receive only coordinates—not personal information—to provide their functionality.",
        ],
        items: [
          "Aladhan API (api.aladhan.com): prayer-time calculations based on coordinates",
          "ipwho.is: IP-based location detection when GPS is unavailable",
          "OpenStreetMap Nominatim: converting coordinates to city names",
        ],
      },
      {
        title: "Data storage",
        icon: Database,
        paragraphs: [
          "All data is stored locally on your device using Chrome's storage API. You can clear it at any time from the extension settings.",
        ],
        items: [
          "User preferences, including theme, time format, and notification settings",
          "Cached prayer times for offline access",
          "Last known location for faster loading",
        ],
      },
      {
        title: "Notifications",
        icon: Bell,
        paragraphs: ["If you enable prayer notifications:"],
        items: [
          "Notifications are generated and displayed locally",
          "No notification data is sent to an external server",
          "Notifications can be enabled or disabled separately for every prayer",
        ],
      },
      {
        title: "Your rights",
        icon: UserRound,
        items: [
          "Deny location access; the extension can use IP-based location as a fallback",
          "Clear stored data with the Clear Cache control in Settings",
          "Uninstall the extension to remove all associated local data",
        ],
      },
      {
        title: "Policy updates",
        icon: RefreshCw,
        paragraphs: [
          "We may update this privacy policy from time to time. Changes will appear on this page with a revised date.",
        ],
      },
    ],
  },
  uy: {
    title: "مەخپىيەتلىك سىياسىتى",
    subtitle: "ئۇيغۇر ناماز ۋاقتى",
    updated: "يېڭىلانغان: 2026-يىل 4-ئاي",
    sections: [
      {
        title: "بۇ كېڭەيتىش ھەققىدە",
        icon: Clock3,
        paragraphs: [
          "ئۇيغۇر ناماز ۋاقتى كۈندىلىك ئىسلام ناماز ۋاقىتلىرىنى ئۇيغۇرچە كۆرۈنمە بىلەن كۆرسىتىدىغان Chrome توركۆرگۈ كېڭەيتىلمىسى.",
          "بىز سىزنىڭ مەخپىيەتلىكىڭىزنى قوغداشقا ۋەدە بېرىمىز. بۇ سىياسەت قانداق سانلىق مەلۇمات توپلايدىغانلىقىمىزنى ۋە قانداق ئىشلىتىدىغانلىقىمىزنى چۈشەندۈرىدۇ.",
        ],
      },
      {
        title: "توپلايدىغان سانلىق مەلۇماتلار",
        icon: MapPin,
        paragraphs: ["بىز پەقەت بىرلا خىل سانلىق مەلۇمات توپلايمىز:"],
        items: [
          "ئورۇن سانلىق مەلۇماتى: ناماز ۋاقىتلىرىنى توغرا ھېسابلاش ئۈچۈن جۇغراپىيەلىك ئورنىڭىز، يەنى كەڭلىك ۋە ئۇزۇنلۇق.",
        ],
        important:
          "بىز ئىسمىڭىز، ئېلخەت ئادرېسىڭىز، توركۆرگۈ تارىخىڭىز ياكى باشقا شەخسىي ئۇچۇرلىرىڭىزنى توپلىمايمىز.",
      },
      {
        title: "سانلىق مەلۇماتلىرىڭىزنى قانداق ئىشلىتىمىز",
        icon: ShieldCheck,
        paragraphs: [
          "ئورۇن ئۇچۇرى پەقەت توغرا ناماز ۋاقىتلىرىنى ھېسابلاش ۋە شەھەر نامىڭىزنى كۆرسىتىش ئۈچۈن ئىشلىتىلىدۇ.",
        ],
        items: [
          "پەقەت ئۈسكۈنىڭىزدە يەرلىك ساقلىنىدۇ",
          "مۇلازىمېتىرلىرىمىزغا ھەرگىز يۈكلەنمەيدۇ",
          "سېتىلمايدۇ ياكى ئۈچىنچى تەرەپكە ھەمبەھىرلەنمەيدۇ",
        ],
      },
      {
        title: "ئۈچىنچى تەرەپ مۇلازىمەتلىرى",
        icon: Wifi,
        paragraphs: [
          "بۇ مۇلازىمەتلەر پەقەت كوئوردىناتلىرىڭىزنى قوبۇل قىلىدۇ؛ شەخسىي ئۇچۇرلىرىڭىزنى ئەمەس.",
        ],
        items: [
          "Aladhan API: كوئوردىنات ئاساسىدا ناماز ۋاقتى ھېسابلاش",
          "ipwho.is: GPS ئىشلىمىگەندە IP ئاساسىدا ئورۇن تونۇش",
          "OpenStreetMap Nominatim: كوئوردىناتنى شەھەر نامىغا ئايلاندۇرۇش",
        ],
      },
      {
        title: "سانلىق مەلۇمات ساقلاش",
        icon: Database,
        paragraphs: [
          "بارلىق سانلىق مەلۇمات Chrome نىڭ ساقلاش API سى ئارقىلىق ئۈسكۈنىڭىزدە يەرلىك ساقلىنىدۇ. تەڭشەك بېتىدىن خالىغان ۋاقىتتا تازىلىيالايسىز.",
        ],
        items: [
          "تېما، ۋاقىت فورماتى ۋە ئۇقتۇرۇش تەڭشەكلىرى",
          "توردىن ئۈزۈلگەندە ئىشلىتىلىدىغان ناماز ۋاقىتلىرى",
          "تېز يۈكلەش ئۈچۈن ئاخىرقى مەلۇم ئورۇن",
        ],
      },
      {
        title: "ئۇقتۇرۇشلار",
        icon: Bell,
        paragraphs: ["ناماز ئۇقتۇرۇشلىرىنى قوزغاتسىڭىز:"],
        items: [
          "ئۇقتۇرۇشلار ئۈسكۈنىڭىزدە يەرلىك ھاسىل قىلىنىدۇ",
          "ئۇقتۇرۇش سانلىق مەلۇماتى سىرتقى مۇلازىمېتىرغا ئەۋەتىلمەيدۇ",
          "ھەر بىر نامازنىڭ ئۇقتۇرۇشىنى ئايرىم باشقۇرالايسىز",
        ],
      },
      {
        title: "ھوقۇقلىرىڭىز",
        icon: UserRound,
        items: [
          "ئورۇن زىيارىتىنى رەت قىلسىڭىز، IP ئاساسىدىكى ئورۇن زاپاس ئۇسۇل سۈپىتىدە ئىشلىتىلىدۇ",
          "تەڭشەكتىكى ساقلانمىلارنى تازىلاش كۇنۇپكىسى بىلەن سانلىق مەلۇماتنى ئۆچۈرەلەيسىز",
          "كېڭەيتىشنى ئۆچۈرگەندە بارلىق مۇناسىۋەتلىك يەرلىك سانلىق مەلۇمات ئۆچۈرۈلىدۇ",
        ],
      },
      {
        title: "سىياسەت يېڭىلانمىلىرى",
        icon: RefreshCw,
        paragraphs: [
          "بۇ مەخپىيەتلىك سىياسىتىنى ۋاقتى-ۋاقتى بىلەن يېڭىلىشىمىز مۇمكىن. ئۆزگىرىشلەر يېڭىلانغان چېسلا بىلەن بۇ بەتتە كۆرسىتىلىدۇ.",
        ],
      },
    ],
  },
};

export default function NamazPrivacy() {
  const { language, dir } = useLanguage();
  const copy = content[language];

  return (
    <div dir={dir} className="relative min-h-screen">
      <section className="relative overflow-hidden border-b border-n-1/10 py-16 sm:py-24">
        <div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(16,185,129,.16),transparent_36%),radial-gradient(circle_at_80%_30%,rgba(34,211,238,.12),transparent_34%)]" />
        <div className="container relative text-center">
          <span className="inline-flex rounded-full border border-emerald-400/20 bg-emerald-400/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.16em] text-emerald-500">
            {copy.subtitle}
          </span>
          <h1 className="mx-auto mt-6 max-w-3xl text-4xl font-semibold tracking-tight text-n-1 sm:text-6xl">{copy.title}</h1>
          <p className="mt-5 text-sm text-n-3">{copy.updated}</p>
        </div>
      </section>

      <section className="container py-12 sm:py-16">
        <div className="mx-auto grid max-w-5xl gap-5 md:grid-cols-2">
          {copy.sections.map(({ title, icon: Icon, paragraphs, items, important }) => (
            <article key={title} className="rounded-3xl border border-n-1/10 bg-n-7/70 p-6 shadow-[0_20px_60px_rgba(2,6,23,.08)] backdrop-blur sm:p-7">
              <div className="flex items-center gap-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-emerald-400/10 text-emerald-500"><Icon className="h-5 w-5" /></span>
                <h2 className="text-lg font-semibold text-n-1">{title}</h2>
              </div>
              <div className="mt-5 space-y-3 text-sm leading-7 text-n-3">
                {paragraphs?.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
                {items ? <ul className="space-y-2">{items.map((item) => <li key={item} className="flex gap-3"><span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-500" /><span>{item}</span></li>)}</ul> : null}
                {important ? <p className="rounded-2xl border border-emerald-400/20 bg-emerald-400/[0.08] p-4 font-medium text-n-2">{important}</p> : null}
              </div>
            </article>
          ))}
        </div>

        <div className="mx-auto mt-10 max-w-2xl rounded-3xl border border-n-1/10 bg-n-1/[0.035] p-7 text-center">
          <h2 className="font-semibold text-n-1">{language === "uy" ? "بىز بىلەن ئالاقىلىشىڭ" : "Contact us"}</h2>
          <p className="mt-3 text-sm text-n-3">{language === "uy" ? "بۇ سىياسەت ھەققىدە سوئالىڭىز بولسا:" : "Questions about this privacy policy:"}</p>
          <a href="mailto:support@idirak.com" className="mt-4 inline-flex font-semibold text-color-1 hover:underline">support@idirak.com</a>
        </div>
      </section>
    </div>
  );
}
