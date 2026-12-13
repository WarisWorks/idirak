// Names, summaries, package licenses, and repositories from the UyghurCommunity catalog.
// https://github.com/UyghurCommunity/uyghurcommunity.github.io/blob/3a69b4893fc6ce9c9eb9289e3e6f5fdc85603e8d/packages.json
type OpenSourcePackage = {
  name: `@uyghurcommunity/${string}`;
  summary: { en: string; ug: string };
  license: string;
  source: string;
  installCommand?: string;
};

export const NPM_PACKAGES_ANCHOR = "npm-packages";

// npm Downloads API totals for these 13 packages from launch through this UTC day.
// https://github.com/npm/registry/blob/main/docs/download-counts.md
export const NPM_DOWNLOAD_SNAPSHOT = { downloads: 6746, through: "2026-12-12" } as const;

export const OPEN_SOURCE_PACKAGES: readonly OpenSourcePackage[] = [
  {
    name: "@uyghurcommunity/ai-eval",
    summary: {
      en: "Offline scorer and 40-task draft dataset for evaluating Uyghur AI responses from JSONL, with a ug-eval CLI.",
      ug: "JSONL ھۆججىتىدىكى ئۇيغۇرچە سۈنئىي ئەقىل جاۋابلىرىنى تورسىز باھالايدۇ. ئىچىدە لايىھە باسقۇچىدىكى 40 سوئال ۋە ug-eval بۇيرۇق قۇرى قورالى بار.",
    },
    license: "MIT",
    source: "https://github.com/UyghurCommunity/uyghur-ai-eval",
  },
  {
    name: "@uyghurcommunity/create",
    summary: {
      en: "Offline CLI that copies one of four Uyghur RTL website starters or six standalone UI blocks into a new folder.",
      ug: "ئۇيغۇرچە، ئوڭدىن سولغا يېزىلىدىغان تۆت تور بېكەت قېلىپىنىڭ بىرىنى ياكى ئالتە UI بۆلىكىنىڭ بىرىنى يېڭى مۇندەرىجىگە كۆچۈرىدىغان تورسىز بۇيرۇق قۇرى قورالى.",
    },
    license: "MIT",
    source: "https://github.com/UyghurCommunity/uyghur-starters",
    installCommand: "npm install --global @uyghurcommunity/create",
  },
  {
    name: "@uyghurcommunity/doppa",
    summary: {
      en: "Interactive doppa-inspired Canvas embroidery plus deterministic, seeded SVG textile patterns.",
      ug: "دوپپا كەشتىسىدىن ئىلھاملانغان Canvas سىزمىلىرى ۋە باشلانغۇچ قىممەت (seed) بويىچە ھاسىل قىلىنىدىغان SVG رەخت نەقىشلىرى.",
    },
    license: "MIT",
    source: "https://github.com/UyghurCommunity/doppa-kit",
  },
  {
    name: "@uyghurcommunity/grammar",
    summary: {
      en: "Adds plural, possessive and case endings to Uyghur nouns with vowel harmony, voicing and raising, measured against Uyghur Wikipedia.",
      ug: "ئۇيغۇرچە ئىسىملارغا كۆپلۈك، تەۋەلىك ۋە كېلىش قوشۇمچىلىرىنى ئۇلايدۇ. سوزۇق تاۋۇشلارنىڭ ماسلىشىشى، جاراڭلىشىش، جاراڭسىزلىشىش ۋە سوزۇق تاۋۇشنىڭ ئاجىزلىشىشىنى نەزەردە تۇتىدۇ. قائىدىلەر ئۇيغۇرچە ۋىكىپېدىيە تېكىستلىرى ئاساسىدا سىنالغان.",
    },
    license: "MIT",
    source: "https://github.com/UyghurCommunity/uyghur-grammar",
  },
  {
    name: "@uyghurcommunity/intl",
    summary: {
      en: "ICU message formatting for Uyghur apps: inserted values take the right suffix, lists use ۋە/ياكى, numbers can be spelled out.",
      ug: "ئەپلەردە ئۇيغۇرچە ئۇچۇرلارنى ICU قېلىپىدا ھاسىل قىلىدۇ: كىرگۈزۈلگەن سۆزگە ماس قوشۇمچە ئۇلايدۇ، تىزىملىكتىكى تۈرلەرنى «ۋە» ياكى «ياكى» بىلەن باغلايدۇ، سانلارنى سۆز بىلەن يازالايدۇ.",
    },
    license: "MIT",
    source: "https://github.com/UyghurCommunity/uyghur-intl",
  },
  {
    name: "@uyghurcommunity/keyboard",
    summary: {
      en: "An on-screen keyboard and Web Component on the standard Uyghur layout, so its keys sit where they do on a Uyghur computer keyboard.",
      ug: "ئۆلچەملىك ئۇيغۇرچە كۇنۇپكا ئورۇنلاشتۇرۇشىنى قوللايدىغان ئېكران كۇنۇپكا تاختىسى ۋە Web Component. كومپيۇتېرىڭىزدا ئوخشاش ئورۇنلاشتۇرۇش تاللانغان بولسا، كۇنۇپكىلارنىڭ ئورنى ماس كېلىدۇ.",
    },
    license: "MIT",
    source: "https://github.com/UyghurCommunity/uyghur-keyboard",
  },
  {
    name: "@uyghurcommunity/lughet",
    summary: {
      en: "Dependency-free Uyghur lexicon SDK: offline search and suggestions over a bundled 500-entry draft dataset, plus an HTTP client.",
      ug: "لايىھە باسقۇچىدىكى 500 لۇغەت ماددىسىنى تورسىز ئىزدەش ۋە سۆز تەكلىپى بېرىش ئىقتىدارى، شۇنداقلا HTTP خېرىدارى بار لۇغەت SDK سى.",
    },
    license: "MIT",
    source: "https://github.com/UyghurCommunity/lughet-api",
  },
  {
    name: "@uyghurcommunity/spell",
    summary: {
      en: "Uyghur spell checker with morphology-aware recognition, ranked suggestions and exact offsets; never rewrites text itself.",
      ug: "قوشۇمچە ئۇلانغان سۆزلەرنى تونۇيدىغان ۋە تۈزىتىش تەكلىپلىرىنى مۇۋاپىقلىقىغا قاراپ رەتلەيدىغان ئۇيغۇرچە ئىملا تەكشۈرگۈچ. تېكىستنى ئۆزلۈكىدىن ئۆزگەرتمەيدۇ.",
    },
    license: "MIT",
    source: "https://github.com/UyghurCommunity/uyghur-spell",
    installCommand: "npm install @uyghurcommunity/spell @uyghurcommunity/spell-lexicon-wiki",
  },
  {
    name: "@uyghurcommunity/spell-lexicon-wiki",
    summary: {
      en: "A 59,842-word frequency list from Uyghur Wikipedia, with a loader for @uyghurcommunity/spell.",
      ug: "ئۇيغۇرچە ۋىكىپېدىيەدىن ئېلىنغان 59,842 سۆزنىڭ ئۇچراش قېتىم سانى ۋە بۇ تىزىملىكنى @uyghurcommunity/spell دا ئوقۇش قورالى.",
    },
    license: "CC-BY-SA-4.0",
    source: "https://github.com/UyghurCommunity/uyghur-spell/tree/main/packages/lexicon-wiki",
  },
  {
    name: "@uyghurcommunity/text",
    summary: {
      en: "Dependency-free Unicode toolkit for Uyghur: script analysis, tokenization, opt-in cleanup and Arabic/Latin/Cyrillic transliteration.",
      ug: "ئۇيغۇرچە تېكىست ئۈچۈن Unicode قوراللىرى: يېزىقنى تەھلىل قىلىش، تېكىستنى سۆزلەرگە ئايرىش، خالىغاندا تازىلاش ۋە ئۇيغۇرچە (UEY)، لاتىن (ULY) ۋە كىرىل (USY) يېزىقلىرى ئارىسىدا ئايلاندۇرۇش.",
    },
    license: "MIT",
    source: "https://github.com/UyghurCommunity/uyghur-text",
  },
  {
    name: "@uyghurcommunity/ui",
    summary: {
      en: "Framework-independent Uyghur RTL CSS components, native JS controllers, 110 SVG icons, themes and an East Turkistan map.",
      ug: "ھېچقانداق رامكىغا تايانمايدىغان ئۇيغۇرچە، ئوڭدىن سولغا يېزىلىدىغان (RTL) كۆرۈنمە يۈزى ئۈچۈن CSS بۆلەكلىرى، JavaScript كونتروللىرى، 110 SVG سىنبەلگە، كۆرۈنۈش ئۇسلۇبلىرى ۋە شەرقىي تۈركىستان خەرىتىسى.",
    },
    license: "MIT",
    source: "https://github.com/UyghurCommunity/uyghur-ui",
  },
  {
    name: "@uyghurcommunity/ui-react",
    summary: {
      en: "Optional React 18/19 wrappers for Uyghur UI: Button, Icon, Dialog, Tabs, UyghurInput and Interaction.",
      ug: "ئۇيغۇرچە كۆرۈنمە يۈزى ئۈچۈن React 18/19 بۆلەكلىرى: Button، Icon، Dialog، Tabs، UyghurInput ۋە Interaction.",
    },
    license: "MIT",
    source: "https://github.com/UyghurCommunity/uyghur-ui/tree/main/packages/react",
    installCommand: "npm install @uyghurcommunity/ui-react @uyghurcommunity/ui react react-dom",
  },
  {
    name: "@uyghurcommunity/uyghur-fonts",
    summary: {
      en: "ALKATIP Basma plus three open-license fonts for Uyghur web pages with one CSS import, and a checker that tells you whether any font can set Uyghur.",
      ug: "ALKATIP Basma ۋە ئوچۇق ئىجازەتلىك ئۈچ خەت نۇسخىسىنى بىرلا CSS ئارقىلىق ئۇيغۇرچە تور بەتلەرگە قوشىدۇ. خەت نۇسخىسىنىڭ ئۇيغۇرچىغا ماس كېلىدىغان-كەلمەيدىغانلىقىنى تەكشۈرىدىغان قورالىمۇ بار.",
    },
    license: "MIT AND OFL-1.1",
    source: "https://github.com/UyghurCommunity/uyghur-fonts",
  },
];
