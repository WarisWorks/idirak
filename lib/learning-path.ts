/**
 * The family learning path on the homepage: four Idirak tools that take a
 * child — or an adult learning the language abroad — from playing in Uyghur to
 * holding a conversation in it.
 *
 * Tool names, URLs and screenshots come from the catalogue by id, so only the
 * stage copy lives here. Free of imports so the tests can load it directly.
 */

export type PathLanguage = "uy" | "en";

export interface LearningStage {
  /** Catalogue id in `lib/constants.ts`. */
  toolId: number;
  /** Subdomain label the id is expected to resolve to, checked in tests. */
  slug: string;
  /** Youngest suggested age; the path suits adults at every stage. */
  minAge: number;
  stage: Record<PathLanguage, string>;
  text: Record<PathLanguage, string>;
  /** ISO date (YYYY-MM-DD) the tool opens to the public; omit when open. */
  opensOn?: string;
  /** Badge shown until `opensOn`. */
  opensLabel?: Record<PathLanguage, string>;
}

export const LEARNING_PATH_ANCHOR = "learn";

export const LEARNING_STAGES: readonly LearningStage[] = Object.freeze([
  {
    toolId: 63,
    slug: "oyun",
    minAge: 4,
    stage: { uy: "ئويناش", en: "Play" },
    text: {
      uy: "ئۇيغۇرچە ئويۇنلار ئارقىلىق بالا ئانا تىلنى خۇشاللىق بىلەن ئاڭلايدۇ ۋە ئىشلىتىدۇ.",
      en: "Uyghur games make the mother tongue something a child hears and uses for fun.",
    },
  },
  {
    toolId: 5,
    slug: "depter",
    minAge: 5,
    stage: { uy: "يېزىش", en: "Write" },
    text: {
      uy: "ئېلىپبە ھەرپلىرىنى ئىز بويىچە يېزىپ، قول ۋە كۆزنى بىرلىكتە مەشىق قىلدۇرىدۇ.",
      en: "Trace every letter of the Uyghur alphabet, training hand and eye together.",
    },
  },
  {
    toolId: 31,
    slug: "ogen",
    minAge: 7,
    stage: { uy: "ئۆگىنىش", en: "Learn" },
    text: {
      uy: "تۈركچە، ئىنگلىزچە، ياپونچە ۋە ئۇيغۇرچە ئارقىلىق سىستېمىلىق دەرسلەر — چەتئەلدىكى ئائىلىلەر ئۈچۈن.",
      en: "Structured lessons taught through Turkish, English, Japanese or Uyghur — built for families abroad.",
    },
  },
  {
    toolId: 28,
    slug: "chat",
    minAge: 12,
    stage: { uy: "سۆزلىشىش", en: "Talk" },
    text: {
      uy: "ئۇيغۇرچە سۆزلىشەلەيدىغان AI بىلەن ھەر كۈنى مەشىق قىلىپ، تىلنى تۇرمۇشتا ئىشلىتىڭ.",
      en: "Practise every day with an AI that speaks Uyghur, and use the language in real life.",
    },
    opensOn: "2026-12-01",
    opensLabel: { uy: "دېكابىردا ئېچىلىدۇ", en: "Opens in December" },
  },
]);

/** Tools that keep a learner reading once the path is done. */
export const KEEP_GOING_TOOL_IDS: readonly number[] = Object.freeze([
  72, // Elipbe — alphabet
  19, // Fairy Tale Treasury
  90, // Kidsbook — bedtime stories
  34, // Children's poems
  85, // Imla — spell checker
  98, // Iman Noor Quran
]);

/**
 * Whether a stage is still waiting to open on `today` (YYYY-MM-DD, UTC).
 * An unknown day — during server rendering — counts as open, so the badge
 * only ever appears once the visitor's own clock confirms it.
 */
export function isUpcoming(
  stage: Pick<LearningStage, "opensOn">,
  today: string | null,
): boolean {
  return Boolean(stage.opensOn && today && today < stage.opensOn);
}

/** Message sent when a visitor shares the path with another family. */
export function learningPathShareText(language: PathLanguage): string {
  return language === "uy"
    ? "بالىلار ۋە چوڭلار ئۈچۈن ھەقسىز ئۇيغۇرچە ئۆگىنىش يولى: ئويناش ← يېزىش ← ئۆگىنىش ← سۆزلىشىش"
    : "A free Uyghur learning path for children and adults: play → write → learn → talk";
}

export function learningPathShareUrl(language: PathLanguage, origin: string): string {
  const locale = language === "uy" ? "ug" : "en";
  return `${origin.replace(/\/+$/, "")}/${locale}#${LEARNING_PATH_ANCHOR}`;
}
