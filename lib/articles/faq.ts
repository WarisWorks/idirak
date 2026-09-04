/**
 * Uyghur FAQ entries rendered at the bottom of an article and emitted as
 * FAQPage structured data from the same source.
 *
 * The questions are written the way a Uyghur reader actually types them into a
 * search box ("GPT-6 Astra نېمە؟", "باھاسى قانچە؟"), because that phrasing is
 * what search engines and AI answer engines match against. Answers stay short
 * and factual so they can be quoted whole.
 *
 * Keys must match an article id in public/articles/index.json — enforced by
 * scripts/validate-seo.mjs.
 */
export interface ArticleFaqEntry {
  question: string;
  answer: string;
}

export const articleFaq: Record<string, ArticleFaqEntry[]> = {
  "openai-gpt-6-astra": [
    {
      question: "GPT-6 Astra نېمە؟",
      answer:
        "GPT-6 Astra — OpenAI نىڭ 2026-يىلى 9-ئاينىڭ 3-كۈنى ئېلان قىلغان ئەڭ كۈچلۈك مودېلى. ئۇنىڭ ئەڭ چوڭ ئالاھىدىلىكى — كومپيۇتېر ئىشلىتىش (computer use): ئالاھىدە API باغلىنىشى بولمىسىمۇ، يۇمشاق دېتاللارنىڭ كۆرۈنمە يۈزىنى ئۆزى باشقۇرۇپ فورما تولدۇرۇش، ھۆججەت تەھلىل قىلىش ۋە پروگرامما ئىشلىتىش قاتارلىق ۋەزىپىلەرنى ئادا قىلالايدۇ.",
    },
    {
      question: "GPT-6 Astra قاچان چىقتى؟",
      answer:
        "2026-يىلى 9-ئاينىڭ 3-كۈنى ئېلان قىلىندى. تارقىتىش ئالدى بىلەن Daybreak دېگەن كارخانا پروگراممىسى ئارقىلىق چەكلىك دائىرىدە باشلىنىپ، ئاندىن ChatGPT نىڭ Plus، Pro، Business ۋە Enterprise دەرىجىلىرىگە، شۇنداقلا API، AWS ۋە Microsoft Foundry گە كېڭەيتىلدى.",
    },
    {
      question: "GPT-6 Astra نىڭ باھاسى قانچە؟",
      answer:
        "ئۆلچەملىك دەرىجىدە ھەر 1 مىليون كىرگۈزۈش token ى 10 دوللار، ھەر 1 مىليون چىقىرىش token ى 50 دوللار، cache ئوقۇش 1 دوللار. 272K token دىن ئېشىپ كەتكەن ئىلتىماسنىڭ كىرگۈزۈش باھاسى 2 ھەسسە، چىقىرىش باھاسى 1.5 ھەسسە ھېسابلىنىدۇ؛ Fast tier ئۆلچەملىك باھانىڭ 2 ھەسسىسى.",
    },
    {
      question: "GPT-6 Astra بىلەن GPT-5.6 Sol نىڭ پەرقى نېمە؟",
      answer:
        "Astra ھەر ئۆلچەمدە Sol دىن ئالدىدا: Terminal-Bench 4.0 دا %57.9 (Sol %37.3)، OSWorld V2-Offline دا %72.6 (Sol %65.7)، ExploitBench تە %100 (Sol %78.5). يەنە ئوخشاش بىر ۋەزىپىنى Sol 75 مىنۇتتا تاماملىسا، Astra 40 مىنۇتتا تاماملايدۇ. ئەمما Astra نىڭ كىرگۈزۈش باھاسى Sol نىڭ ئىككى ھەسسىسى.",
    },
    {
      question: "GPT-5.6 Sol، Terra ۋە Luna نىڭ پەرقى نېمە؟",
      answer:
        "بۇلار بىر ئائىلىنىڭ ئۈچ دەرىجىسى. Sol — ئەڭ قىيىن مەسىلىلەرگە (1M token گە 5 دوللار كىرگۈزۈش، 30 دوللار چىقىرىش). Terra — كۆپ ھەجىملىك سودا خىزمىتىگە (2 ۋە 12 دوللار). Luna — تېز، ئەرزان كۈندىلىك خىزمەتكە (0.20 ۋە 1.20 دوللار).",
    },
    {
      question: "GPT-6 Astra نىڭ context كۆزنىكى قانچە؟",
      answer:
        "1,000,000 token (ئەڭ يۇقىرىسى 1,050,000)، ئەڭ كۆپ چىقىرىشى 128,000 token. ئەمما كۆزنەكنى تولۇق تولدۇرۇپ بىر قېتىم چاقىرىش تەخمىنەن 10 دوللار تۇرىدۇ، شۇڭا ئۇزۇن context نى prompt caching بىلەن بىللە ئىشلىتىش تەۋسىيە قىلىنىدۇ.",
    },
  ],
  "claude-fable-mythos-5-1": [
    {
      question: "Claude Fable 5.1 نېمە؟",
      answer:
        "Claude Fable 5.1 — Anthropic نىڭ 2026-يىلى 9-ئاينىڭ 1-كۈنى ئېلان قىلغان مودېلى. ئۇ كودلاش، بىلىم خىزمىتى ۋە ئۇزۇن مۇددەتلىك، قورال ئىشلىتىدىغان agent ۋەزىپىلىرىگە قارىتىلغان بولۇپ، Fable 5 گە سېلىشتۇرغاندا ھەم كۈچلۈكرەك ھەم ئەرزانرەق.",
    },
    {
      question: "Claude Fable 5.1 قاچان چىقتى؟",
      answer:
        "2026-يىلى 9-ئاينىڭ 1-كۈنى Claude Mythos 5.1 بىلەن بىللە ئېلان قىلىندى. ئۇنىڭدىن بۇرۇنقى Fable 5 ۋە Mythos 5 بولسا 2026-يىلى 6-ئاينىڭ 9-كۈنى چىققانىدى.",
    },
    {
      question: "Claude Fable بىلەن Mythos نىڭ پەرقى نېمە؟",
      answer:
        "ئىككىسى ئەسلىدە ئوخشاش بىر مودېل؛ پەرقى پەقەت مۇداپىئە قاتلىمىدا. Fable 5.1 ھەممىگە ئوچۇق. Mythos 5.1 پەقەت Anthropic نىڭ ئىشەنچلىك زىيارەت پروگراممىسى (Project Glasswing) ئارقىلىق تەستىقلانغان خېرىدارلارغا بېرىلىدۇ ۋە ئۇنىڭ مۇداپىئە قاتلىمى تور بىخەتەرلىكى ھەم ھاياتلىق پېنى تەتقىقاتىنى قوللاشقا ماسلاشتۇرۇلغان.",
    },
    {
      question: "Claude Fable 5.1 نىڭ باھاسى قانچە؟",
      answer:
        "ھەر 1 مىليون كىرگۈزۈش token ى 10 دوللار، ھەر 1 مىليون چىقىرىش token ى 50 دوللار، cache ئوقۇش بولسا 0.25 دوللار. Cache ئوقۇش باھاسى Fable 5 دىكى 1.00 دوللاردىن %75 كېمەيتىلدى.",
    },
    {
      question: "Claude Fable 5.1 Fable 5 دىن ئەرزانمۇ؟",
      answer:
        "ھەئە. ئاساسىي كىرگۈزۈش ۋە چىقىرىش باھاسى ئوخشاش بولسىمۇ، cache ئوقۇش باھاسىنىڭ چۈشۈشى سەۋەبىدىن ئادەتتىكى خىزمەتتە تەخمىنەن %25، قاتتىق agentic خىزمەتتە %45 كە قەدەر ئەرزانغا چۈشىدۇ.",
    },
    {
      question: "Claude Fable 5.1 دىكى effort دەرىجىسى نېمە؟",
      answer:
        "Effort — مودېلنىڭ قانچىلىك چوڭقۇر ئويلىنىشىنى بەلگىلەيدىغان پارامېتىر. بەش دەرىجىسى بار: low، medium، high، xhigh ۋە max. سۈكۈتتىكى دەرىجە high. تەۋسىيە — high دىن باشلاپ، ئۆزىڭىزنىڭ eval توپلىمى بىلەن باشقا دەرىجىلەرنى سېلىشتۇرۇش.",
    },
    {
      question: "Claude نىڭ سۇ بەلگىسى (watermark) نېمە؟",
      answer:
        "Fable 5.1 ۋە Mythos 5.1 — تېكىست ۋە ھۆججەت چىقىرىشىغا كۆرۈنمەس سۇ بەلگىسى قويغان تۇنجى Claude مودېللىرى؛ بۇ ياۋروپا ئىتتىپاقىنىڭ AI Act قانۇنى تەلىپى. بەلگە metadata ياكى يوشۇرۇن ھەرپ ئارقىلىق ئەمەس، بەلكى token تاللاشتىكى تاسادىپىيلىقنى ئۆزگەرتىش ئارقىلىق قويۇلىدۇ، ھەمدە ئۇنى پەقەت Anthropic نىڭ detection API سى تونۇيالايدۇ.",
    },
  ],
  "ai-models-2026-comparison": [
    {
      question: "2026-يىلىدىكى ئەڭ كۈچلۈك AI مودېلى قايسى؟",
      answer:
        "بىرلا جاۋاب يوق — ۋەزىپىگە باغلىق. Agentic كودلاش ۋە كومپيۇتېر ئىشلىتىشتە GPT-6 Astra ئالدىدا (Terminal-Bench 4.0 دا %57.9). ئىلمىي تەتقىقات ۋە بىلىم خىزمىتىدە Claude Fable 5.1 ئالدىدا (Terminal-Bench-Science دا %52.6، GDPval-AA v2 دە 1853 Elo).",
    },
    {
      question: "GPT-6 Astra بىلەن Claude Fable 5.1 نىڭ قايسىسى ياخشى؟",
      answer:
        "Terminal-Bench 4.0 دا ئىككىسى بىر-بىرىگە يېقىن — Astra %57.9، Fable 5.1 %55.8. Astra كومپيۇتېر كۆرۈنمە يۈزىنى باشقۇرۇشتا كۈچلۈك؛ Fable 5.1 ئىلمىي تەتقىقات، بىلىم خىزمىتى ۋە cache نى كۆپ ئىشلىتىدىغان agent ئېقىمىدا ئەرزانغا چۈشىدۇ (cache ئوقۇش 0.25 دوللار، Astra دا 1.00 دوللار).",
    },
    {
      question: "كودلاش ئۈچۈن قايسى AI مودېلى ئەڭ ياخشى؟",
      answer:
        "ئۇزۇن، كۆپ باسقۇچلۇق terminal ۋەزىپىسىدە GPT-6 Astra (%57.9) ۋە Fable 5.1 (%55.8) ئالدىدا. ئەمما DeepSWE v1.1 دەك كلاسسىك patch يېزىش سىنىقىدا پەرق كىچىك — Astra %74.1، Gemini 3.8 Flash %73.8، Opus 5 %73.7. شۇڭا ئۆز كود ئامبىرىڭىزدا سىناپ كۆرۈش ئەڭ توغرا.",
    },
    {
      question: "ئەڭ ئەرزان AI مودېلى قايسى؟",
      answer:
        "بۇ سېلىشتۇرمىدىكى ئەڭ ئەرزىنى GPT-5.6 Luna — ھەر 1 مىليون كىرگۈزۈش token ى 0.20 دوللار، چىقىرىش 1.20 دوللار. ئۇ خۇلاسە، لايىھە يېزىش ۋە ئاددىي ئاپتوماتلاشتۇرۇشقا ماس كېلىدۇ.",
    },
    {
      question: "Benchmark نەتىجىسىگە ئىشەنگىلى بولامدۇ؟",
      answer:
        "ئېھتىياتچانلىق بىلەن. سانلارنىڭ كۆپىنچىسى ئىشلەپچىقارغۇچىنىڭ ئۆزى ئېلان قىلغان نەتىجە؛ ئوخشاش ئۆلچەمنىڭ ئوخشىمىغان نەشرى (OSWorld 2.0 بىلەن V2-Offline، partial بىلەن strict) بار؛ scaffold ۋە effort دەرىجىسى نەتىجىگە زور تەسىر كۆرسىتىدۇ. ئەڭ ئىشەنچلىك ئۇسۇل — ئۆز ۋەزىپىڭىزدىن 20-50 مىسال ئېلىپ ئۆزىڭىزنىڭ eval توپلىمىنى قۇرۇش.",
    },
  ],
};
