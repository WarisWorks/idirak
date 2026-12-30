/**
 * Search phrases for the tools that have no guide in lib/tools/content.ts yet.
 * A tool with a guide keeps its phrases in the guide's `keywords`; once one of
 * these tools gets a guide, move its phrases there and delete its entry here.
 *
 * Only phrases that describe what the tool really is (its catalogue entry in
 * lib/constants.ts): a phrase that promises something else would send people
 * to a page that disappoints them. scripts/glossary-tools.test.mjs checks that
 * every key is a tool without a guide.
 */
export const toolKeywords: Readonly<Record<number, readonly string[]>> = Object.freeze({
  17: ["رىۋايەت ئويۇنى", "ئۇيغۇرچە ئويۇن", "Riwayet game", "Uyghur game"],
  43: ["ئۇيغۇرچە خاتىرە", "پىلان يېزىش", "خاتىرە دەپتىرى", "Uyghur notes", "Uyghur planner"],
  44: ["تېپىڭ ئويۇنى", "ئائىلە ئويۇنى", "ئۇيغۇرچە سورۇن ئويۇنى", "Teping", "Uyghur party game", "Heads Up in Uyghur"],
  47: ["ئىسلام دىنى", "ئىسلامىي بىلىم", "ئۇيغۇرچە ئىسلامىي مەنبەلەر", "Islam in Uyghur", "Uyghur Islamic resources"],
  54: ["ئارزۇ-ئۈمىد", "ئارزۇ ئورتاقلىشىش", "Arzu", "Uyghur wishes"],
  55: ["ۋەتەن مەدەنىيىتى", "ئۇيغۇر مەدەنىيىتى", "Weten", "Uyghur homeland culture"],
  56: ["ئۇيغۇر قەھرىمانلىرى", "تارىخىي شەخسلەر", "Palwan", "Uyghur heroes", "Uyghur historical figures"],
  57: ["بالىلار تەربىيەسى", "بالىلار ئۈچۈن ئۇيغۇرچە", "Dunyarim", "دۇنيارىم", "Uyghur for children"],
  60: ["رەسىم ھاسىللاش", "مەزمۇن ياساش", "AI رەسىم", "Uyghur content generator"],
  67: ["ئەقلىي ئۆي", "ئەقلىي ئۆي باشقۇرۇش", "Makanim", "Uyghur smart home dashboard"],
  93: ["چۈشۈش ئويۇنى", "تەڭرى تاغ ئويۇنى", "مۇسابىقە ئويۇنى", "Descent game", "Tianshan game"],
  106: ["ئىدراك قويغۇچ", "ئۇيغۇرچە سىن", "ئۇيغۇرچە YouTube سىنلىرى", "Idirak Player", "Uyghur videos", "Uyghur YouTube Shorts"],
  105: ["ئۇيغۇرچە ئاستى يېزىق ئىشخانىسى", "ئۇيغۇرچە ئاستى يېزىق", "قوش تىللىق ئاستى يېزىق", "Uyghur subtitles", "bilingual captions", "SRT editor", "WebVTT editor", "Subtitle Studio"],
});
