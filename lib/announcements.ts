/**
 * Dated announcements. Each one switches itself on and off by date, so a
 * launch can be prepared ahead of time and needs no deploy on the day.
 *
 * Free of imports so the tests can load it directly.
 */

export type AnnouncementLanguage = "uy" | "en";

export interface Announcement {
  id: string;
  /** Catalogue id of the tool being announced. */
  toolId: number;
  /** First and last day shown, inclusive, as YYYY-MM-DD (UTC). */
  start: string;
  end: string;
  /** ISO week (YYYY-Www) whose Monday newsletter carries the announcement. */
  newsletterWeek: string;
  title: Record<AnnouncementLanguage, string>;
  text: Record<AnnouncementLanguage, string>;
  cta: Record<AnnouncementLanguage, string>;
}

export const CHAT_LAUNCH: Announcement = Object.freeze({
  id: "chat-launch-2026",
  toolId: 28,
  start: "2026-12-01",
  end: "2026-12-31",
  newsletterWeek: "2026-W50",
  title: {
    uy: "AI پاراڭ ئېچىلدى",
    en: "AI Chat is now open",
  },
  text: {
    uy: "ئۇيغۇرچە سۆزلىشەلەيدىغان AI بىلەن ھەر كۈنى مەشىق قىلىڭ — ئائىلە ئۆگىنىش يولىنىڭ تۆتىنچى باسقۇچى.",
    en: "Practise every day with an AI that speaks Uyghur — the fourth step of the family learning path.",
  },
  cta: {
    uy: "سىناپ بېقىڭ",
    en: "Try it",
  },
});

export const ANNOUNCEMENTS: readonly Announcement[] = Object.freeze([CHAT_LAUNCH]);

/** Whether an announcement shows on `today`; an unknown day shows nothing. */
export function isAnnouncementActive(
  announcement: Pick<Announcement, "start" | "end">,
  today: string | null,
): boolean {
  return Boolean(today && today >= announcement.start && today <= announcement.end);
}

export function activeAnnouncement(today: string | null): Announcement | undefined {
  return ANNOUNCEMENTS.find((announcement) => isAnnouncementActive(announcement, today));
}

export function newsletterAnnouncement(weekKey: string): Announcement | undefined {
  return ANNOUNCEMENTS.find((announcement) => announcement.newsletterWeek === weekKey);
}
