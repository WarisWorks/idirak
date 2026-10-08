"use client";

import { useSyncExternalStore } from "react";
import { ArrowUpRight, Sparkles } from "@/components/ui/SpriteIcon";
import { useLanguage } from "@/lib/i18n/context";
import { projectRegistry } from "@/lib/project-registry";
import { activeAnnouncement } from "@/lib/announcements";

// The server renders no announcement; the visitor's own clock decides after
// hydration, so a build made before or after the window never shows a stale one.
const subscribeNever = () => () => {};
const readToday = () => new Date().toISOString().slice(0, 10);
const readNoDay = () => null;

export default function AnnouncementBar() {
  const { language } = useLanguage();
  const today = useSyncExternalStore(subscribeNever, readToday, readNoDay);
  const announcement = activeAnnouncement(today);
  const project = announcement
    ? projectRegistry.find((entry) => entry.id === announcement.toolId)
    : undefined;

  if (!announcement || !project) return null;

  return (
    <a
      href={project.canonicalUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="v2-announcement group"
    >
      <Sparkles aria-hidden="true" className="h-4 w-4 shrink-0" />
      <span className="font-semibold text-n-1">{announcement.title[language]}</span>
      <span className="hidden text-n-3 sm:inline">{announcement.text[language]}</span>
      <span className="ms-auto inline-flex shrink-0 items-center gap-1 font-semibold">
        {announcement.cta[language]}
        <ArrowUpRight aria-hidden="true" className="h-4 w-4 rtl:-scale-x-100" />
      </span>
    </a>
  );
}
