/**
 * "Who are you?" shortcuts in the hero panel. Each persona swaps the quick
 * tiles for the handful of tools that person needs first, so a visitor does not
 * have to read 98 cards to find them.
 *
 * Tools are named by catalogue id; the hero resolves their URLs and icons from
 * the registry. Free of imports so the tests can load it directly.
 */

export type StartLanguage = "uy" | "en";

export interface PersonaTile {
  toolId: number;
  /** Short tile label; the full tool name is too long for a 3-column grid. */
  label: Record<StartLanguage, string>;
}

export interface Persona {
  id: string;
  label: Record<StartLanguage, string>;
  hint: Record<StartLanguage, string>;
  tiles: readonly PersonaTile[];
  /** Same-site page with the rest of what this persona needs. */
  more: { href: string; label: Record<StartLanguage, string> };
}

/** The default view keeps the hero's original task shortcuts. */
export const QUICK_PERSONA_ID = "quick";
export const PERSONA_STORAGE_KEY = "idirak-start-persona";

export const PERSONAS: readonly Persona[] = Object.freeze([
  {
    id: "parents",
    label: { uy: "ئاتا-ئانا", en: "Parents" },
    hint: {
      uy: "بالىلارغا ئۇيغۇرچىنى ئويۇن، يېزىق ۋە چۆچەك ئارقىلىق ئۆگىتىڭ.",
      en: "Teach children Uyghur through games, writing and stories.",
    },
    tiles: [
      { toolId: 63, label: { uy: "ئويۇنلار", en: "Games" } },
      { toolId: 5, label: { uy: "ھەرپ يېزىش", en: "Trace letters" } },
      { toolId: 31, label: { uy: "تىل ئۆگىنىش", en: "Learn Uyghur" } },
      { toolId: 72, label: { uy: "ئېلىپبە", en: "Alphabet" } },
      { toolId: 19, label: { uy: "چۆچەكلەر", en: "Fairy tales" } },
      { toolId: 90, label: { uy: "بالىلار كىتابى", en: "Kids' books" } },
    ],
    more: { href: "#learn", label: { uy: "ئائىلە ئۆگىنىش يولى", en: "Family learning path" } },
  },
  {
    id: "students",
    label: { uy: "ئوقۇغۇچى", en: "Students" },
    hint: {
      uy: "تاپشۇرۇق، ئىملا، لۇغەت ۋە تەرجىمە ئۈچۈن.",
      en: "For homework, spelling, dictionaries and translation.",
    },
    tiles: [
      { toolId: 85, label: { uy: "ئىملا", en: "Spell check" } },
      { toolId: 36, label: { uy: "سۆزلۈكلەر", en: "Dictionaries" } },
      { toolId: 27, label: { uy: "تەرجىمە", en: "Translate" } },
      { toolId: 68, label: { uy: "رەسىمدىن تېكىست", en: "Image to text" } },
      { toolId: 32, label: { uy: "ئىلىمپەن", en: "Science" } },
      { toolId: 7, label: { uy: "قول كۆندۈرۈش", en: "Typing" } },
    ],
    more: { href: "/tools/category/education", label: { uy: "بارلىق مائارىپ قوراللىرى", en: "All education tools" } },
  },
  {
    id: "writers",
    label: { uy: "يازغۇچى", en: "Writers" },
    hint: {
      uy: "توغرا، گۈزەل ئۇيغۇرچە يېزىش ۋە ئاۋازغا ئايلاندۇرۇش ئۈچۈن.",
      en: "Write clean Uyghur, then hear it or share it.",
    },
    tiles: [
      { toolId: 85, label: { uy: "ئىملا", en: "Spell check" } },
      { toolId: 50, label: { uy: "ئاۋازدىن تېكىست", en: "Dictate" } },
      { toolId: 52, label: { uy: "تېكىستتىن ئاۋاز", en: "Read aloud" } },
      { toolId: 27, label: { uy: "تەرجىمە", en: "Translate" } },
      { toolId: 87, label: { uy: "ئىسىملار", en: "Names" } },
      { toolId: 62, label: { uy: "يازغۇچىلار", en: "Writers archive" } },
    ],
    more: { href: "/tools/category/language", label: { uy: "بارلىق تىل قوراللىرى", en: "All language tools" } },
  },
  {
    id: "faith",
    label: { uy: "ئېتىقاد", en: "Faith" },
    hint: {
      uy: "قۇرئان ئوقۇش، دىنىي بىلىم ۋە رامىزان ئۈچۈن.",
      en: "For reading the Quran, Islamic learning and Ramadan.",
    },
    tiles: [
      { toolId: 98, label: { uy: "قۇرئان", en: "Quran" } },
      { toolId: 47, label: { uy: "ئىسلام", en: "Islam" } },
      { toolId: 38, label: { uy: "رامىزان", en: "Ramadan" } },
      { toolId: 69, label: { uy: "كالېندار", en: "Calendar" } },
      { toolId: 6, label: { uy: "ھېكمەتلەر", en: "Wisdom" } },
      { toolId: 87, label: { uy: "بالا ئىسمى", en: "Baby names" } },
    ],
    more: { href: "/tools/category/faith", label: { uy: "بارلىق ئېتىقاد قوراللىرى", en: "All faith tools" } },
  },
  {
    id: "learners",
    label: { uy: "تىل ئۆگەنگۈچى", en: "Learning Uyghur" },
    hint: {
      uy: "تۈركچە، ئىنگلىزچە ياكى ياپونچە ئارقىلىق ئۇيغۇرچىنى نۆلدىن ئۆگىنىڭ.",
      en: "Start Uyghur from zero, taught through Turkish, English or Japanese.",
    },
    tiles: [
      { toolId: 31, label: { uy: "دەرسلەر", en: "Lessons" } },
      { toolId: 72, label: { uy: "ئېلىپبە", en: "Alphabet" } },
      { toolId: 5, label: { uy: "ھەرپ يېزىش", en: "Trace letters" } },
      { toolId: 36, label: { uy: "سۆزلۈكلەر", en: "Dictionaries" } },
      { toolId: 19, label: { uy: "چۆچەكلەر", en: "Stories" } },
      { toolId: 52, label: { uy: "تەلەپپۇز", en: "Pronunciation" } },
    ],
    more: { href: "#learn", label: { uy: "ئۆگىنىش يولى", en: "Learning path" } },
  },
]);

export function findPersona(id: string | null | undefined): Persona | undefined {
  return PERSONAS.find((persona) => persona.id === id);
}
