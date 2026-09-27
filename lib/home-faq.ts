/** Shared by the visible homepage questions and their structured data. */
export function getHomeFaq(language: "uy" | "en", projectCount: number) {
  return language === "uy"
    ? [
        {
          question: "ئىدراك دېگەن نېمە؟",
          answer: `ئىدراك — ئۇيغۇر تىلى جەمئىيىتى ئۈچۈن ياسالغان قورال ۋە مەنبەلەر سۇپىسى. مۇندەرىجىدە AI، تىل، مائارىپ، لايىھە، مەدەنىيەت ۋە ئويۇن قاتارلىق ساھەلەرگە ئائىت ${projectCount} تۈر بار.`,
        },
        {
          question: "ئۆزۈمگە كېرەكلىك قورالنى قانداق تاپىمەن؟",
          answer: "قوراللار مۇندەرىجىسىدە نامى ياكى ئىقتىدارى بويىچە ئىزدەڭ، تۈر بويىچە سۈزۈڭ ياكى بارلىق قوراللار بېتىنى ئېچىڭ. ھەر بىر قورالنىڭ تەپسىلات بېتىدىن تونۇشتۇرۇشى ۋە تور ئادرېسىنى تاپالايسىز.",
        },
        {
          question: "ئىدراكتا ئۇيغۇرچە ئويۇنلار بارمۇ؟",
          answer: "بار. ئويۇنلار تۈرىدە سۆز ئويۇنلىرى، مۇسابىقە، سىياھ جېڭى ۋە ئۈچ ئۆلچەملىك سەيلە ئويۇنلىرى بار. ئويۇننىڭ ئېچىش ئۇلانمىسى ئارقىلىق ئۇنىڭ تور بېتىگە كىرىڭ.",
        },
        {
          question: "ئىدراك تور بېتىنى قايسى تىلدا ئىشلىتەلەيمەن؟",
          answer: "ئىدراك مۇندەرىجىسى ئۇيغۇرچە ۋە ئىنگلىزچە كۆرۈنىدۇ. تور بەتنىڭ ئۈستىدىكى تىل كۇنۇپكىسى بىلەن تىلنى ئالماشتۇرالايسىز. ئۇلانغان ھەر بىر قورالنىڭ قوللايدىغان تىلى پەرقلىق بولۇشى مۇمكىن.",
        },
      ]
    : [
        {
          question: "What is Idirak?",
          answer: `Idirak is a collection of tools and resources for the Uyghur language community. Its directory includes ${projectCount} projects spanning AI, language, education, design, culture, and games.`,
        },
        {
          question: "How do I find the right tool?",
          answer: "Search the directory by name or capability, filter by category, or browse the All Tools page. Each tool has a details page with its description and a link to its website.",
        },
        {
          question: "Can I find Uyghur games on Idirak?",
          answer: "Yes. The Games category includes word games, racing, ink battles, and 3D exploration. Use a game's Open link to visit its website.",
        },
        {
          question: "Which languages can I use on the Idirak website?",
          answer: "The Idirak directory is available in Uyghur and English. Use the language button at the top of the page to switch. Language support within each linked tool may differ.",
        },
      ];
}
