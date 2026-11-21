import type { ArticleFaqEntry } from "@/lib/articles/faq";

/**
 * Useful product guidance: what a tool does, how to start, and who it suits.
 * Add instructions only when supported by the product. English translations
 * are optional; untranslated guides retain their Uyghur language and direction.
 *
 * Keys are validated against lib/constants.ts by scripts/validate-seo.mjs.
 */
export interface ToolGuideContent {
  /** بۇ قورال نېمە؟ */
  what: string;
  /** نېمە ئۈچۈن ئىشلىتىلىدۇ؟ */
  why: string;
  /** قانداق ئىشلىتىلىدۇ؟ */
  how: string;
  /** كىمگە ماس كېلىدۇ؟ */
  who: string;
  steps?: readonly string[];
  example?: string;
  /**
   * Rendered on the page and, only then, emitted as FAQPage structured data.
   * Reuses the article FAQ shape so both surfaces stay identical.
   */
  faq?: readonly ArticleFaqEntry[];
}

export interface ToolGuide extends ToolGuideContent {
  en?: ToolGuideContent;
  /**
   * Arabic-script Uyghur, Latin-script Uyghur and English aliases for this one
   * tool. Uyghur readers search in all three scripts; a diaspora reader is as
   * likely to type "Uyghurche terjime" as "ئۇيغۇرچە تەرجىمە".
   */
  keywords?: readonly string[];
}

export const toolGuides: Readonly<Record<number, ToolGuide>> = Object.freeze({
  1: {
    what: "ئۇيغۇر تائاملىرى — ئۇيغۇر تائاملىرىنىڭ ئۇيغۇرچە-ئىنگلىزچە رېتسېپلىرى ۋە تائام مەدەنىيىتى بېتى. 24 ئەنئەنىۋى تائامنىڭ ماتېرىيالى ۋە ئېتىش باسقۇچلىرى، ئېتىش ۋاقىت ھېسابلىغۇچى ۋە بىر ھەپتىلىك تاماق پىلانى بار.",
    why: "ئۇيغۇر تائاملىرىنى ئانا تىلدا، ئېنىق ئۆلچەم ۋە قەدەممۇ-قەدەم كۆرسەتمە بىلەن ئۆگىنىش چەتئەلدىكى ئائىلىلەر ۋە ياشلار ئۈچۈن ئالاھىدە قىممەتلىك؛ تائام ئارقىلىق مەدەنىيەتمۇ ساقلىنىدۇ.",
    how: "رېتسېپلارنى ئىسمى ياكى قولىڭىزدىكى ماتېرىيال بويىچە ئىزدەڭ، تۈر بويىچە سۈزۈڭ ياكى تاسادىپىي بىر رېتسېپ تاللاتقۇزۇڭ. رېتسېپتا ئادەم سانىنى ئۆزگەرتسىڭىز ماتېرىيال مىقدارى ئۆزلۈكىدىن ھېسابلىنىدۇ؛ قەدەممۇ-قەدەم ئېتىش ھالىتى، ئېتىش ۋاقىت ھېسابلىغۇچى، ئوزۇقلۇق ئۇچۇرى ۋە بېسىپ چىقىرىش ئىقتىدارى بار. تاماق پىلانىدا يەتتە كۈنلۈك تاماق تاللىسىڭىز، سېتىۋېلىش تىزىملىكى ئۆزلۈكىدىن تۈزۈلىدۇ.",
    who: "ئۇيغۇر تائاملىرىنى ئېتىشنى ئۆگەنمەكچى بولغانلار، ئائىلىلەر ۋە تائام مەدەنىيىتىگە قىزىقىدىغانلار.",
    steps: [
      "رېتسېپلار بېتىدە تائام ئىسمى ياكى ماتېرىيال بويىچە ئىزدەڭ.",
      "رېتسېپنى ئېچىپ، ئادەم سانىنى تەڭشەڭ.",
      "قەدەممۇ-قەدەم ئېتىش ھالىتى ۋە ۋاقىت ھېسابلىغۇچى بىلەن تاماق ئېتىڭ.",
      "تاماق پىلانىدا ھەپتىلىك تاماقنى تاللاپ، سېتىۋېلىش تىزىملىكىنى ئىشلىتىڭ.",
    ],
    faq: [
      {
        question: "قولۇمدىكى ماتېرىياللار بىلەن نېمە ئېتەلەيمەن؟",
        answer:
          "ماتېرىيال ئىزدەش رامكىسىغا قولىڭىزدىكى ماتېرىياللارنى يازسىڭىز، شۇلار بىلەن ئېتىشكە بولىدىغان رېتسېپلار كۆرسىتىلىدۇ.",
      },
      {
        question: "ئۆز رېتسېپىمنى قوشالامدىم؟",
        answer:
          "رېتسېپ يوللاش جەدۋىلى ئارقىلىق رەسىمى بىلەن رېتسېپ يوللىيالايسىز.",
      },
    ],
    en: {
      what: "Uyghur Cuisine is a Uyghur–English recipe and food-culture site. It has 24 traditional dishes with ingredients and cooking steps, a cooking timer and a weekly meal planner.",
      why: "Learning Uyghur dishes in your mother tongue, with clear measures and step-by-step guidance, is especially valuable for families and young people abroad — and food carries culture with it.",
      how: "Search recipes by name or by the ingredients you have, filter by category, or let the surprise picker choose. Change the number of servings and the ingredient amounts update; there is a step-by-step cooking mode, a cooking timer, nutrition details and printing. Choose meals for seven days in the planner and a shopping list is built for you.",
      who: "Anyone learning to cook Uyghur food, families, and people interested in Uyghur food culture.",
      steps: [
        "Search the recipes page by dish name or ingredient.",
        "Open a recipe and set the number of servings.",
        "Cook with the step-by-step mode and the timer.",
        "Plan the week's meals and use the shopping list.",
      ],
      faq: [
        {
          question: "What can I cook with what I have?",
          answer:
            "Type the ingredients you have into the ingredient search and it shows the recipes you can make with them.",
        },
        {
          question: "Can I add my own recipe?",
          answer:
            "Yes. Use the recipe submission form to send a recipe with a photo.",
        },
      ],
    },
    keywords: [
      "ئۇيغۇر تائاملىرى",
      "ئۇيغۇرچە رېتسېپ",
      "Uyghur recipes",
      "Uyghur cuisine polo laghman",
    ],
  },
  2: {
    what: "تەبرىكنامە — تۇغۇلغان كۈن، توي ۋە بايرام قاتارلىق مۇناسىۋەتلەر ئۈچۈن ئۇيغۇرچە تەبرىك كارتىسى ياسايدىغان ھەقسىز قورال. كارتىغا تېكىست، ئىسىم ۋە رەسىملىك ئىپادە قوشۇپ، يۇقىرى سۈپەتتە چۈشۈرەلەيسىز.",
    why: "ئۇيغۇرچە تەبرىك كارتىسى تېپىش تەس، كۆپىنچە قېلىپلار باشقا تىلدا. ئۆز تىلىمىزدا، ئۆز بايراملىرىمىزغا ماس كارتا ياساش تەبرىكنى تېخىمۇ سەمىمىي قىلىدۇ.",
    how: "كارتا نۇسخىسى ۋە ئارقا كۆرۈنۈشنى تاللاڭ، تېكىست ۋە ئىسىمنى يېزىپ خەت نۇسخىسىنى تاللاڭ. رەسىملىك ئىپادىلەرنى قوشۇپ، چوڭلۇقىنى ئۆزگەرتىپ ئايلاندۇرالايسىز. تەييار بولغان كارتىنى چۈشۈرۈڭ، PDF قىلىڭ ياكى بېسىڭ.",
    who: "دوست-بۇرادەر ۋە ئائىلىسىگە ئۇيغۇرچە تەبرىك ئەۋەتمەكچى بولغانلار.",
    steps: [
      "مۇناسىۋەتنى تاللاڭ — مەسىلەن، تۇغۇلغان كۈن، توي، دوپپا كۈنى ياكى رامىزان.",
      "كارتا نۇسخىسى ۋە ئارقا كۆرۈنۈشنى تاللاڭ.",
      "تېكىست ۋە ئىسىمنى يېزىپ خەت نۇسخىسىنى تاللاڭ، رەسىملىك ئىپادە قوشۇڭ.",
      "كارتىنى چۈشۈرۈڭ ياكى PDF قىلىپ بېسىڭ؛ ساقلاپ قويۇش ئۈچۈن ھېساباتىڭىزغا كىرىڭ.",
    ],
    faq: [
      {
        question: "تەبرىكنامە ھەقسىزمۇ؟",
        answer:
          "ھەقسىز. بارلىق كارتا نۇسخىلىرى، يۇقىرى سۈپەتلىك چۈشۈرۈش ۋە سۇ بەلگىسىز ساقلاش ھەممەيلەنگە ئوچۇق.",
      },
      {
        question: "ياسىغان كارتىلىرىمنى ساقلاپ قويالامدىم؟",
        answer:
          "ساقلىيالايسىز. ھېساباتىڭىزغا كىرسىڭىز، كارتىلىرىڭىز شەخسىي سەھىپىڭىزدە ساقلىنىدۇ؛ ئۇلارنى كېيىن باشقۇرۇپ ۋە ئورتاقلىشالايسىز.",
      },
    ],
    en: {
      what: "Greeting Cards is a free tool for making Uyghur greeting cards for birthdays, weddings, holidays and other occasions. Add text, names and stickers, then download the card in high quality.",
      why: "Uyghur greeting cards are hard to find, and most templates are in other languages. A card in our own language, for our own celebrations, makes a greeting more heartfelt.",
      how: "Choose a card template and background, write the text and names, and pick a font. Add stickers, then resize and rotate them. Download the finished card, save it as a PDF or print it.",
      who: "Anyone who wants to send greetings in Uyghur to friends and family.",
      steps: [
        "Choose the occasion — for example a birthday, a wedding, Doppa Day or Ramadan.",
        "Choose a card template and background.",
        "Write the text and names, choose a font and add stickers.",
        "Download the card or print it as a PDF; sign in to save it.",
      ],
      faq: [
        {
          question: "Is Greeting Cards free?",
          answer:
            "Yes. Every card template, high-quality downloads and watermark-free saving are open to everyone.",
        },
        {
          question: "Can I save the cards I make?",
          answer:
            "Yes. Sign in and your cards are kept in your personal profile, where you can manage and share them later.",
        },
      ],
    },
    keywords: [
      "ئۇيغۇرچە تەبرىك كارتىسى",
      "تۇغۇلغان كۈن كارتىسى",
      "Uyghur greeting cards",
      "Uyghur birthday card",
    ],
  },
  3: {
    what: "تەگسىز — رەسىمنىڭ ئارقا كۆرۈنۈشىنى بىر چېكىشتىلا چىقىرىۋېتىدىغان قورال. رەسىم تور كۆرگۈچىڭىزنىڭ ئىچىدە بىر تەرەپ قىلىنىدۇ، مۇلازىمېتىرغا يوللانمايدۇ.",
    why: "مەھسۇلات رەسىمى، ئارخىپ سۈرىتى ياكى لايىھە ئۈچۈن ئارقا كۆرۈنۈشنى چىقىرىش كۆپ ئىشلىتىلىدۇ. رەسىمنى سىرتقا يوللىماي، ئۈسكۈنىڭىزدىلا بىر تەرەپ قىلىش شەخسىيىتىڭىزنى قوغدايدۇ.",
    how: "رەسىمنى يۈكلەڭ؛ سۈنئىي ئىدراك مودېلى ئارقا كۆرۈنۈشنى ئاپتوماتىك ئايرىيدۇ. نەتىجىنى سۈزۈك ئارقا كۆرۈنۈش بىلەن، ياكى ئۆزىڭىز تاللىغان رەڭ ياكى رەسىم ئارقا كۆرۈنۈش بىلەن چۈشۈرەلەيسىز.",
    who: "تور دۇكىنى ئاچقانلار، لايىھەچىلەر، ئوقۇغۇچىلار ۋە ئارخىپ سۈرىتى تەييارلىماقچى بولغانلار.",
    steps: [
      "رەسىمنى يۈكلەڭ.",
      "ئارقا كۆرۈنۈش ئاپتوماتىك چىقىرىۋېتىلگۈچە ساقلاڭ.",
      "كېرەك بولسا يېڭى ئارقا كۆرۈنۈش رەڭگى ياكى رەسىمىنى تاللاڭ.",
      "نەتىجىنى سۈزۈك ياكى رەڭلىك ئارقا كۆرۈنۈش بىلەن چۈشۈرۈڭ.",
    ],
    faq: [
      {
        question: "رەسىمىم باشقا يەرگە يوللىنامدۇ؟",
        answer:
          "ياق. ئارقا كۆرۈنۈشنى چىقىرىش تور كۆرگۈچىڭىزنىڭ ئىچىدە بولىدۇ، رەسىم مۇلازىمېتىرغا يوللانمايدۇ.",
      },
      {
        question: "ئارقا كۆرۈنۈشنى نېمە بىلەن ئالماشتۇرالايمەن؟",
        answer:
          "ئۆزىڭىز تاللىغان رەڭ ياكى رەسىم بىلەن ئالماشتۇرالايسىز، ياكى سۈزۈك قالدۇرالايسىز.",
      },
    ],
    en: {
      what: "Background Remover removes an image's background in one click. The image is processed inside your browser and is never uploaded to a server.",
      why: "Removing backgrounds is common for product photos, profile pictures and design work. Processing the image on your own device, without sending it anywhere, protects your privacy.",
      how: "Upload an image and an AI model separates the background automatically. Download the result with a transparent background, or with a colour or image background of your choice.",
      who: "Online sellers, designers, students and anyone preparing a profile picture.",
      steps: [
        "Upload an image.",
        "Wait while the background is removed automatically.",
        "If you like, choose a new background colour or image.",
        "Download the result with a transparent or coloured background.",
      ],
      faq: [
        {
          question: "Is my image uploaded anywhere?",
          answer:
            "No. Background removal happens inside your browser; the image is never uploaded to a server.",
        },
        {
          question: "What can I replace the background with?",
          answer:
            "A colour or an image of your choice, or you can leave it transparent.",
        },
      ],
    },
    keywords: [
      "رەسىم ئارقا كۆرۈنۈشىنى چىقىرىش",
      "تەگسىز",
      "background remover",
      "remove image background",
    ],
  },
  4: {
    what: "پىلانىتلار تور بېتى (پلانېت) — قۇياش سىستېمىسىنى ئۇيغۇرچە ئۆگىنىش مەركىزى. قۇياش، پلانېتىلار، ئۇلارنىڭ ھەمراھلىرى ۋە ئاستېروئىدلارنى ئۈچ ئۆلچەملىك مودېلدا كۆرۈپ، ھەر بىرىنىڭ چوڭلۇقى، ھەرارىتى ۋە ئوربىتىسى ھەققىدىكى سانلىق مەلۇماتلارنى ئوقۇيالايسىز.",
    why: "ئالەم ھەققىدە ئۇيغۇرچە ماتېرىيال ناھايىتى ئاز. بۇ بەت بالىلار ۋە ئوقۇغۇچىلارنىڭ ئاسترونومىيەنى ئانا تىلىدا، مودېل، ھېسابلىغۇچ ۋە سىناق ئارقىلىق ئۆگىنىشىگە ياردەم بېرىدۇ؛ ئۇلۇغبەگنىڭ سەمەرقەنددىكى رەسەتخانىسى قاتارلىق ئوتتۇرا ئاسىيا ئاسترونومىيە مىراسىنىمۇ تونۇشتۇرىدۇ.",
    how: "«سەپەر» بېتىدە قۇياش سىستېمىسىنىڭ ئۈچ ئۆلچەملىك مودېلى ئېچىلىدۇ؛ بىر جىسىمنى چېكىپ ئۇنىڭ تەپسىلاتىنى كۆرۈڭ. قوراللار ئارىسىدا باشقا پلانېتىلاردىكى ۋەزنىڭىزنى كۆرسىتىدىغان ۋەزىن ھېسابلىغۇچ، سەپەر ۋاقتى، پلانېتىلارنى سېلىشتۇرۇش، ئاي مودېلى، ئالەم ۋەزىپىلىرى ۋە NASA نىڭ قۇياش پارقىرىشى سانلىق مەلۇماتى بار. «بۈگۈنكى ئاسمان» بولسا ئۈرۈمچى، قەشقەر ياكى ئىستانبۇل قاتارلىق شەھەرلەردە قايسى پلانېتىنىڭ قايسى تەرەپتە كۆرۈنىدىغانلىقىنى كۆرسىتىدۇ.",
    who: "ئالەمگە قىزىقىدىغان بالىلار، ئوقۇغۇچىلار، ئوقۇتقۇچىلار ۋە ئاتا-ئانىلار.",
    steps: [
      "باش بەتتىن «سەپەر» نى بېسىپ قۇياش سىستېمىسىنىڭ مودېلىنى ئېچىڭ.",
      "بىر پلانېتا ياكى ھەمراھنى چېكىپ، چوڭلۇقى، ھەرارىتى ۋە ئوربىتىسىنى ئوقۇڭ.",
      "ۋەزىن ھېسابلىغۇچ ياكى سەپەر ۋاقتى قاتارلىق قوراللارنى سىناپ بېقىڭ.",
      "كۈندىلىك سىناقنى ئىشلەپ، بىلىمىڭىزنى تەكشۈرۈڭ.",
    ],
    faq: [
      {
        question: "كۈندىلىك سىناق قانداق ئىشلەيدۇ؟",
        answer:
          "ھەر كۈنى ھەممەيلەنگە ئوخشاش سەككىز سوئال بېرىلىدۇ، سوئاللار تور بەتنىڭ ئۆز سانلىق مەلۇماتلىرىدىن تۈزۈلىدۇ. خالىغانچە مەشىق سىنىقىمۇ بار. ئەڭ يۇقىرى نەتىجىڭىز پەقەت تور كۆرگۈچىڭىزدە ساقلىنىدۇ، ھېسابات ئېچىش كېرەك ئەمەس.",
      },
      {
        question: "لاتىن ھەرپلىك ئۇيغۇرچىدا ئوقۇغىلى بولامدۇ؟",
        answer:
          "بولىدۇ. ھەر بىر مەزمۇن بېتىنىڭ لاتىن يېزىقىدىكى (ULY) نۇسخىسى /uly ئادرېسىدا بار.",
      },
    ],
    en: {
      what: "Planets Explorer (Planet) is a Uyghur-language learning centre for the solar system. See the Sun, the planets, their moons and the asteroids in a 3D model, and read each one's size, temperature and orbit.",
      why: "There is very little about space written in Uyghur. This site helps children and students learn astronomy in their mother tongue through a model, calculators and quizzes, and it introduces Central Asia's astronomical heritage, such as Ulugh Beg's observatory in Samarkand.",
      how: "The Journey page opens a 3D model of the solar system; click any body to see its details. The tools include a weight calculator that shows what you would weigh on other planets, travel time, a planet comparison, a Moon simulator, space missions and NASA solar-flare data. Sky Tonight shows which planets are up, and in which direction, from cities such as Ürümqi, Kashgar and Istanbul.",
      who: "Children, students, teachers and parents who are curious about space.",
      steps: [
        "On the home page, choose Journey to open the solar-system model.",
        "Click a planet or moon to read its size, temperature and orbit.",
        "Try the tools, such as the weight calculator or travel time.",
        "Take the daily quiz to test what you have learned.",
      ],
      faq: [
        {
          question: "How does the daily quiz work?",
          answer:
            "Everyone gets the same eight questions each day, drawn from the site's own data, and there is a practice quiz you can take any time. Your best score is saved only in your browser; no account is needed.",
        },
        {
          question: "Can I read it in Latin-script Uyghur?",
          answer:
            "Yes. Every content page has a Latin-script (ULY) version under /uly.",
        },
      ],
    },
    keywords: [
      "ئۇيغۇرچە پلانېتىلار",
      "قۇياش سىستېمىسى ئۇيغۇرچە",
      "Uyghur solar system",
      "Uyghur astronomy for kids",
    ],
  },
  5: {
    what: "ئىزلاپ يېزىش — بالىلار ئۈچۈن ھەقسىز، بېسىپ چىقارغىلى بولىدىغان ئۇيغۇرچە خەت مەشىق قەغەزلىرى. ھەرپ، ھەرپ شەكلى، سان، سۆز ياكى ئۆزىڭىز يازغان تېكىستتىن A4 مەشىق بېتى ياساپ، PDF قىلىپ چۈشۈرەلەيسىز.",
    why: "ھەرپنى قولدا قايتا-قايتا يېزىش ئۇنىڭ شەكلىنى ئېسىدە قالدۇرۇشنىڭ ئەڭ ياخشى يولى. ئۇيغۇرچە مەشىق قەغىزى تېپىش تەس بولغاچقا، ئۆيدە ياكى سىنىپتا بېسىپ ئىشلەتكىلى بولىدىغان قەغەز ئاتا-ئانا ۋە ئوقۇتقۇچىلارنىڭ ۋاقتىنى تېجەيدۇ.",
    how: "ھەرپ، ھەرپنىڭ تۆت شەكلى (يالغۇز، سۆز بېشى، سۆز ئوتتۇرىسى، سۆز ئاخىرى)، سان، ماقال-تەمسىل ياكى ئۆز تېكىستىڭىزنى تاللاڭ؛ بەت A4 قىلىپ تىزىلىدۇ ۋە PDF قىلىپ چۈشۈرۈلىدۇ. ئوقۇتقۇچىلار پۈتۈن ئېلىپبە كىتابى، سىنىپ توپلىمى ۋە كارتىلارنى بىراقلا چىقىرالايدۇ؛ ئېكراندا ئىزلاپ يېزىش، ماسلاشتۇرۇش ۋە سىناق ئويۇنلىرىمۇ بار.",
    who: "ئۇيغۇرچە خەت ئۆگىنىۋاتقان بالىلار، ئاتا-ئانىلار ۋە ئۇيغۇر تىلى ئوقۇتقۇچىلىرى.",
    steps: [
      "مەشىق تۈرىنى تاللاڭ: ھەرپ، ھەرپ شەكىللىرى، سان، سۆز ياكى ئەركىن تېكىست.",
      "ھەرپ ياكى تېكىستنى تاللاپ، بەتنى ئالدىن كۆرۈڭ.",
      "بەتنى PDF قىلىپ چۈشۈرۈپ، A4 قەغەزگە بېسىڭ.",
      "بالا ئالدى بىلەن نۇقتىلىق سىزىقلارنى ئىزلاپ يازسۇن، ئاندىن ئۆزى مۇستەقىل يازسۇن.",
    ],
    faq: [
      {
        question: "مەشىق قەغەزلىرى ھەقسىزمۇ؟",
        answer:
          "ھەقسىز. بەتنى PDF قىلىپ چۈشۈرۈپ، ئۆيدە ياكى سىنىپتا بېسىپ ئىشلىتەلەيسىز.",
      },
      {
        question: "قانداق مەشىق قەغەزلىرى بار؟",
        answer:
          "ھەرپ ئىزلاش، ھەرپنىڭ تۆت شەكلى، سان ۋە ئۇنىڭ ئۇيغۇرچە يېزىلىشى بىلەن بويايدىغان ساناش قۇرى، ماقال-تەمسىل ۋە جۈملە كۆچۈرۈش، ئەركىن تېكىست، رەڭلىك دەپتەر قېلىپلىرى، ھەمدە ئوقۇتقۇچىلار ئۈچۈن پۈتۈن ئېلىپبە كىتابى، سىنىپ توپلىمى ۋە كارتىلار.",
      },
    ],
    en: {
      what: "Trace & Write offers free, printable Uyghur handwriting worksheets for children. Make an A4 practice sheet from a letter, a letter form, a number, a word or your own text, and download it as a PDF.",
      why: "Writing a letter by hand again and again is the best way to remember its shape. Uyghur practice sheets are hard to find, so printable pages save parents and teachers time at home and in class.",
      how: "Choose a letter, its four forms (isolated, initial, medial and final), a number, a proverb or your own text; the page is laid out on A4 and downloads as a PDF. Teachers can export a whole-alphabet book, class sets and flashcards at once, and there are on-screen tracing, matching and quiz activities too.",
      who: "Children learning to write Uyghur, parents and Uyghur language teachers.",
      steps: [
        "Choose a sheet type: letters, letter forms, numbers, words or free text.",
        "Pick the letter or text and preview the page.",
        "Download the page as a PDF and print it on A4 paper.",
        "Let the child trace the dotted lines first, then write independently.",
      ],
      faq: [
        {
          question: "Are the worksheets free?",
          answer:
            "Yes. Download the page as a PDF and print it for use at home or in class.",
        },
        {
          question: "What kinds of worksheets are there?",
          answer:
            "Letter tracing, the four letter forms, numbers with their Uyghur word and a counting strip to colour, proverb and sentence copywork, free text, coloured notebook templates, and for teachers a whole-alphabet book, class sets and flashcards.",
        },
      ],
    },
    keywords: [
      "ئۇيغۇرچە خەت مەشىقى",
      "ھەرپ ئىزلاپ يېزىش",
      "Uyghur handwriting worksheets",
      "Uyghur tracing sheets",
      "printable Uyghur alphabet",
    ],
  },
  6: {
    what: "ھېكىمەت خەزىنىسى — 2501 ئۇيغۇر ماقال-تەمسىلى، «قۇتادغۇبىلىك» تىن ئۈزۈندىلەر، مەسەل ۋە يۇمۇرلار توپلانغان رەقەملىك ئارخىپ. ئەرەب، لاتىن (ULY) ۋە كىرىل يېزىقىدا ئوقۇغىلى بولىدۇ.",
    why: "ماقال-تەمسىللەر ئەۋلادتىن ئەۋلادقا ئېغىزچە يەتكۈزۈلۈپ كەلگەن ئەقىل-پاراسەت. ئۇلارنى بىر يەرگە توپلاپ، ئىزدىگىلى ۋە ئورتاقلاشقىلى بولىدىغان قىلىش تىلنى ساقلاشقا ۋە ياشلارغا يەتكۈزۈشكە ياردەم بېرىدۇ.",
    how: "ماقاللارنى ھەرپ تەرتىپى ياكى تېما بويىچە كۆرۈڭ، ياكى ئۈچ يېزىقتا ۋە مەنىسى بويىچە ئىزدەڭ. ھەر بىر ماقالنىڭ ئايرىم بېتى، ئوخشاش ماقاللىرى ۋە ئورتاقلىشىش كارتىسى بار. ماقال تولۇقلاش ئويۇنى ئارقىلىق ئەستە ساقلاپ، «قۇتادغۇبىلىك» نى بىر بېيىتتىن ئوقۇيالايسىز.",
    who: "ئۇيغۇر تىلى ۋە ئەدەبىياتىغا قىزىققانلار، ئوقۇتقۇچىلار، ئوقۇغۇچىلار ۋە بالىلىرىغا مەسەل ئوقۇپ بەرمەكچى بولغان ئاتا-ئانىلار.",
    steps: [
      "ماقال-تەمسىللەر بېتىدە ھەرپ ياكى تېما تاللاڭ، ياكى ئىزدەش رامكىسىغا سۆز يېزىڭ.",
      "ماقالنى ئېچىپ، ئۇنىڭ لاتىن ۋە كىرىل يېزىقىدىكى شەكلى ۋە ئوخشاش ماقاللارنى كۆرۈڭ.",
      "ياقتۇرغان ماقالنى ئورتاقلىشىش كارتىسى قىلىپ تارقىتىڭ ياكى توپلىمىڭىزغا قوشۇڭ.",
      "ئۆگىنىش بۆلىكىدىكى ماقال تولۇقلاش ئويۇنى بىلەن ئەستە ساقلاڭ.",
    ],
    faq: [
      {
        question: "توپلامدا قانچە ماقال بار؟",
        answer:
          "2501 ئۇيغۇر ماقال-تەمسىلى بار. ئۇنىڭدىن باشقا «قۇتادغۇبىلىك» تىن ئۈزۈندىلەر، بالىلار ئۈچۈن مەسەللەر ۋە يۇمۇرلارمۇ بار.",
      },
      {
        question: "ماقاللارنى لاتىن ياكى كىرىل يېزىقىدا ئوقۇيالامدىم؟",
        answer:
          "ئوقۇيالايسىز. يېزىق ئالماشتۇرغۇچ پۈتۈن تېكىستنى ئەرەب، لاتىن (ULY) ۋە كىرىل يېزىقى ئارىسىدا ئالماشتۇرىدۇ.",
      },
      {
        question: "يېڭى ماقال قوشۇپ بېرەلەمدىم؟",
        answer:
          "بولىدۇ. تۆھپە قوشۇش بېتىدە مەنبەسى بىلەن يېڭى ماقال، رايونلۇق شەكلى ياكى تۈزىتىش يوللىيالايسىز؛ قايتىلانغانلىرى ئايرىپ چىقىلىدۇ.",
      },
    ],
    en: {
      what: "Wisdom Treasury is a digital archive of 2,501 Uyghur proverbs, excerpts from the Kutadgu Bilig, fables and humour, readable in Arabic, Latin (ULY) and Cyrillic script.",
      why: "Proverbs are wisdom passed down by word of mouth for generations. Gathering them in one searchable, shareable place helps preserve the language and pass it on to young people.",
      how: "Browse proverbs alphabetically or by theme, or search in any of the three scripts or by meaning. Every proverb has its own page, related proverbs and a share card. Memorize them with the complete-the-proverb game, and read the Kutadgu Bilig one verse at a time.",
      who: "Anyone interested in Uyghur language and literature, teachers, students, and parents who want to read fables to their children.",
      steps: [
        "On the proverbs page, choose a letter or theme, or type a word into the search box.",
        "Open a proverb to see its Latin and Cyrillic forms and related proverbs.",
        "Share a favourite proverb as a card, or add it to your collection.",
        "Memorize proverbs with the complete-the-proverb game in the learning section.",
      ],
      faq: [
        {
          question: "How many proverbs are in the collection?",
          answer:
            "There are 2,501 Uyghur proverbs, plus excerpts from the Kutadgu Bilig, fables for children and humour.",
        },
        {
          question: "Can I read the proverbs in Latin or Cyrillic script?",
          answer:
            "Yes. The script switcher changes all the text between Arabic, Latin (ULY) and Cyrillic script.",
        },
        {
          question: "Can I contribute a new proverb?",
          answer:
            "Yes. On the contribute page you can submit a new proverb, a regional variant or a correction with its source; duplicates are detected.",
        },
      ],
    },
    keywords: [
      "ئۇيغۇر ماقال-تەمسىللىرى",
      "قۇتادغۇبىلىك",
      "ھېكىمەت",
      "Uyghur proverbs",
      "Kutadgu Bilig",
      "Uyghur sayings",
    ],
  },
  7: {
    what: "كونۇپكا — ئۇيغۇرچە خەت بېسىشنى مەشىق قىلىدىغان قول كۆندۈرۈش قورالى. ئۇيغۇر ھەرپلىرىنىڭ كونۇپكا تاختىسىدىكى ئورنىنى ئەستە ساقلاش ۋە بېسىش تېزلىكىنى ئاشۇرۇشقا مۆلجەللەنگەن.",
    why: "ئۇيغۇرچە يېزىشنى كومپيۇتېردا ئۆگىنىۋاتقانلارنىڭ ئەڭ چوڭ توسالغۇسى — ھەرپ ئورنىنى بىلمەسلىك. مەشىق ئارقىلىق قولنىڭ ئۆزى ھەرپ ئورنىنى ئەستە تۇتىدۇ، شۇنىڭ بىلەن يېزىش تېزلىكى بىر نەچچە ھەسسە ئاشىدۇ.",
    how: "قورالنى ئېچىپ مەشىق تېكىستىنى تاللاڭ ۋە ئېكراندا كۆرۈنگەن ھەرپلەرنى بېسىڭ. خاتالىق ۋە تېزلىك دەرھال كۆرسىتىلىدۇ، شۇڭا قايسى ھەرپتە قىينىلىۋاتقىنىڭىزنى كۆرەلەيسىز.",
    who: "ئۇيغۇرچە يېزىشنى يېڭىدىن ئۆگىنىۋاتقان ئوقۇغۇچىلار، خەت بېسىش تېزلىكىنى ئاشۇرماقچى بولغان خىزمەتچىلەر ۋە چەت ئەلدە تۇغۇلۇپ ئۇيغۇرچە كونۇپكىغا كۆنمىگەنلەر.",
    steps: [
      "دەرسلەر ئىچىدىن بىرىنى تاللاڭ — ئۇيغۇر شەھەرلىرى، ئائىلە ئاتالغۇلىرى ۋە شېئىر قاتارلىق تېمىلار بار.",
      "ئېكراندىكى سۆز ۋە ئىبارىلەرنى بېسىڭ؛ توغرا-خاتالىقى دەرھال كۆرسىتىلىدۇ.",
      "دەرس تۈگىگەندە مىنۇتىغا سۆز سانى (WPM)، توغرىلىق نىسبىتى ۋە خاتالىق سانىنى كۆرۈڭ.",
      "كۈنلۈك خەت بېسىش مۇسابىقىسىغا قاتنىشىپ مەشىقنى داۋاملاشتۇرۇڭ.",
    ],
    faq: [
      {
        question: "ئۇيغۇرچە خەت بېسىشنى قانداق ئۆگىنىمەن؟",
        answer:
          "ھەر كۈنى 10-15 مىنۇتلۇق مەشىق ئەڭ ئۈنۈملۈك. ئالدى بىلەن قولىڭىزنى ئاساسىي قۇرغا قويۇشنى ئادەت قىلىڭ، ئاندىن كونۇپكىغا قارىماي بېسىشنى مەشىق قىلىڭ. تېزلىكتىن بۇرۇن توغرىلىقنى مەقسەت قىلىڭ.",
      },
      {
        question: "ئۇيغۇرچە كونۇپكا تاختىسى قانداق قوشۇلىدۇ؟",
        answer:
          "Windows، macOS، Android ۋە iOS نىڭ ھەممىسىدە سىستېما تەڭشىكىدىكى تىل ياكى كونۇپكا بۆلۈمىدىن ئۇيغۇرچە (ئەرەب يېزىقى) كونۇپكىسىنى قوشقىلى بولىدۇ. قوشۇلغاندىن كېيىن تىللار ئارىسىدا ئالماشتۇرۇپ ئىشلىتىسىز.",
      },
      {
        question: "بېسىش تېزلىكىم قانداق ئۆلچىنىدۇ؟",
        answer:
          "ھەر بىر دەرستىن كېيىن مىنۇتىغا بېسىلغان سۆز سانى (WPM)، توغرىلىق نىسبىتى ۋە خاتالىق سانى كۆرسىتىلىدۇ. ئاۋۋال توغرىلىقنى ئاشۇرۇڭ، تېزلىك ئارقىدىن كېلىدۇ.",
      },
    ],
    en: {
      what: "KeyDrill is a typing trainer for Uyghur. It helps you memorize where each Uyghur letter sits on the keyboard and build typing speed.",
      why: "The biggest obstacle for people learning to write Uyghur on a computer is not knowing where the letters are. Practice teaches your hands the layout, so typing gets several times faster.",
      how: "Open the tool, choose a practice text and type the letters shown on screen. Errors and speed appear immediately, so you can see which letters slow you down.",
      who: "Students new to typing Uyghur, office workers who want to type faster, and people raised abroad who are not used to a Uyghur keyboard.",
      steps: [
        "Choose a lesson — topics include Uyghur cities, family terms and poetry.",
        "Type the words and phrases on screen; each keystroke is marked right or wrong at once.",
        "When the lesson ends, see your words per minute (WPM), accuracy and error count.",
        "Keep practising with the daily typing challenge.",
      ],
      faq: [
        {
          question: "How do I learn to type in Uyghur?",
          answer:
            "Ten to fifteen minutes of practice a day works best. First get used to resting your hands on the home row, then practise typing without looking at the keys. Aim for accuracy before speed.",
        },
        {
          question: "How do I add a Uyghur keyboard?",
          answer:
            "Windows, macOS, Android and iOS all let you add a Uyghur (Arabic script) keyboard in the language or keyboard section of the system settings. Once added, you switch between languages.",
        },
        {
          question: "How is my typing speed measured?",
          answer:
            "After each lesson you see your words per minute (WPM), accuracy and error count. Improve accuracy first; speed follows.",
        },
      ],
    },
    keywords: [
      "ئۇيغۇرچە خەت بېسىش",
      "ئۇيغۇرچە كونۇپكا",
      "قول كۆندۈرۈش",
      "Uyghurche xet bésish",
      "Uyghur typing practice",
      "Uyghur keyboard practice",
    ],
  },
  8: {
    what: "سۆز زەنجىرى — ئۇيغۇرچە سۆز بايلىقىڭىزنى سىنايدىغان ئويۇن. ھەر بىر سۆز ئالدىنقى سۆزنىڭ ئاخىرقى ھەرپى بىلەن باشلىنىشى كېرەك؛ روبوتقا قارشى ئوينايسىز.",
    why: "سۆز زەنجىرى ئۇيغۇرچە سۆزلەرنى ئەسلەش ۋە يېڭى سۆز ئۆگىنىشنى قىزىقارلىق قىلىدۇ؛ بالىلار ۋە چوڭلارنىڭ سۆز بايلىقىنى ئاشۇرىدۇ.",
    how: "بىر سۆز كىرگۈزۈپ ئويۇننى باشلاڭ. روبوت ئۇنىڭ ئاخىرقى ھەرپى بىلەن باشلانغان سۆز تاپىدۇ، ئاندىن نۆۋەت سىزگە كېلىدۇ. ئىشلىتىلگەن سۆزنى قايتا يازسىڭىز، لۇغەتتە يوق سۆز يازسىڭىز ياكى داۋاملاشتۇرالمىسىڭىز ئويۇن ئاخىرلىشىدۇ.",
    who: "ئۇيغۇرچە سۆز بايلىقىنى ئاشۇرماقچى بولغان بالىلار، ئوقۇغۇچىلار ۋە ئائىلىلەر.",
    steps: [
      "قىيىنلىق دەرىجىسىنى تاللاڭ — ئاسان دەرىجىدە روبوت قىسقا سۆزلەرنى تاللايدۇ.",
      "بىر سۆز كىرگۈزۈپ ئويۇننى باشلاڭ.",
      "روبوتنىڭ سۆزىنىڭ ئاخىرقى ھەرپى بىلەن باشلانغان يېڭى سۆز يېزىڭ.",
      "روبوت داۋاملاشتۇرالمىسا ئويۇن ئاخىرلىشىدۇ؛ نومۇرىڭىز ۋە رېكورتىڭىز كۆرسىتىلىدۇ.",
    ],
    faq: [
      {
        question: "سۆز زەنجىرىنىڭ قائىدىسى قانداق؟",
        answer:
          "ھەر بىر يېڭى سۆز ئالدىنقى سۆزنىڭ ئاخىرقى ھەرپى بىلەن باشلىنىشى كېرەك. ئىشلىتىلگەن سۆزنى قايتا ئىشلىتىشكە ۋە لۇغەتتە يوق سۆز يېزىشقا بولمايدۇ.",
      },
      {
        question: "سۆز ھېچقانداق سۆز باشلانمايدىغان ھەرپ بىلەن ئاخىرلاشسا قانداق بولىدۇ؟",
        answer:
          "ئۇيغۇرچىدا بەزى ھەرپلەر بىلەن باشلىنىدىغان سۆز يوق. شۇنداق ھەرپ بىلەن ئاخىرلاشقان سۆزدىن كېيىن خالىغان ھەرپ بىلەن باشلانغان سۆز كىرگۈزەلەيسىز.",
      },
    ],
    en: {
      what: "Word Chain is a game that tests your Uyghur vocabulary. Each word must start with the last letter of the previous word, and you play against a robot.",
      why: "Word Chain makes recalling Uyghur words and learning new ones fun, and builds vocabulary for children and adults alike.",
      how: "Enter a word to start. The robot finds a word starting with its last letter, then it is your turn. The game ends if you repeat a word, write a word that is not in the dictionary, or cannot continue.",
      who: "Children, students and families who want to build their Uyghur vocabulary.",
      steps: [
        "Choose a difficulty — on easy, the robot picks short words.",
        "Enter a word to start the game.",
        "Write a new word that starts with the last letter of the robot's word.",
        "The game ends when the robot cannot continue; your score and record are shown.",
      ],
      faq: [
        {
          question: "What are the rules?",
          answer:
            "Each new word must start with the last letter of the previous word. You cannot reuse a word or use a word that is not in the dictionary.",
        },
        {
          question: "What if a word ends with a letter no word starts with?",
          answer:
            "Some Uyghur letters never begin a word. After a word ending in such a letter, you may enter a word starting with any letter.",
        },
      ],
    },
    keywords: [
      "سۆز زەنجىرى",
      "ئۇيغۇرچە سۆز ئويۇنى",
      "Uyghur word chain",
      "Uyghur word game",
    ],
  },
  9: {
    what: "دۇنيا سائىتى (ۋاقىت) — ئۇيغۇرچە دۇنيا سائىتى، يىغىن پىلانلىغۇچ ۋە ھىجرىيە كالېندارى. 80 دىن ئارتۇق شەھەرنىڭ ۋاقتىنى بىر بەتتە سېلىشتۇرۇپ، ھەممەيلەنگە ماس كېلىدىغان يىغىن ۋاقتىنى تاپالايسىز.",
    why: "چەتئەلدىكى ئائىلە، دوست ۋە خىزمەتداشلار ئوخشىمىغان ۋاقىت رايونلىرىغا تارقالغان. كىمنىڭ ئويغاق، كىمنىڭ ئۇخلاۋاتقانلىقىنى بىلىش ئۈچۈن ۋاقىت پەرقىنى قولدا ھېسابلاش ئاسانلا خاتا بولىدۇ.",
    how: "دائىم ئالاقىلىشىدىغان شەھەرلىرىڭىزنى قوشۇڭ. ۋاقىت سىزىقى ھەر بىر شەھەرنىڭ 24 سائىتىنى بىر قاتارغا تىزىپ، ھېچكىم ئۇخلىمايدىغان ۋاقىتلارنى گەۋدىلەندۈرىدۇ ۋە ئەڭ ماس يىغىن ۋاقىتلىرىنى تەۋسىيە قىلىدۇ. بۇيرۇق قۇرىغا «ئەتە سائەت 15 دە ئىستانبۇل بىلەن يىغىن» دېگەندەك ئۇيغۇرچە ياكى ئىنگلىزچە يازسىڭىزمۇ بولىدۇ.",
    who: "چەتئەلدىكى ئائىلىسى، دوستلىرى ياكى خىزمەتداشلىرى بىلەن ۋاقىت ماسلاشتۇرىدىغانلار، شۇنداقلا ناماز ۋاقتى ۋە ھىجرىيە چېسلاسىغا ئېھتىياجلىق بولغانلار.",
    steps: [
      "شەھەر قوشۇڭ — ئۇيغۇرچە، لاتىنچە ياكى ئىنگلىزچە نامى بىلەن ئىزدەڭ، ياكى «ئائىلە سۆھبىتى» دېگەندەك تەييار گۇرۇپپىنى تاللاڭ.",
      "ۋاقىت سىزىقىدىن ھەممەيلەن ئويغاق بولغان ۋاقىتنى تېپىڭ ياكى تەۋسىيە قىلىنغان ۋاقىتنى تاللاڭ.",
      "يىغىن ئۇلانمىسىنى ئەۋەتىڭ؛ قوبۇل قىلغۇچى ئاچقاندا ئۆز ۋاقىت رايونى ئۆزلۈكىدىن قوشۇلىدۇ.",
      "پىلاننى .ics ھۆججىتى، Google Calendar ياكى Outlook قا ساقلاڭ.",
    ],
    faq: [
      {
        question: "ناماز ۋاقىتلىرى ۋە ھىجرىيە چېسلاسىنى كۆرسىتەمدۇ؟",
        answer:
          "كۆرسىتىدۇ. كالېندار ھىجرىيە چېسلاسىنى مىلادىيە كالېندارى ئۈستىدە كۆرسىتىپ، رامىزان، روزا ھېيت، قۇربان ھېيت ۋە نورۇزغا قانچە كۈن قالغانلىقىنى سانايدۇ. ھەر بىر شەھەرنىڭ ناماز ۋاقىتلىرى بەش خىل ھېسابلاش ئۇسۇلىنىڭ بىرى بويىچە ھېسابلىنىدۇ.",
      },
      {
        question: "ھېسابات ئېچىش كېرەكمۇ؟",
        answer:
          "كېرەك ئەمەس. ھەممە ھېسابلاش تور كۆرگۈچىڭىزدە بولىدۇ. ئەپنى ئۈسكۈنىڭىزگە قاچىلىۋالسىڭىز، تورسىزمۇ ئىشلەيدۇ.",
      },
    ],
    en: {
      what: "World Clock (Waqit) is a Uyghur world clock, meeting planner and Hijri calendar. Compare the time in more than 80 cities on one page and find a meeting time that suits everyone.",
      why: "Family, friends and colleagues abroad are spread across many time zones. Working out by hand who is awake and who is asleep is easy to get wrong.",
      how: "Add the cities you talk to most. The timeline lines up each city's 24 hours in one row, highlights the hours when nobody is asleep and suggests the best meeting times. You can also type a request in Uyghur or English into the command bar, such as \"tokyo istanbul 9am friday\".",
      who: "Anyone coordinating times with family, friends or colleagues abroad, and anyone who needs prayer times and Hijri dates.",
      steps: [
        "Add cities — search by their Uyghur, Latin or English name, or pick a ready-made set such as Family call.",
        "Use the timeline to find an hour when everyone is awake, or pick a suggested time.",
        "Send the meeting link; when the recipient opens it, their own time zone is added automatically.",
        "Save the plan as an .ics file, or to Google Calendar or Outlook.",
      ],
      faq: [
        {
          question: "Does it show prayer times and Hijri dates?",
          answer:
            "Yes. The calendar shows Hijri dates over the Gregorian grid and counts down to Ramadan, Roza Heyt (Eid al-Fitr), Qurban Heyt (Eid al-Adha) and Nowruz. Prayer times for each city use one of five calculation methods.",
        },
        {
          question: "Do I need an account?",
          answer:
            "No. Everything is calculated in your browser, and once you install the app it keeps working offline.",
        },
      ],
    },
    keywords: [
      "دۇنيا سائىتى",
      "ئۇيغۇرچە ۋاقىت",
      "Dunya saiti",
      "Uyghur world clock",
      "meeting planner",
    ],
  },
  10: {
    what: "ئوغۇز AI (ئوغۇز تەرجىمان AI) — تۈركىي تىللار ئارىسىدا تېكىست تەرجىمە قىلىدىغان سۈنئىي ئىدراك قورالى. ئۇيغۇرچە، تۈركچە، قازاقچە، ئۆزبېكچە، قىرغىزچە، تۈركمەنچە ۋە ئىنگلىزچە ئارىسىدا تەرجىمە قىلالايسىز.",
    why: "تۈركىي تىللار بىر-بىرىگە يېقىن بولسىمۇ، كۆپ تەرجىمە قوراللىرى ئۇلار ئارىسىدا ياخشى تەرجىمە قىلالمايدۇ، ئۇيغۇرچىنى بولسا تېخىمۇ ئاز بىلىدۇ. بۇ قورال تۈركىي تىللارغا مەخسۇس بولۇپ، مەنا، ئاھاڭ ۋە مەدەنىي ئىنچىكىلىكلەرنى ساقلاشقا تىرىشىدۇ.",
    how: "«تېكىستتىن تېكىستكە» بۆلىكىدە ئەسلى تىل بىلەن نىشان تىلنى تاللاپ، تېكىستنى كىرگۈزۈڭ؛ سۈنئىي ئىدراك تەرجىمىنى قايتۇرىدۇ. «ئېلىپبە» ۋە «تۈركىي مىللەتلەر» بەتلىرىدە تۈركىي يېزىقلار ۋە خەلقلەر ھەققىدە ئۇچۇر بار.",
    who: "تۈركىي تىللار ئارىسىدا ئىشلەيدىغان تەرجىمانلار، تەتقىقاتچى ۋە ئوقۇغۇچىلار، شۇنداقلا تۈركىي دۇنيادىكى دوستلىرى بىلەن ئالاقە قىلىدىغانلار.",
    steps: [
      "«تېكىستتىن تېكىستكە» بۆلىكىنى ئېچىڭ.",
      "ئەسلى تىل بىلەن نىشان تىلنى تاللاڭ — مەسىلەن، ئۇيغۇرچىدىن قازاقچىغا.",
      "تېكىستنى كىرگۈزۈپ، تەرجىمىنى ئېلىڭ.",
      "مۇھىم تەرجىمىلەرنى شۇ تىلنى ئانا تىل قىلىدىغان كىشىگە تەكشۈرتۈڭ.",
    ],
    faq: [
      {
        question: "قايسى تىللار ئارىسىدا تەرجىمە قىلغىلى بولىدۇ؟",
        answer:
          "ئۇيغۇرچە، تۈركچە، قازاقچە، ئۆزبېكچە، قىرغىزچە، تۈركمەنچە ۋە ئىنگلىزچە ئارىسىدا تېكىست تەرجىمە قىلغىلى بولىدۇ.",
      },
      {
        question: "ئاۋاز تەرجىمىسى ئىشلەمدۇ؟",
        answer:
          "ھازىرچە ئىشلىمەيدۇ. «ئاۋازدىن ئاۋازغا»، «ئاۋازدىن تېكىستكە» ۋە «تېكىستتىن ئاۋازغا» بۆلەكلىرى كۆرسىتىش ئۈچۈن ئۈلگە؛ سۈنئىي ئىدراك بىلەن ئىشلەيدىغىنى تېكىستتىن تېكىستكە تەرجىمە.",
      },
    ],
    en: {
      what: "Oghuz AI (Oghuz Translator AI) is an AI tool for translating text between Turkic languages. Translate between Uyghur, Turkish, Kazakh, Uzbek, Kyrgyz, Turkmen and English.",
      why: "Turkic languages are close to one another, yet many translation tools handle them poorly and know even less Uyghur. This tool focuses on Turkic languages and tries to keep meaning, tone and cultural nuance.",
      how: "In the text-to-text section, choose the source and target languages and enter your text; the AI returns the translation. The Alphabet and Turkic Peoples pages cover Turkic scripts and peoples.",
      who: "Translators, researchers and students working across Turkic languages, and anyone keeping in touch with friends across the Turkic world.",
      steps: [
        "Open the text-to-text section.",
        "Choose the source and target languages — for example, Uyghur to Kazakh.",
        "Enter your text and get the translation.",
        "Have important translations checked by a native speaker.",
      ],
      faq: [
        {
          question: "Which languages can it translate between?",
          answer:
            "Text can be translated between Uyghur, Turkish, Kazakh, Uzbek, Kyrgyz, Turkmen and English.",
        },
        {
          question: "Does voice translation work?",
          answer:
            "Not yet. The voice-to-voice, voice-to-text and text-to-voice sections are previews; the AI-powered feature is text-to-text translation.",
        },
      ],
    },
    keywords: [
      "ئوغۇز تەرجىمان",
      "تۈركىي تىللار تەرجىمىسى",
      "Oghuz AI",
      "Turkiy til terjime",
      "Turkic language translator",
      "Uyghur Kazakh translation",
    ],
  },
  11: {
    what: "قولاي — ئۇيغۇرچە ۋەزىپە تىزىملىكى ۋە كۈندىلىك پىلان باشلاش بېتى. تونۇشتۇرۇش بېتىدىن qolayapp.idirak.com دىكى ئەپكە كىرىپ، تىزىملىك ۋە ۋەزىپە قۇرۇپ، ۋاقتىنى بېكىتىپ، بۈگۈنكى ئىشلىرىڭىزنى بىر يەردە كۆرەلەيسىز.",
    why: "كۈندىلىك ئىشلارنى ئانا تىلدا، ئاددىي ۋە چىرايلىق شەكىلدە باشقۇرۇش ئۈچۈن ياسالغان. ھېسابات ئېچىش كېرەك ئەمەس؛ ھەممە نەرسە تور كۆرگۈچىڭىزدە ساقلىنىدۇ.",
    how: "تىزىملىك قۇرۇپ، ھەر بىرىگە سىنبەلگە ۋە رەڭ تاللاڭ؛ ۋەزىپىلەرنى سۆرەپ تەرتىپلىيەلەيسىز ياكى باشقا تىزىملىككە يۆتكىيەلەيسىز. ۋاقىتنى «بۈگۈن»، «ئەتە»، «كېيىنكى ھەپتە» دىن تاللاڭ ياكى ۋەزىپىگە بىۋاسىتە يېزىڭ: «ئەتە دوختۇرغا بېرىش» ئۆزلۈكىدىن ئەتىگە ئورۇنلىشىدۇ. «بۈگۈن» كۆرۈنۈشى ھەممە تىزىملىكتىكى بۈگۈنكى ۋە ۋاقتى ئۆتكەن ۋەزىپىلەرنى بىر يەرگە توپلايدۇ. كومپيۇتېردا خاتىرە، سائەت ۋە چاپلاق قوشقىلى بولىدۇ.",
    who: "كۈندىلىك ئىشلىرىنى ئۇيغۇرچە پىلانلىماقچى بولغان ئوقۇغۇچى، ئائىلە ۋە خىزمەتچىلەر.",
    steps: [
      "تونۇشتۇرۇش بېتىدىن ئەپكە كىرىڭ.",
      "يېڭى تىزىملىك قۇرۇپ، ۋەزىپىلەرنى قوشۇڭ.",
      "ۋەزىپىگە ۋاقىت بېكىتىڭ ياكى «ئەتە» دېگەندەك سۆزنى ۋەزىپە بىلەن بىللە يېزىڭ.",
      "«بۈگۈن» كۆرۈنۈشىدە بۈگۈنكى ئىشلارنى تاماملاپ بەلگە قويۇڭ.",
    ],
    faq: [
      {
        question: "ۋەزىپىلىرىم قەيەردە ساقلىنىدۇ؟",
        answer:
          "ھەممىسى تور كۆرگۈچىڭىزدە ساقلىنىدۇ ۋە بەتنى قايتا ئاچسىڭىزمۇ يوقالمايدۇ. تەڭشەكلەردىن JSON زاپاسى ئېلىپ، كېيىن قايتا ئەكىرەلەيسىز.",
      },
      {
        question: "خاتا ئۆچۈرۈۋەتسەم قايتۇرغىلى بولامدۇ؟",
        answer:
          "بولىدۇ. ⌘Z (ياكى Ctrl+Z) بىلەن 25 قەدەمگىچە قايتۇرغىلى بولىدۇ؛ ئۆچۈرگەندىن كېيىن چىققان ئەسكەرتىشتىنمۇ قايتۇرالايسىز.",
      },
    ],
    en: {
      what: "Qolay is a Uyghur-language to-do list and daily planning start page. From its landing page, open the app at qolayapp.idirak.com to create lists and tasks, set due dates and see today's work in one place.",
      why: "It is built for managing everyday tasks simply and beautifully in your mother tongue. No account is needed; everything is stored in your browser.",
      how: "Create lists with their own icon and colour, and drag tasks to reorder them or move them to another list. Pick a date — today, tomorrow, next week — or type it into the task: «ئەتە دوختۇرغا بېرىش» (go to the doctor tomorrow) files itself under tomorrow. The Today view gathers due and overdue tasks from every list. On a computer you can add notes, a clock and stickers around your list.",
      who: "Students, families and workers who want to plan their day in Uyghur.",
      steps: [
        "Open the app from the landing page.",
        "Create a list and add tasks.",
        "Set a due date, or type a word like «ئەتە» (tomorrow) into the task.",
        "Tick off today's work in the Today view.",
      ],
      faq: [
        {
          question: "Where are my tasks stored?",
          answer:
            "Everything is stored in your browser and survives a reload. Take a JSON backup from the settings and import it again later.",
        },
        {
          question: "Can I undo a mistake?",
          answer:
            "Yes. ⌘Z (or Ctrl+Z) undoes up to 25 steps, and an undo prompt appears after anything you delete.",
        },
      ],
    },
    keywords: [
      "ئۇيغۇرچە ۋەزىپە تىزىملىكى",
      "كۈندىلىك پىلان",
      "Uyghur to-do list",
      "Uyghur task planner",
    ],
  },
  12: {
    what: "ئىدراك ئىزدەش بېتى — ئۇيغۇرچە سوئالغا بىۋاسىتە جاۋاب قايتۇرىدىغان AI ئىزدەش سۇپىسى. ئادەتتىكى ئىزدەش ماتورىدىن پەرقلىنىدىغىنى — ئۇلانما تىزىملىكى ئەمەس، خۇلاسىلەنگەن جاۋاب بېرىدۇ.",
    why: "ئۇيغۇرچە سوئالنى Google غا يازغاندا نەتىجىنىڭ كۆپىنچىسى باشقا تىلدا چىقىدۇ ياكى پۈتۈنلەي چىقمايدۇ. ئۇيغۇرچىنى مەركەز قىلغان ئىزدەش بۇ مەسىلىنى ھەل قىلىشقا ئۇرۇنىدۇ.",
    how: "سوئالىڭىزنى تولۇق جۈملە قىلىپ يېزىڭ — «ئۇيغۇر تىلىنىڭ تارىخى قانداق؟» دېگەندەك. قىسقا ئاچقۇچلۇق سۆزدىن كۆرە تولۇق سوئال ياخشىراق نەتىجە بېرىدۇ.",
    who: "ئۇيغۇرچە مەنبە ئىزدەۋاتقان ئوقۇغۇچىلار، ئوقۇتقۇچىلار ۋە تەتقىقاتچىلار.",
    steps: [
      "سوئالىڭىزنى قىسقا ئاچقۇچلۇق سۆز ئەمەس، تولۇق جۈملە قىلىپ يېزىڭ.",
      "خۇلاسىلەنگەن جاۋابنى ئوقۇڭ.",
      "مۇھىم ئۇچۇرنى ئەسلى مەنبە بىلەن سېلىشتۇرۇپ تەكشۈرۈڭ.",
    ],
    faq: [
      {
        question: "AI ئىزدەش بىلەن ئادەتتىكى ئىزدەشنىڭ پەرقى نېمە؟",
        answer:
          "ئادەتتىكى ئىزدەش ماتورى سىزگە ئۇلانما تىزىملىكى بېرىدۇ ۋە ئوقۇشنى ئۆزىڭىزگە قالدۇرىدۇ. AI ئىزدەش بىر نەچچە مەنبەنى ئوقۇپ، خۇلاسىلەنگەن جاۋابنى بىۋاسىتە يازىدۇ. تېزرەك، ئەمما جاۋابنى مەنبە بىلەن سېلىشتۇرۇپ تەكشۈرۈش زۆرۈر.",
      },
    ],
    en: {
      what: "Idirak search is an AI search platform that answers questions in Uyghur directly. Unlike an ordinary search engine, it gives a summarized answer instead of a list of links.",
      why: "When you type a Uyghur question into Google, most results come back in other languages or not at all. A search built around Uyghur tries to solve that.",
      how: "Write your question as a full sentence — for example, “What is the history of the Uyghur language?” A full question gives better results than a few keywords.",
      who: "Students, teachers and researchers looking for Uyghur sources.",
      steps: [
        "Write your question as a full sentence rather than a few keywords.",
        "Read the summarized answer.",
        "Check important information against the original source.",
      ],
      faq: [
        {
          question: "How is AI search different from ordinary search?",
          answer:
            "An ordinary search engine gives you a list of links and leaves the reading to you. AI search reads several sources and writes a summarized answer directly. It is faster, but you still need to check the answer against the sources.",
        },
      ],
    },
    keywords: [
      "ئۇيغۇرچە ئىزدەش",
      "AI ئىزدەش",
      "ئىدراك ئىزدەش",
      "Uyghurche izdesh",
      "Uyghur AI search",
      "Uyghur search engine",
    ],
  },
  13: {
    what: "ئۇيغۇر سۈنئىي ئەقىل بېتى (Idirak AI) — ئۇيغۇرچە سۈنئىي ئىدراك قوراللىرىنى بىر يەرگە جەم قىلغان خىزمەت سۇپىسى. خەت تونۇش (OCR)، ئاۋازنى خەتكە ئايلاندۇرۇش، تېكىستنى ئاۋازغا ئايلاندۇرۇش ۋە ئىملا تەكشۈرۈشنى شۇ يەردىن باشلىيالايسىز.",
    why: "ئۇيغۇرچە سۈنئىي ئىدراك قوراللىرى ئايرىم-ئايرىم بېكەتلەرگە تارقالغان. بۇ سۇپا ئۇلارنى «رەسىمدىن خەت چىقىرىش» ياكى «ئاۋازنى خەتكە ئايلاندۇرۇش» دېگەندەك ۋەزىپىلەر بويىچە تىزىپ، كېرەكلىك قورالنى تېز تېپىشقا ياردەم بېرىدۇ.",
    how: "باش بەتتىكى «نېمە ئىش قىلماقچىسىز؟» دېگەن يەردىن ۋەزىپىنى تاللاڭ ياكى ⌘K / Ctrl+K بىلەن قورال ئىزدەڭ. خەت تونۇش، ئاۋازنى خەتكە ئايلاندۇرۇش، تېكىستنى ئاۋازغا ئايلاندۇرۇش ۋە ئىملا قوراللىرى ئۆز ئەپىدە ئېچىلىدۇ؛ ھەر بىر قورالنىڭ بېتى نەتىجىنى داۋاملىق بىر تەرەپ قىلىدىغان كېيىنكى قوراللارنىمۇ كۆرسىتىدۇ.",
    who: "ئۇيغۇرچە ھۆججەت، ئاۋاز ۋە تېكىست بىلەن ئىشلەيدىغان ئوقۇغۇچى، ئوقۇتقۇچى، مۇخبىر ۋە تەتقىقاتچىلار.",
    steps: [
      "باش بەتتىن ۋەزىپىنى تاللاڭ — مەسىلەن، «رەسىمدىن خەت چىقىرىش» ياكى «ئاۋازنى خەتكە ئايلاندۇرۇش».",
      "قورال بېتىدىكى «ئەپنى ئېچىش» نى بېسىڭ.",
      "رەسىم ياكى ئاۋاز يۈكلەڭ، ياكى تېكىست كىرگۈزۈڭ.",
      "نەتىجىنى ئىملا تەكشۈرۈش ياكى ئاۋازغا ئايلاندۇرۇش قاتارلىق كېيىنكى قورال بىلەن داۋاملاشتۇرۇڭ.",
    ],
    faq: [
      {
        question: "قايسى قوراللار ھازىر ئىشلەيدۇ؟",
        answer:
          "خەت تونۇش، ئاۋازنى خەتكە ئايلاندۇرۇش، تېكىستنى ئاۋازغا ئايلاندۇرۇش ۋە ئىملا ئىشلەيدۇ، ھەر بىرى ئۆز ئەپىدە ئېچىلىدۇ. سۈنئىي ئىدراك سۆھبىتى، تەرجىمە ۋە لۇغەت «پات يېقىندا» دەپ بەلگىلەنگەن.",
      },
      {
        question: "قورالنى قانداق تېز تاپىمەن؟",
        answer:
          "⌘K ياكى Ctrl+K نى بېسىپ قورال ئىزدەش كۆزنىكىنى ئېچىڭ، ئاندىن قىلماقچى بولغان ئىشنى ئۇيغۇرچە ياكى ئىنگلىزچە يېزىڭ.",
      },
    ],
    en: {
      what: "Idrak AI (Idirak AI) is a workspace that brings Uyghur AI tools together. Start OCR, speech-to-text, text-to-speech and spell-checking from one place.",
      why: "Uyghur AI tools are spread across separate sites. This workspace lists them by task, such as \"extract text from an image\" or \"convert speech to text\", so you can find the right one quickly.",
      how: "Choose a task on the home page, or press ⌘K / Ctrl+K to search for a tool. OCR, speech-to-text, text-to-speech and spell-check open in their own apps, and each tool's page also suggests the next tools for working on the result.",
      who: "Students, teachers, journalists and researchers who work with Uyghur documents, audio and text.",
      steps: [
        "Choose a task on the home page — for example, extract text from an image or convert speech to text.",
        "Press Open app on the tool's page.",
        "Upload an image or audio file, or enter text.",
        "Carry on with the next tool, such as spell-check or text-to-speech.",
      ],
      faq: [
        {
          question: "Which tools work right now?",
          answer:
            "OCR, speech-to-text, text-to-speech and spell-check work, each opening in its own app. AI chat, translation and the dictionary are marked as coming soon.",
        },
        {
          question: "How do I find a tool quickly?",
          answer:
            "Press ⌘K or Ctrl+K to open tool search, then type what you want to do in Uyghur or English.",
        },
      ],
    },
    keywords: [
      "ئۇيغۇرچە سۈنئىي ئىدراك قوراللىرى",
      "ئۇيغۇرچە خەت تونۇش",
      "Uyghur AI tools",
      "Uyghur OCR",
      "Idirak AI",
    ],
  },
  15: {
    what: "ئۇيغۇر ئالىم (شەخىسلەر ئارخىپى) — ئۇيغۇر ئالىملىرى، شائىرلىرى، تارىخچىلىرى ۋە مائارىپچىلىرىنىڭ يۇقىرى ئېنىقلىقتىكى رەسىملىرى ۋە تەرجىمىھالى. مەھمۇد كاشىغەرى، يۈسۈپ خاس ھاجىپ، ئەلشىر نەۋايى، ئابدۇخالىق ئۇيغۇر ۋە ئابدۇرېھىم ئۆتكۈر قاتارلىق 16 شەخس بار.",
    why: "ئۇيغۇر ئالىم ۋە شائىرلىرى ھەققىدىكى ئىشەنچلىك ئۇچۇر ۋە سۈپەتلىك رەسىملەر تارقاق. بۇ ئارخىپ ئۇلارنى دەۋر بويىچە بىر يەرگە توپلاپ، ئوقۇش، دەرس تەييارلاش ۋە تەتقىقاتقا قولايلىق يارىتىدۇ.",
    how: "شەخسلەرنى قاراخانىيلار دەۋرى، چاغاتاي دەۋرى، يېقىنقى زامان ۋە ھازىرقى زامان بويىچە كۆرۈڭ ياكى ئىسمى بىلەن ئىزدەڭ. ھەر بىر شەخسنىڭ بېتىدە ئۇيغۇرچە تەرجىمىھالى، ئىنگلىزچە قىسقىچە بايانى ۋە مۇناسىۋەتلىك شەخسلەر بار؛ تارىخ سىزىقى ۋە رەسىم كۆرگەزمىسىمۇ بار.",
    who: "ئۇيغۇر ئەدەبىياتى ۋە تارىخىغا قىزىققانلار، ئوقۇغۇچى، ئوقۇتقۇچى ۋە تەتقىقاتچىلار.",
    steps: [
      "شەخسلەرنى دەۋر بويىچە كۆرۈڭ ياكى ئىسمى بىلەن ئىزدەڭ.",
      "بىر شەخسنى تاللاپ تەرجىمىھالىنى ئوقۇڭ.",
      "تارىخ سىزىقىدىن شەخسلەرنىڭ قايسى دەۋردە ياشىغانلىقىنى كۆرۈڭ.",
      "رەسىمنى يۇقىرى ئېنىقلىقتا چۈشۈرۈڭ ياكى بەتنى ساقلاپ قويۇڭ.",
    ],
    faq: [
      {
        question: "رەسىملەرنى ئىشلەتسەم بولامدۇ؟",
        answer:
          "رەسىملەر مائارىپ، تەتقىقات ۋە مەدەنىيەت خاتىرىسى ئۈچۈن تەمىنلەنگەن. ئىشلەتكەندە Uyghur Scholars Archive نى مەنبە سۈپىتىدە كۆرسىتىڭ ۋە مۇمكىن بولسا مۇناسىۋەتلىك تەرجىمىھالغا ئۇلانما بېرىڭ.",
      },
      {
        question: "ئارخىپتا قايسى دەۋرلەر بار؟",
        answer:
          "قاراخانىيلار دەۋرى (9–13-ئەسىرلەر)، چاغاتاي دەۋرى (14–18-ئەسىرلەر)، يېقىنقى زامان (19-ئەسىردىن 1949-يىلىغىچە) ۋە ھازىرقى زامان (1949-يىلىدىن ھازىرغىچە).",
      },
    ],
    en: {
      what: "Uyghur Scholar (Uyghur Scholars Archive) offers high-resolution portraits and biographies of Uyghur scholars, poets, historians and educators. Its 16 figures include Mehmud Kashgari, Yusup Xas Hajip, Alisher Navai, Abduxaliq Uyghur and Abduréhim Ötkür.",
      why: "Reliable information and good portraits of Uyghur scholars and poets are scattered. The archive brings them together by era, making reading, lesson planning and research easier.",
      how: "Browse the figures by era — Karakhanid, Chaghatay, modern and contemporary — or search by name. Each page has a Uyghur biography, an English summary and related figures; there is also a timeline and a portrait gallery.",
      who: "Anyone interested in Uyghur literature and history, students, teachers and researchers.",
      steps: [
        "Browse the figures by era, or search by name.",
        "Choose a figure and read the biography.",
        "Use the timeline to see when each figure lived.",
        "Download the portrait in high resolution, or bookmark the page.",
      ],
      faq: [
        {
          question: "Can I use the portraits?",
          answer:
            "The portraits are offered for education, research and cultural memory. When you reuse one, credit the Uyghur Scholars Archive and, where possible, link to the relevant biography.",
        },
        {
          question: "Which eras does the archive cover?",
          answer:
            "The Karakhanid era (9th–13th centuries), the Chaghatay era (14th–18th centuries), the modern era (19th century to 1949) and the contemporary era (1949 to the present).",
        },
      ],
    },
    keywords: [
      "ئۇيغۇر ئالىملىرى",
      "ئۇيغۇر شائىرلىرى",
      "Uyghur alimliri",
      "Uyghur scholars",
      "Uyghur poets",
    ],
  },
  18: {
    what: "تىلىم — ئانا تىلنى ئۆزى بىلىدىغان تىل ئارقىلىق ئۆگىنىدىغان ئۇيغۇر تىلى ئۆگىنىش سۇپىسى. تۈركچە، ياپونچە ياكى ئىنگلىزچە بىلىدىغانلار ئۇيغۇرچىنى دەرس، ئېلىپبە كارتىلىرى، سىناق ۋە ئويۇنلار ئارقىلىق ئۆگىنەلەيدۇ.",
    why: "چەتئەلدە چوڭ بولغان ئۇيغۇر بالىلىرى ئانا تىلىنى كۆپىنچە ئىككىنچى تىل سۈپىتىدە ئۆگىنىدۇ. ئۇلارغا ئۇيغۇرچىنى ئۆزلىرى ياخشى بىلىدىغان تىل ئارقىلىق چۈشەندۈرۈش ئۆگىنىشنى ئاسانلاشتۇرىدۇ.",
    how: "ھېساباتىڭىزغا كىرىپ، بىلىدىغان تىلىڭىزنىڭ دەرسىنى تاللاڭ؛ دەرسلەر بۆلەكلەرگە ئايرىلغان بولۇپ، ھەر بىرىدە تاللاش سوئاللىرى بار. «ئېلىپبە» بېتىدە ھەر بىر ھەرپنىڭ باش، ئوتتۇرا، ئاياغ ۋە يالغۇز شەكلى مىسال سۆز بىلەن كۆرسىتىلىدۇ. سىناق، ئويۇن ۋە يېزىش مەشىقىمۇ بار.",
    who: "چەتئەلدىكى ئۇيغۇر بالىلىرى ۋە ئاتا-ئانىلار، شۇنداقلا ئۇيغۇرچە ئۆگەنمەكچى بولغان باشقا تىللىق ئۆگەنگۈچىلەر.",
    steps: [
      "ھېساباتىڭىزغا كىرىڭ.",
      "بىلىدىغان تىلىڭىزنىڭ دەرسىنى تاللاڭ — تۈركچە، ياپونچە ياكى ئىنگلىزچە.",
      "«ئېلىپبە» بېتىدە ھەرپلەر ۋە ئۇلارنىڭ شەكىللىرىنى ئۆگىنىڭ.",
      "دەرسلەرنى تاماملاپ، سىناق ۋە ئويۇنلار بىلەن تەكرارلاڭ.",
    ],
    faq: [
      {
        question: "تىلىم تولۇق تەييار بولدىمۇ؟",
        answer:
          "تېخى تەييارلىنىۋاتىدۇ، دەرسلەر ئاستا-ئاستا قوشۇلىۋاتىدۇ. ئېلىپبە بېتى ۋە تۇنجى دەرسلەرنى ھازىرلا ئىشلەتكىلى بولىدۇ.",
      },
      {
        question: "ھېسابات كېرەكمۇ؟",
        answer:
          "كېرەك. باش بەتتىن باشقا بەتلەرنى ئىشلىتىش ئۈچۈن ھېساباتقا كىرىسىز؛ ئۆگىنىش ئىلگىرىلىشىڭىز ھېساباتىڭىزدا ساقلىنىدۇ.",
      },
    ],
    en: {
      what: "Tilim is a platform for learning Uyghur, your mother tongue, through a language you already know. Speakers of Turkish, Japanese or English can learn Uyghur through lessons, alphabet cards, quizzes and games.",
      why: "Uyghur children who grow up abroad often learn their mother tongue as a second language. Explaining Uyghur through the language they know best makes learning easier.",
      how: "Sign in and choose the course for the language you know; lessons are grouped into units, each with multiple-choice questions. The Alphabet page shows every letter's initial, medial, final and isolated forms with an example word. There are also quizzes, games and writing practice.",
      who: "Uyghur children abroad and their parents, and learners of other backgrounds who want to learn Uyghur.",
      steps: [
        "Sign in to your account.",
        "Choose the course for the language you know — Turkish, Japanese or English.",
        "Learn the letters and their forms on the Alphabet page.",
        "Complete the lessons, then review with quizzes and games.",
      ],
      faq: [
        {
          question: "Is Tilim finished?",
          answer:
            "It is still being built, and lessons are being added gradually. The Alphabet page and the first lessons are ready to use now.",
        },
        {
          question: "Do I need an account?",
          answer:
            "Yes. You sign in to use anything beyond the home page, and your progress is saved to your account.",
        },
      ],
    },
    keywords: [
      "تىلىم",
      "ئۇيغۇر تىلى ئۆگىنىش",
      "Tilim",
      "learn Uyghur online",
      "Uyghur for kids abroad",
    ],
  },
  19: {
    what: "چۆچەكلەر خەزىنىسى (چۆچەك) — بالىلار ئۈچۈن ئۇيغۇر خەلق چۆچەكلىرى ۋە ھېكايىلەر توپلىمى. چۆچەكلەرنى خەلق چۆچەكلىرى، ئەپەندى ھېكايىلىرى، ھايۋانلار ۋە ئۇخلاش ئالدىدا قاتارلىق تۈرلەر ۋە ياش بويىچە تاللاپ ئوقۇيالايسىز؛ سۈنئىي ئىدراك بىلەن يېڭى چۆچەك يازىدىغان قورالىمۇ بار.",
    why: "چۆچەك ئاڭلاش ۋە ئوقۇش بالىلارنىڭ ئانا تىلىنى بېيىتىدۇ ۋە مەدەنىيىتىمىزنى ئەۋلادتىن ئەۋلادقا يەتكۈزىدۇ. خەلق چۆچەكلىرىنى بىر يەرگە توپلاش ئاتا-ئانىلارنىڭ كەچتە ئوقۇپ بېرىشىنى ئاسانلاشتۇرىدۇ.",
    how: "چۆچەكلەر بېتىدە تۈر ياكى ياش بويىچە چۆچەك تاللاپ ئوقۇڭ؛ ياقتۇرغان چۆچەككە باھا بېرىپ ئىنكاس قالدۇرالايسىز. باش بەتتىكى چۆچەك يازغۇچتا ھېكايە تۈرى ۋە پېرسوناژلارنى تاللاپ، سۈنئىي ئىدراك ئارقىلىق يېڭى چۆچەك يازدۇرالايسىز؛ بۇنىڭ ئۈچۈن ئۆزىڭىزنىڭ OpenAI، xAI ياكى Anthropic API ئاچقۇچى كېرەك.",
    who: "بالىلار، ئاتا-ئانىلار، ئوقۇتقۇچىلار ۋە ئۇيغۇرچە چۆچەك يېزىشقا قىزىققانلار.",
    steps: [
      "چۆچەكلەر بېتىدىن تۈر ياكى ياش بويىچە بىر چۆچەك تاللاڭ.",
      "چۆچەكنى ئوقۇپ، ياقتۇرسىڭىز باھا بېرىڭ.",
      "يېڭى چۆچەك يازدۇرماقچى بولسىڭىز، باش بەتتىكى چۆچەك يازغۇچتا ھېكايە تۈرى ۋە پېرسوناژلارنى تاللاڭ.",
      "يېزىلغان چۆچەكنى ساقلاڭ، چۈشۈرۈڭ ياكى بېسىپ چىقىرىڭ.",
    ],
    faq: [
      {
        question: "سۈنئىي ئىدراك چۆچەك يازغۇچ ھەقسىزمۇ؟",
        answer:
          "قورالنىڭ ئۆزى ھەقسىز، ئەمما ئۇ ئۆزىڭىزنىڭ OpenAI، xAI ياكى Anthropic API ئاچقۇچى بىلەن ئىشلەيدۇ، يېزىش ھەققىنى شۇ مۇلازىمەت ھېسابلايدۇ. ئاچقۇچىڭىز پەقەت تور كۆرگۈچىڭىزدە ساقلىنىدۇ.",
      },
      {
        question: "يازدۇرغان چۆچەكلىرىم ۋە ئىنكاسلىرىم قەيەردە ساقلىنىدۇ؟",
        answer:
          "ساقلانغان چۆچەكلەر، باھا ۋە ئىنكاسلار تور كۆرگۈچىڭىزنىڭ ئۆزىدە ساقلىنىدۇ، شۇڭا باشقىلارغا كۆرۈنمەيدۇ.",
      },
    ],
    en: {
      what: "Fairy Tale Treasury (Chöchek) is a collection of Uyghur folk tales and stories for children. Pick tales by category — such as folk tales, Ependi stories, animals and bedtime — or by age, and there is also an AI tool for writing new tales.",
      why: "Hearing and reading tales enriches children's mother tongue and carries the culture from one generation to the next. Having the folk tales in one place makes bedtime reading easier for parents.",
      how: "On the stories page, choose a tale by category or age and read it; you can rate the tales you like and leave a comment. In the tale writer on the home page, choose a story type and characters and let AI write a new tale — this needs your own OpenAI, xAI or Anthropic API key.",
      who: "Children, parents, teachers and anyone interested in writing tales in Uyghur.",
      steps: [
        "Choose a tale by category or age on the stories page.",
        "Read the tale and rate it if you like it.",
        "To have a new tale written, choose a story type and characters in the tale writer on the home page.",
        "Save, download or print the tale that was written.",
      ],
      faq: [
        {
          question: "Is the AI tale writer free?",
          answer:
            "The tool itself is free, but it runs on your own OpenAI, xAI or Anthropic API key, and that service charges for the writing. Your key is stored only in your browser.",
        },
        {
          question: "Where are my tales and comments stored?",
          answer:
            "Saved tales, ratings and comments are kept in your own browser, so other people don't see them.",
        },
      ],
    },
    keywords: [
      "ئۇيغۇر چۆچەكلىرى",
      "بالىلار چۆچىكى",
      "Uyghur chöchekliri",
      "Uyghur folk tales",
      "Uyghur stories for kids",
    ],
  },
  21: {
    what: "كىرىم-چىقىم باشقۇرۇش (مالىيە) — كىرىم، چىقىم ۋە ئايلىق بۇدجېتىڭىزنى ئۇيغۇرچە خاتىرىلەپ نازارەت قىلىدىغان شەخسىي مالىيە قورالى. پۈتۈن كۆرۈنمە يۈزى ئوڭدىن سولغا ئوقۇلىدىغان قىلىپ لايىھەلەنگەن.",
    why: "پۇلنىڭ قەيەرگە كېتىۋاتقانلىقىنى بىلمىسە، تېجەش ۋە پىلان تۈزۈش تەس. ئانا تىلدا خاتىرىلەش بۇنى ھەر كۈنلۈك ئادەتكە ئايلاندۇرۇشنى ئاسانلاشتۇرىدۇ.",
    how: "ھېساباتىڭىزغا كىرىپ، كىرىم ۋە چىقىملىرىڭىزنى خاتىرىلەڭ؛ ئىش ھەققىدەك قايتىلىنىدىغان تۈرلەرنى بىر قېتىملا بەلگىلىسىڭىز بولىدۇ. ئۆي، يېمەكلىك، قاتناش قاتارلىق تۈرلەر بويىچە ئايلىق بۇدجېت بېكىتىڭ. كۆرسەتكۈچ تاختىسى ئالتە ئايلىق كىرىم-چىقىم يۆنىلىشى، تېجەش نىسبىتى ۋە بۇدجېتنىڭ ئىشلىتىلىشىنى كۆرسىتىدۇ.",
    who: "ئائىلە ياكى شەخسىي چىقىمىنى تىزگىنلىمەكچى بولغان، تېجەش نىشانى بار ئوقۇغۇچى، خىزمەتچى ۋە ئائىلىلەر.",
    steps: [
      "تىزىملىتىپ ھېساباتىڭىزغا كىرىڭ، تەڭشەكلەردىن پۇل بىرلىكىنى تاللاڭ.",
      "كىرىم ۋە چىقىملىرىڭىزنى تۈرى بىلەن خاتىرىلەڭ.",
      "ھەر بىر تۈر ئۈچۈن ئايلىق بۇدجېت بېكىتىڭ.",
      "كۆرسەتكۈچ تاختىسىدىن ئايلىق ئەھۋالىڭىزنى كۆرۈڭ، خاتىرىلەرنى CSV ھۆججىتى قىلىپ چىقىرىڭ.",
    ],
    faq: [
      {
        question: "قايسى پۇل بىرلىكلىرىنى ئىشلەتكىلى بولىدۇ؟",
        answer:
          "خىتاي يۈەنى، ئامېرىكا دوللىرى، ياۋرو، تۈرك لىراسى، ياپون يېنى، نورۋېگىيە كرونى، قازاقىستان تەڭگىسى ۋە كورېيە ۋونى. پۇل بىرلىكىنى تەڭشەكلەردىن ئۆزگەرتەلەيسىز.",
      },
      {
        question: "مالىيە خاتىرىلىرىم قەيەردە ساقلىنىدۇ؟",
        answer:
          "خاتىرىلىرىڭىز ھېساباتىڭىزغا ئايرىلىپ، مۇشۇ تور كۆرگۈچنىڭ ئۆزىدە ساقلىنىدۇ. ئۇلار باشقا ئۈسكۈنىگە ئۆزلۈكىدىن ماسلاشمايدۇ، تور كۆرگۈچ سانلىق مەلۇماتىنى تازىلىسىڭىز ئۆچۈپ كېتىدۇ؛ شۇڭا مۇھىم خاتىرىلەرنى CSV قىلىپ چىقىرىپ قويۇڭ.",
      },
    ],
    en: {
      what: "Budget Manager (Maliye) is a personal finance tool for recording and tracking your income, expenses and monthly budgets in Uyghur. The whole interface is designed to read right to left.",
      why: "Saving and planning are hard when you don't know where the money goes. Recording it in your own language makes it easier to turn into a daily habit.",
      how: "Sign in and record your income and expenses; set up recurring items such as a salary once. Set monthly budgets by category, such as housing, food and transport. The dashboard shows six months of cash flow, your savings rate and how much of each budget you have used.",
      who: "Students, workers and families who want to control household or personal spending and have savings goals.",
      steps: [
        "Sign up, sign in and choose your currency in Settings.",
        "Record your income and expenses with a category.",
        "Set a monthly budget for each category.",
        "Check your month on the dashboard, and export your records as a CSV file.",
      ],
      faq: [
        {
          question: "Which currencies can I use?",
          answer:
            "Chinese yuan, US dollar, euro, Turkish lira, Japanese yen, Norwegian krone, Kazakhstani tenge and Korean won. You can change the currency in Settings.",
        },
        {
          question: "Where are my finance records stored?",
          answer:
            "In this browser, kept separate for each account. They don't sync to other devices, and clearing the browser's site data erases them, so export important records to CSV.",
        },
      ],
    },
    keywords: [
      "كىرىم-چىقىم باشقۇرۇش",
      "ئۇيغۇرچە بۇدجېت",
      "Uyghurche budjet",
      "Uyghur budget app",
    ],
  },
  22: {
    what: "رەسىمگەر — رەسىم فورماتىنى ئالماشتۇرىدىغان، چوڭلۇقىنى ئۆزگەرتىدىغان ۋە پىرىسلايدىغان ھەقسىز قورال. رەسىملەرنى WebP، AVIF، PNG، JPG، TIFF ۋە GIF فورماتلىرى ئارىسىدا تۈركۈملەپ ئالماشتۇرالايسىز.",
    why: "تور بەت، ئىجتىمائىي تاراتقۇ ياكى بېسىپ چىقىرىش ئۈچۈن ھەر خىل فورمات ۋە چوڭلۇق كېرەك بولىدۇ. رەسىمگەر بۇلارنى بىر يەردە، ئۇيغۇرچە كۆرۈنمە يۈزدە ھەل قىلىدۇ؛ يۈكلەنگەن رەسىملەر مۇلازىمېتىرغا ساقلانمايدۇ.",
    how: "رەسىملەرنى سۆرەپ تاشلاڭ، تاللاڭ، چاپلاش تاختىسىدىن Ctrl/Cmd+V بىلەن چاپلاڭ ياكى تور ئادرېسىنى كىرگۈزۈڭ. نىشان فورمات، سۈپەت، چوڭلۇق ۋە ئايلاندۇرۇشنى تەڭشەڭ ياكى تور، ئىجتىمائىي تاراتقۇ، كىچىك رەسىم، بېسىش، ئارخىپ ۋە ئەڭ كىچىك دېگەن ئالتە تەييار تەڭشەكنىڭ بىرىنى تاللاڭ. نەتىجىنى بىر-بىرلەپ، ZIP ياكى بىرلا PDF ھۆججىتى قىلىپ چۈشۈرەلەيسىز.",
    who: "تور بەت ياسىغۇچىلار، لايىھەلىگۈچىلەر، ئوقۇتقۇچىلار ۋە رەسىم ھۆججىتىنى كىچىكلىتىش ياكى فورماتىنى ئۆزگەرتىشكە ئېھتىياجلىق ھەر قانداق كىشى.",
    steps: [
      "رەسىملەرنى سۆرەپ تاشلاڭ، تاللاڭ ياكى چاپلاڭ.",
      "نىشان فورماتنى تاللاڭ ياكى تەييار تەڭشەكلەرنىڭ بىرىنى ئىشلىتىڭ.",
      "زۆرۈر بولسا سۈپەت، چوڭلۇق ۋە ئايلاندۇرۇشنى تەڭشەڭ.",
      "ئالماشتۇرۇلغان رەسىملەرنى ئايرىم، ZIP ياكى PDF قىلىپ چۈشۈرۈڭ.",
    ],
    faq: [
      {
        question: "رەسىملىرىم ساقلىنىپ قالامدۇ؟",
        answer:
          "ياق. يۈكلەنگەن رەسىملەر ئالماشتۇرۇش جەريانىدا پەقەت ئەسلەكتە تۇرىدۇ، دىسكىغا يېزىلمايدۇ. EXIF ۋە GPS ئۇچۇرلىرى سۈكۈتتىكى ھالەتتە ئۆچۈرۈلىدۇ، خالىسىڭىز ساقلاپ قالالايسىز.",
      },
      {
        question: "ھۆججەتنىڭ چوڭلۇق چېكى بارمۇ؟",
        answer:
          "ھەر بىر رەسىم ئەڭ كۆپ بولغاندا 25 MB بولۇشى كېرەك. ھەرىكەتلىك GIF ۋە WebP رەسىملەرنىڭ ھەممە كادىرى ساقلىنىدۇ.",
      },
    ],
    en: {
      what: "Resimger is a free tool for converting, resizing and compressing images. Convert batches of images between WebP, AVIF, PNG, JPG, TIFF and GIF.",
      why: "The web, social media and print each need different formats and sizes. Resimger handles them in one place, with a Uyghur interface, and uploaded images are never stored on the server.",
      how: "Drag images in, browse for them, paste from the clipboard with Ctrl/Cmd+V or enter a URL. Set the target format, quality, size and rotation, or pick one of six presets: Web, Social, Thumbnail, Print, Archive and Smallest. Download the results one by one, as a ZIP, or as a single PDF.",
      who: "Web builders, designers, teachers and anyone who needs to shrink an image or change its format.",
      steps: [
        "Drag, browse for or paste your images.",
        "Choose a target format, or use one of the presets.",
        "Adjust quality, size and rotation if you need to.",
        "Download the converted images individually, as a ZIP, or as a PDF.",
      ],
      faq: [
        {
          question: "Are my images kept?",
          answer:
            "No. Uploads are held in memory only while they are converted and are never written to disk. EXIF and GPS data are removed by default, and you can choose to keep them.",
        },
        {
          question: "Is there a file size limit?",
          answer:
            "Each image can be up to 25 MB. Animated GIF and WebP images keep every frame.",
        },
      ],
    },
    keywords: [
      "رەسىم فورمات ئالماشتۇرۇش",
      "رەسىم پىرىسلاش",
      "WebP AVIF converter",
      "Uyghur image converter",
    ],
  },
  23: {
    what: "سالامەت بولۇڭ — BMI ۋە بەل-بوي نىسبىتىنى ھېسابلايدىغان، سۇ ئىچىش، تاماق، ئۇيقۇ ۋە پائالىيەتنى كۈندىلىك خاتىرىلەيدىغان ئۇيغۇرچە ساغلاملىق قورالى. تاماق پىلانى ۋە روھىي ساغلاملىق بۆلىكىمۇ بار.",
    why: "ساغلاملىق قوراللىرىنىڭ كۆپىنچىسى ئۇيغۇرچە ئەمەس. كۈندىلىك ئادەتلىرىڭىزنى ئۆز تىلىڭىزدا خاتىرىلەش بەدىنىڭىزدىكى ئۆزگىرىشلەرگە دىققەت قىلىپ تۇرۇشقا ياردەم بېرىدۇ.",
    how: "بوي، ئېغىرلىق ۋە خالىسىڭىز بەل ئايلانمىسىنى كىرگۈزۈپ، BMI ۋە بەل-بوي نىسبىتىڭىزنى ھېسابلاڭ. ھېسابات ئېچىپ، كۈندىلىك نازارەت بېتىدە سۇ، تاماق، ئۇيقۇ ۋە پائالىيەتنى خاتىرىلەڭ. روھىي ساغلاملىق بۆلىكىدە كەيپىيات خاتىرىسى، نەپەس ئېلىش مەشىقى ۋە قىسقا بېسىم باھالاش سوئالنامىسى بار.",
    who: "ئېغىرلىقىنى باشقۇرماقچى، ساغلام ئادەت يېتىلدۈرمەكچى ياكى كۈندىلىك ساغلاملىقىنى خاتىرىلىمەكچى بولغانلار.",
    steps: [
      "بوي ۋە ئېغىرلىقىڭىزنى كىرگۈزۈپ BMI نى ھېسابلاڭ؛ بەل ئايلانمىسىنى قوشسىڭىز، بەل-بوي نىسبىتىمۇ چىقىدۇ.",
      "ھېسابات ئېچىپ كونترول تاختىسىغا كىرىڭ.",
      "كۈندىلىك نازارەت بېتىدە سۇ، تاماق، ئۇيقۇ ۋە پائالىيەتنى خاتىرىلەڭ.",
      "تاماق پىلانى بېتىدە ھەپتىلىك پىلان تۈزۈڭ، روھىي ساغلاملىق بېتىدە نەپەس ئېلىش مەشىقى قىلىڭ.",
    ],
    faq: [
      {
        question: "BMI نەتىجىسى دوختۇر تەكشۈرۈشىنىڭ ئورنىنى باسالامدۇ؟",
        answer:
          "باسالمايدۇ. BMI مۇسكۇل بىلەن ياغنى پەرقلەندۈرەلمەيدۇ، شۇڭا ئۇ پەقەت ئومۇمىي كۆرسەتكۈچ. ساغلاملىقىڭىزدىن ئەنسىرىسىڭىز دوختۇرغا كۆرۈنۈڭ.",
      },
      {
        question: "خاتىرىلىرىم قەيەردە ساقلىنىدۇ؟",
        answer:
          "ھېساباتىڭىز ۋە خاتىرىلىرىڭىز مۇشۇ تور كۆرگۈچنىڭ ئۆزىدە ساقلىنىدۇ، مۇلازىمېتىرغا يوللانمايدۇ. شۇڭا باشقا ئۈسكۈنىدە كۆرۈنمەيدۇ.",
      },
    ],
    en: {
      what: "Stay Healthy is a Uyghur health tool that calculates your BMI and waist-to-height ratio and keeps a daily log of water, meals, sleep and activity. It also has a meal planner and a mental health section.",
      why: "Most health tools are not in Uyghur. Logging your daily habits in your own language helps you keep an eye on changes in your body.",
      how: "Enter your height, weight and, if you like, your waist measurement to calculate your BMI and waist-to-height ratio. Create an account and log water, meals, sleep and activity on the daily tracker. The mental health section has a mood log, breathing exercises and a short stress questionnaire.",
      who: "Anyone who wants to manage their weight, build healthy habits or keep a daily health log.",
      steps: [
        "Enter your height and weight to calculate your BMI; add your waist measurement to get the waist-to-height ratio too.",
        "Create an account and open the dashboard.",
        "Log water, meals, sleep and activity on the daily tracker.",
        "Plan your week on the meal planner, and try a breathing exercise in the mental health section.",
      ],
      faq: [
        {
          question: "Can a BMI result replace a check-up with a doctor?",
          answer:
            "No. BMI can't tell muscle from fat, so it is only a general indicator. If you are worried about your health, see a doctor.",
        },
        {
          question: "Where are my records stored?",
          answer:
            "Your account and records are kept in this browser and are not sent to a server, so they don't appear on other devices.",
        },
      ],
    },
    keywords: [
      "سالامەت بولۇڭ",
      "BMI ھېسابلاش",
      "Uyghurche BMI",
      "Uyghur health tracker",
    ],
  },
  24: {
    what: "پروگرامما تىلى (ئۇيغۇرچە پروگراممىلاش) — پروگراممىلاشنى ئۇيغۇرچە ئۆگىنىدىغان سۇپا. HTML ۋە CSS، JavaScript ۋە Python دەرسلىرى، كود مەيدانى، مەشىقلەر، Project لار ۋە ئاتالغۇلار لۇغىتى بار.",
    why: "پروگراممىلاش ماتېرىياللىرىنىڭ كۆپىنچىسى ئىنگلىزچە، يېڭى ئۆگەنگۈچى ئاتالغۇلار ۋە خاتالىق ئۇچۇرلىرىدا قىينىلىدۇ. ئانا تىلدا چۈشەندۈرۈلگەن دەرسلەر ئاساسىي ئۇقۇملارنى چۈشىنىشنى ئاسانلاشتۇرىدۇ.",
    how: "«تىللار» ياكى «ئۆگىنىش يوللىرى» دىن باشلاڭ. ھەر بىر دەرستە ئۇيغۇرچە چۈشەندۈرۈش، كود ئۈلگىسى ۋە «ئۆزىڭىزنى سىناڭ» سوئالى بار. كودنى «كود مەيدانى» دا بىۋاسىتە سىناپ، «مەشىقلەر» دە ئۆزىڭىزنى سىنىيالايسىز؛ كۆپ ئۇچرايدىغان خاتالىقلار ۋە تېز قوللانما بەتلىرىمۇ بار.",
    who: "پروگراممىلاشنى نۆلدىن باشلىماقچى بولغان ئوقۇغۇچىلار ۋە ئۇيغۇرچە دەرس تەييارلىماقچى بولغان ئوقۇتقۇچىلار.",
    steps: [
      "«تىللار» دىن ئۆگەنمەكچى بولغان تىلنى تاللاڭ — HTML/CSS، JavaScript ياكى Python.",
      "دەرسلەرنى تەرتىپ بويىچە ئوقۇپ، «ئۆزىڭىزنى سىناڭ» سوئالىغا جاۋاب بېرىڭ.",
      "كود ئۈلگىسىنى «كود مەيدانى» دا ئۆزگەرتىپ ئىجرا قىلىڭ.",
      "«مەشىقلەر» ۋە «Project لار» ئارقىلىق ئۆگەنگەنلىرىڭىزنى قوللىنىڭ.",
    ],
    faq: [
      {
        question: "پروگراممىلاشنى ئەزەلدىن ئۆگەنمىگەن بولسام باشلىيالامدىم؟",
        answer:
          "باشلىيالايسىز. دەرسلەر ئاساستىن باشلىنىدۇ؛ «ئۆگىنىش يوللىرى» قايسى تىلنى قايسى تەرتىپتە ئۆگىنىشنى باشلانغۇچتىن يۇقىرى سەۋىيەگىچە كۆرسىتىدۇ.",
      },
      {
        question: "كود خاتالىقلىرىنى چۈشىنىشكە ياردەم بارمۇ؟",
        answer:
          "بار. «كۆپ ئۇچرايدىغان خاتالىقلار» بېتى دائىم ئۇچرايدىغان خاتالىقلارنى ئۇيغۇرچە چۈشەندۈرىدۇ، «ئاتالغۇلار» بېتى پروگراممىلاش ئاتالغۇلىرىنىڭ مەنىسىنى بېرىدۇ.",
      },
    ],
    en: {
      what: "Programming Languages (Uyghur Programming) is a platform for learning to code in Uyghur. It has lessons in HTML and CSS, JavaScript and Python, a code playground, exercises, projects and a glossary.",
      why: "Most programming material is in English, and newcomers struggle with the terms and error messages. Lessons explained in their mother tongue make the core ideas easier to grasp.",
      how: "Start from Languages or Learning paths. Each lesson has a Uyghur explanation, a code example and a self-test question. Try code directly in the playground and test yourself with exercises; there are also pages on common errors and a quick reference.",
      who: "Students starting to code from scratch, and teachers preparing programming lessons in Uyghur.",
      steps: [
        "Choose a language under Languages — HTML/CSS, JavaScript or Python.",
        "Work through the lessons in order and answer each self-test question.",
        "Edit and run the code examples in the playground.",
        "Apply what you have learned with the exercises and projects.",
      ],
      faq: [
        {
          question: "Can I start if I have never programmed before?",
          answer:
            "Yes. The lessons start from the basics, and the learning paths show which language to learn in which order, from beginner to advanced.",
        },
        {
          question: "Is there help with understanding code errors?",
          answer:
            "Yes. The common errors page explains frequent mistakes in Uyghur, and the glossary gives the meaning of programming terms.",
        },
      ],
    },
    keywords: [
      "ئۇيغۇرچە پروگراممىلاش",
      "پروگرامما ئۆگىنىش",
      "Uyghurche programmilash",
      "learn programming in Uyghur",
    ],
  },
  25: {
    what: "كىرىپتو بازار — شىفىرلىق تەڭگىلەرنىڭ باھاسى ۋە بازار ئەھۋالىنى ئۇيغۇرچە كۆزىتىدىغان قورال. ئۇيغۇرچە، ئىنگلىزچە، خەنزۇچە ۋە تۈركچە ئىشلىتىلىدۇ، ئۇيغۇرچە كرىپتو ئاتالغۇلار لۇغىتىمۇ بار.",
    why: "كرىپتو ھەققىدىكى ئۇچۇرلار كۆپىنچە ئىنگلىزچە، ئاتالغۇلارمۇ يېڭى ئۆگەنگۈچىگە قىيىن. ئانا تىلدا ئۆگىنىش خەتەرلەرنى، بولۇپمۇ ئاچقۇچ ۋە ھەميان بىخەتەرلىكىنى توغرا چۈشىنىشكە ياردەم بېرىدۇ.",
    how: "باش بەتتە چوڭ كرىپتو مۈلۈكلەرنىڭ نۆۋەتتىكى باھاسى، 24 سائەتلىك ئۆزگىرىشى ۋە «قورقۇنچ ۋە ئاچكۆزلۈك كۆرسەتكۈچى» كۆرۈنىدۇ. ئىككىدىن تۆتكىچە مۈلۈكنى سېلىشتۇرالايسىز، باھا ئاگاھلاندۇرۇشى بېكىتەلەيسىز ۋە ئۆز مۈلۈكلىرىڭىزنى خاتىرىلىيەلەيسىز. «كرىپتو ئۆگىنىش» بېتىدە 26 ئاتالغۇلۇق ئۇيغۇرچە لۇغەت ۋە بەش باسقۇچلۇق باشلانغۇچ يول بار.",
    who: "كرىپتو بازىرىنى ئۇيغۇرچە چۈشەنمەكچى بولغان باشلانغۇچىلار ۋە باھانى كۈندە كۆزىتىدىغانلار.",
    steps: [
      "باش بەتتىن مۈلۈكلەرنىڭ باھاسى ۋە ئۆزگىرىشىنى كۆرۈڭ.",
      "بىر مۈلۈكنى چېكىپ، باھا دىئاگراممىسى ۋە تەپسىلاتىنى كۆرۈڭ.",
      "باھا مەلۇم سەۋىيەدىن ئۆرلىسە ياكى چۈشسە ئۇقتۇرىدىغان باھا ئاگاھلاندۇرۇشى بېكىتىڭ.",
      "«كرىپتو ئۆگىنىش» بېتىدىكى لۇغەت ۋە باشلانغۇچ يول ئارقىلىق ئاساسىي ئۇقۇملارنى ئۆگىنىڭ.",
    ],
    faq: [
      {
        question: "بۇ قورال مەبلەغ سېلىش تەۋسىيەسى بېرەمدۇ؟",
        answer:
          "بەرمەيدۇ. كىرىپتو بازار پەقەت باھا ۋە بازار ئۇچۇرىنى كۆرسىتىدۇ، سېتىۋېلىش ياكى سېتىش ئىقتىدارى يوق. كرىپتو باھاسى ناھايىتى تەۋرىنىشچان، قارار چىقىرىشتىن بۇرۇن خەتىرىنى ئوبدان چۈشىنىڭ.",
      },
      {
        question: "مۈلۈك خاتىرەم ۋە ئاگاھلاندۇرۇشلىرىم قەيەردە ساقلىنىدۇ؟",
        answer:
          "ھېسابات ئېچىش ھاجەتسىز؛ مۈلۈك خاتىرىسى، ياقتۇرغانلار ۋە ئاگاھلاندۇرۇشلار مۇشۇ ئۈسكۈنىدىكى تور كۆرگۈچتە ساقلىنىدۇ. باھا ئاگاھلاندۇرۇشى بەت ئوچۇق تۇرغاندا تەكشۈرۈلىدۇ.",
      },
    ],
    en: {
      what: "Crypto Market is a tool for following cryptocurrency prices and market conditions in Uyghur. It works in Uyghur, English, Chinese and Turkish, and includes a glossary of crypto terms in Uyghur.",
      why: "Most crypto information is in English, and the terms are hard for newcomers. Learning in your mother tongue helps you understand the risks properly, especially around keys and wallet security.",
      how: "The home page shows current prices for the largest crypto assets, their 24-hour change and the Fear & Greed Index. You can compare two to four assets, set price alerts and record your own holdings. The Learn page has a 26-term Uyghur glossary and a five-step beginner path.",
      who: "Beginners who want to understand the crypto market in Uyghur, and anyone who follows prices daily.",
      steps: [
        "Check asset prices and their changes on the home page.",
        "Select an asset to see its price chart and details.",
        "Set a price alert that tells you when a price rises above or falls below a level.",
        "Learn the core concepts with the glossary and beginner path on the Learn page.",
      ],
      faq: [
        {
          question: "Does this tool give investment advice?",
          answer:
            "No. Crypto Market only shows price and market information, and you can't buy or sell through it. Crypto prices are very volatile, so understand the risks well before making any decision.",
        },
        {
          question: "Where are my holdings and alerts stored?",
          answer:
            "No account is needed: your holdings, favourites and alerts are kept in the browser on this device. Price alerts are checked while the page is open.",
        },
      ],
    },
    keywords: [
      "كىرىپتو بازار",
      "شىفىرلىق تەڭگە",
      "Uyghurche kripto",
      "Uyghur crypto tracker",
    ],
  },
  26: {
    what: "قولاي كىچىك قوراللار (iDirak Widgets) — تور كۆرگۈچتە ئىشلەيدىغان ئۈستەل يۈزى: كۆزنەكلەر، Dock، Spotlight ئىزدەش ۋە 40 قا يېقىن ئەپچاق. سائەت، ھاۋارايى، ھېسابلىغۇچ، QR كود، Pomodoro، ئادەت خاتىرىسى ۋە ناماز ۋاقتى قاتارلىق ئەپچاقلار بار.",
    why: "كۈندىلىك كىچىك قوراللارنى ئايرىم-ئايرىم بېكەتلەردىن ئىزدىمەي، بىر ئۈستەل يۈزىدە تىزىپ ئىشلىتىش ۋاقىت تېجەيدۇ. ئۇيغۇرچە ئارايۈز ۋە ئەتلەس بېزەكلىك UyghurAI ئۇسلۇبىمۇ بار.",
    how: "ئەپچاقلارنى ئېچىپ، كۆزنەكلەرنى خالىغانچە ئورۇنلاشتۇرۇڭ. تەڭشەكتىن macOS، Windows 11، Linux، Liquid Glass، Crystal ياكى UyghurAI ئۇسلۇبىنى تاللىيالايسىز. بىر نەچچە ئۈستەل يۈزى قۇرۇپ، ھەر بىرىنى ئۇلانما ئارقىلىق ئورتاقلىشالايسىز؛ ئارقا كۆرۈنۈشكە جانلىق 3D بېلىق كۆلچىكىنىمۇ قويغىلى بولىدۇ.",
    who: "كومپيۇتېردا ئىشلەيدىغان ئوقۇغۇچى، خىزمەتچى ۋە ھەر كۈنى كىچىك قوراللارغا ئېھتىياجلىق بولغانلار.",
    steps: [
      "Dock ياكى Launchpad تىن ئەپچاق ئېچىڭ.",
      "كۆزنەكلەرنى سۆرەپ ئورۇنلاشتۇرۇڭ، Spotlight بىلەن تېز ئىزدەڭ.",
      "تەڭشەكتىن ئۈستەل يۈزى ئۇسلۇبى ۋە تىلنى تاللاڭ.",
      "ئۈستەل يۈزىڭىزنى ئورتاقلىشىش ئۇلانمىسى ئارقىلىق باشقىلارغا ئەۋەتىڭ.",
    ],
    faq: [
      {
        question: "ھېسابات كېرەكمۇ؟",
        answer:
          "كېرەك ئەمەس. تەڭشەك ۋە ئەپچاق مەزمۇنلىرى تور كۆرگۈچىڭىزدە ساقلىنىدۇ. ئەپنى قاچىلىۋالسىڭىز، ھېسابلىغۇچ، خاتىرە ۋە سائەت قاتارلىقلار تورسىزمۇ ئىشلەيدۇ.",
      },
      {
        question: "تەييار ئۈستەل يۈزلىرى بارمۇ؟",
        answer:
          "بار. ئۇيغۇرچە ئۆگىنىش، ناماز ۋە قىبلە، بېلىق كۆلچىكى ۋە دىققەت مەركەزلەشتۈرۈش ئۈچۈن تۆت تەييار ئۈستەل يۈزى بار.",
      },
    ],
    en: {
      what: "Qolay Mini Tools (iDirak Widgets) is a desktop that runs in your browser: windows, a Dock, Spotlight search and about 40 widgets, including a clock, weather, calculator, QR codes, a Pomodoro timer, a habit tracker and prayer times.",
      why: "Keeping everyday small tools on one desktop, instead of hunting for them across separate sites, saves time. There is a Uyghur interface and a UyghurAI style trimmed with etles silk.",
      how: "Open widgets and arrange their windows however you like. In Settings choose the macOS, Windows 11, Linux, Liquid Glass, Crystal or UyghurAI style. Create several desktops and share each one with a link; you can even put a living 3D aquarium behind your windows.",
      who: "Students, office workers and anyone who needs small tools every day at the computer.",
      steps: [
        "Open a widget from the Dock or Launchpad.",
        "Drag the windows into place, and use Spotlight to search quickly.",
        "Choose a desktop style and language in Settings.",
        "Send your desktop to others with its share link.",
      ],
      faq: [
        {
          question: "Do I need an account?",
          answer:
            "No. Settings and widget contents are saved in your browser. Once installed, the calculator, notes, clocks and more work offline.",
        },
        {
          question: "Are there ready-made desktops?",
          answer:
            "Yes. There are four: for Uyghur study, prayer and qibla, an aquarium and focused work.",
        },
      ],
    },
    keywords: [
      "ئۇيغۇرچە ئەپچاق",
      "تور ئۈستەل يۈزى",
      "Uyghur desktop widgets",
      "browser desktop",
    ],
  },
  27: {
    what: "تەرجىمە تىللار — ئۇيغۇرچە بىلەن ئىنگلىزچە، خەنزۇچە، ئەرەبچە، تۈركچە، رۇسچە، قازاقچە، قىرغىزچە، پارسچە، ئوردۇچە ۋە ھىندىچە ئارىسىدا ئىككى تەرەپلىمە تەرجىمە قىلىدىغان AI سۇپىسى.",
    why: "ئۇيغۇرچە — تەرجىمە سۈپىتى ئەڭ ئاجىز تىللارنىڭ بىرى، چۈنكى ماشىنا تەرجىمىسىگە كېرەكلىك قوش تىللىق سانلىق مەلۇمات ئاز. شۇڭا ئۇيغۇرچىنى ئالاھىدە قوللايدىغان قورال زۆرۈر.",
    how: "تېكىستنى يېزىڭ ياكى چاپلاڭ، ئاندىن مەنبە ۋە نىشان تىلنى تاللاڭ؛ مەنبە تىلنى ئاپتوماتىك بايقاتسىڭىزمۇ بولىدۇ. رەسىم ياكى PDF يۈكلەپ ئىچىدىكى تېكىستنى تەرجىمە قىلدۇرالايسىز، تور كۆرگۈچىڭىز قوللىسا مىكروفون بىلەن سۆزلەپ كىرگۈزەلەيسىز. ئۇزۇن ماقالىنى ئابزاس بويىچە بۆلۈپ تەرجىمە قىلسىڭىز نەتىجە ئېنىقراق چىقىدۇ.",
    who: "ھۆججەت تەرجىمە قىلىدىغانلار، چەت ئەلدىكى ئائىلىسى بىلەن ئالاقىلىشىدىغانلار، ۋە ئۇيغۇرچە مەزمۇننى باشقا تىلغا يەتكۈزمەكچى بولغانلار.",
    steps: [
      "تەرجىمە قىلىدىغان تېكىستنى يېزىڭ ياكى چاپلاڭ.",
      "مەنبە تىلنى ئاپتوماتىك بايقاشقا قالدۇرۇڭ ياكى ئۆزىڭىز تاللاڭ، ئاندىن نىشان تىلنى تاللاڭ.",
      "رەسىم ياكى PDF دىكى تېكىستنى تەرجىمە قىلماقچى بولسىڭىز، ھۆججەتنى يۈكلەڭ.",
      "تەرجىمىنى ئوقۇپ چىقىڭ؛ مۇھىم ھۆججەت بولسا ئىنسانغا تەكشۈرتۈڭ.",
    ],
    faq: [
      {
        question: "ئۇيغۇرچە تەرجىمە نېمە ئۈچۈن بەزىدە خاتا چىقىدۇ؟",
        answer:
          "ئۇيغۇرچە — ماشىنا تەرجىمىسىدە «تۆۋەن مەنبەلىك تىل» (low-resource language) دەپ ئاتىلىدۇ: مودېلنى تەربىيەلەشكە كېرەكلىك قوش تىللىق تېكىست باشقا تىللارغا سېلىشتۇرغاندا خېلى ئاز. شۇڭا ئالاھىدە ئاتالغۇ ۋە ئۇزۇن جۈملىلەردە خاتالىق كۆپىيىدۇ.",
      },
      {
        question: "تەرجىمە سۈپىتىنى قانداق ياخشىلايمەن؟",
        answer:
          "ئۇزۇن جۈملىنى قىسقا جۈملىگە بۆلۈڭ، ئاتالغۇنى ئىزاھلاپ بېرىڭ ۋە مۇھىم ھۆججەتنى چوقۇم ئىنسان تەرىپىدىن تەكشۈرتۈڭ. تەرجىمىنى قايتا ئەسلى تىلغا ئۆرۈپ سېلىشتۇرۇشمۇ خاتالىقنى تېپىشقا ياردەم بېرىدۇ.",
      },
      {
        question: "قايسى تىللار ئارىسىدا تەرجىمە قىلغىلى بولىدۇ؟",
        answer:
          "ئۇيغۇرچە، ئىنگلىزچە، خەنزۇچە، ئەرەبچە، تۈركچە، رۇسچە، قازاقچە، قىرغىزچە، پارسچە، ئوردۇچە ۋە ھىندىچە — جەمئىي 11 تىل. مەنبە تىلنى ئاپتوماتىك بايقاش تاللانمىسىمۇ بار.",
      },
    ],
    en: {
      what: "Translation Hub is an AI platform for two-way translation between Uyghur and English, Chinese, Arabic, Turkish, Russian, Kazakh, Kyrgyz, Persian, Urdu and Hindi.",
      why: "Uyghur is among the languages machine translation handles least well, because little bilingual training data exists. A tool built with Uyghur in mind fills that gap.",
      how: "Type or paste your text, then choose the source and target languages, or let the source language be detected automatically. Upload an image or PDF to translate the text inside it, or dictate with the microphone if your browser supports it. Long articles translate more accurately paragraph by paragraph.",
      who: "People translating documents, families keeping in touch across countries, and anyone bringing Uyghur content to readers of other languages.",
      steps: [
        "Type or paste the text you want to translate.",
        "Leave the source language on automatic detection or choose it yourself, then choose the target language.",
        "To translate text inside an image or PDF, upload the file.",
        "Read the translation through, and have important documents checked by a person.",
      ],
      faq: [
        {
          question: "Why is Uyghur translation sometimes wrong?",
          answer:
            "Uyghur is a low-resource language for machine translation: far less bilingual text is available to train models than for most languages, so errors increase with specialist terms and long sentences.",
        },
        {
          question: "How can I improve translation quality?",
          answer:
            "Split long sentences, explain specialist terms and always have important documents checked by a person. Translating the result back into the original language also helps you spot mistakes.",
        },
        {
          question: "Which languages can I translate between?",
          answer:
            "Uyghur, English, Chinese, Arabic, Turkish, Russian, Kazakh, Kyrgyz, Persian, Urdu and Hindi — 11 languages in all, with automatic detection of the source language.",
        },
      ],
    },
    keywords: [
      "ئۇيغۇرچە تەرجىمە",
      "ئۇيغۇرچە تەرجىمان",
      "تەرجىمە قىلىش",
      "Uyghurche terjime",
      "Uyghur translator",
      "Uyghur translation online",
    ],
  },
  28: {
    what: "AI پاراڭ — ئۇيغۇر تىلى ۋە مەدەنىيىتىنى ئۆگىنىش ئۈچۈن ياسالغان سۈنئىي ئىدراك سۆھبەت سۇپىسى. ئوقۇتقۇچى، تارىخچى، ئاشپەز، شائىر ۋە دوختۇر قاتارلىق 12 AI خاراكتېر بىلەن ئۇيغۇرچە سۆزلىشەلەيسىز. ھازىرچە سىناق باسقۇچىدا.",
    why: "تىل ئۆگىنىشتە ئەڭ قىيىن ئىش — سۆزلىشىپ مەشىق قىلىدىغان ئادەم تېپىش. ئۇيغۇرچە جاۋاب بېرىدىغان خاراكتېرلار ھەر ۋاقىت سۆزلىشىش، سۆزلۈك ۋە گرامماتىكا مەشىقى قىلىش پۇرسىتى بېرىدۇ.",
    how: "بىر خاراكتېرنى تاللاپ، ئۇيغۇرچە يېزىشقا باشلاڭ ياكى ئۇنىڭ تەييار باشلاش تېمىلىرىدىن بىرىنى تاللاڭ. ئوقۇتقۇچى خاراكتېرى دەرسنى ئۆگىنىش نىشانى، ئاددىي چۈشەندۈرۈش، تىرىك مىسال، سىزنىڭ نۆۋىتىڭىز ۋە ئىللىق تۈزىتىش تەرتىپىدە ئۆتىدۇ.",
    who: "ئۇيغۇرچە سۆزلىشىشنى مەشىق قىلماقچى بولغانلار، چەت ئەلدە ئۆسكەن ياشلار ۋە ئۇيغۇر مەدەنىيىتى ھەققىدە سوئال سورىماقچى بولغانلار.",
    steps: [
      "12 خاراكتېرنىڭ ئىچىدىن ئۆزىڭىزگە ماس بىرىنى تاللاڭ — مەسىلەن، دەرس ئۈچۈن ئوقۇتقۇچى، تاماق ئۈچۈن ئاشپەز.",
      "تەييار باشلاش تېمىسىنى تاللاڭ ياكى ئۆز سوئالىڭىزنى ئۇيغۇرچە يېزىڭ.",
      "جاۋابتىكى تۈزىتىش ۋە مىساللارغا ئاساسەن قايتا يېزىپ مەشىق قىلىڭ.",
    ],
    faq: [
      {
        question: "AI پاراڭدا قانداق خاراكتېرلار بار؟",
        answer:
          "ئوقۇتقۇچى، تارىخچى، ئالىم، دوست، يول باشلىغۇچى، كىچىك دوست، چاقچاقچى، نازۇك، دوختۇر، ئاشپەز، شائىر ۋە سودىگەر — جەمئىي 12 خاراكتېر. ھەر بىرىنىڭ ئۆز خاراكتېرى ۋە ئۆگىتىش ئۇسلۇبى بار.",
      },
      {
        question: "AI پاراڭنى ھازىر ئىشلىتەلەمدىم؟",
        answer:
          "AI پاراڭ ھازىرچە سىناق باسقۇچىدا، ئاممىۋى سۆھبەت تېخى ئېچىلمىدى. ئېچىلغاندا ئىدراك بېتىدە ئۇقتۇرۇش قىلىنىدۇ.",
      },
    ],
    en: {
      what: "AI Chat is an AI conversation platform for learning Uyghur language and culture. You can talk in Uyghur with 12 AI characters, including a teacher, historian, chef, poet and doctor. It is currently in testing.",
      why: "The hardest part of learning a language is finding someone to practise with. Characters that reply in Uyghur offer conversation, vocabulary and grammar practice at any time.",
      how: "Choose a character and start writing in Uyghur, or pick one of its ready-made starting topics. The teacher character runs each lesson as a learning goal, a simple explanation, a live example, your turn, and gentle correction.",
      who: "People who want to practise speaking Uyghur, young people growing up abroad, and anyone with questions about Uyghur culture.",
      steps: [
        "Choose one of the 12 characters — for example, the teacher for lessons or the chef for food.",
        "Pick a ready-made starting topic or write your own question in Uyghur.",
        "Practise by rewriting your message using the corrections and examples in the reply.",
      ],
      faq: [
        {
          question: "Which characters does AI Chat have?",
          answer:
            "Twelve: teacher, historian, scientist, friend, guide, little friend, joker, Nazuk, doctor, chef, poet and merchant. Each has its own personality and teaching style.",
        },
        {
          question: "Can I use AI Chat now?",
          answer:
            "AI Chat is still in testing and public chat has not opened yet. Its opening will be announced on Idirak.",
        },
      ],
    },
    keywords: [
      "ئۇيغۇرچە AI پاراڭ",
      "ئۇيغۇرچە سۆزلىشىش مەشىقى",
      "Uyghurche AI parang",
      "Uyghur AI chat",
      "Uyghur conversation practice",
      "learn Uyghur with AI",
    ],
  },
  29: {
    what: "ھەشتەگ ھاسىللىغۇچ — بىر تېما يازسىڭىز، ئىجتىمائىي تاراتقۇ ئۈچۈن ئۇيغۇرچە، ئىنگلىزچە ياكى خەنزۇچە ھەشتەگ تۈزۈپ بېرىدىغان سۈنئىي ئىدراك قورالى. ئۇ ئۆزىڭىزنىڭ OpenAI API ئاچقۇچى بىلەن ئىشلەيدۇ.",
    why: "مۇۋاپىق ھەشتەگ يازمىنى توغرا ئوقۇرمەنلەرگە يەتكۈزىدۇ. ئۇيغۇرچە مەزمۇن ئىشلەيدىغانلار ئۈچۈن ئۇيغۇرچە ھەشتەگنى تېز تېپىش ۋاقىت تېجەيدۇ.",
    how: "تېمىنى كىرگۈزۈپ، ھەشتەگ سانى ۋە تىلنى تاللاڭ؛ نەتىجىنى بىر چېكىش بىلەن كۆچۈرەلەيسىز. يازما يېزىش بېتىدە بولسا Instagram، Facebook، TikTok، Twitter ياكى LinkedIn نى، ئۇسلۇب ۋە ئۇزۇنلۇقنى تاللاپ، پۈتۈن يازما بىلەن ھەشتەگلارنى بىرلا ۋاقىتتا يازدۇرالايسىز. API ئاچقۇچىڭىز تور كۆرگۈچىڭىزدە ساقلىنىپ، بىۋاسىتە OpenAI غا يوللىنىدۇ؛ ھەققىنى OpenAI ھېسابىڭىز تۆلەيدۇ.",
    who: "ئىجتىمائىي تاراتقۇ مەزمۇنى ئىشلەيدىغانلار، كىچىك سودىگەرلەر ۋە تەشكىلاتلار.",
    steps: [
      "OpenAI تور بېتىدىن API ئاچقۇچى ئېلىپ، قورالغا چاپلاڭ.",
      "تېمىنى يېزىڭ، ھەشتەگ سانى ۋە تىلنى تاللاڭ.",
      "ھاسىل قىلىش كۇنۇپكىسىنى بېسىڭ.",
      "ياقتۇرغان ھەشتەگلارنى كۆچۈرۈپ، يازمىڭىزغا قوشۇڭ.",
    ],
    faq: [
      {
        question: "نېمە ئۈچۈن ئۆزۈمنىڭ API ئاچقۇچى كېرەك؟",
        answer:
          "ھەشتەگلارنى OpenAI نىڭ مودېلى يازىدۇ، ئىشلىتىش ھەققىنى ئاچقۇچ ئىگىسىنىڭ ھېسابى تۆلەيدۇ. ئاچقۇچىڭىز پەقەت تور كۆرگۈچىڭىزدە ساقلىنىدۇ.",
      },
      {
        question: "پۈتۈن يازمىنى يازدۇرغىلى بولامدۇ؟",
        answer:
          "بولىدۇ. يازما يېزىش بېتىدە سۇپا، ئۇسلۇب (مەسىلەن رەسمىي ياكى قىزىقارلىق) ۋە ئۇزۇنلۇقنى تاللىسىڭىز، يازما بىلەن ھەشتەگلار بىرگە يېزىلىدۇ.",
      },
    ],
    en: {
      what: "Hashtag Generator is an AI tool that turns a topic into social media hashtags in Uyghur, English or Chinese. It works with your own OpenAI API key.",
      why: "Good hashtags carry a post to the right readers. For people creating Uyghur content, finding Uyghur hashtags quickly saves time.",
      how: "Enter a topic, choose how many hashtags and which language, and copy the result with one click. The post-writing page lets you pick Instagram, Facebook, TikTok, Twitter or LinkedIn, a tone and a length, and writes the whole post with its hashtags. Your API key is kept in your browser and sent straight to OpenAI; usage is billed to your OpenAI account.",
      who: "Social media creators, small businesses and organisations.",
      steps: [
        "Get an API key from OpenAI and paste it into the tool.",
        "Type a topic and choose the number of hashtags and the language.",
        "Press generate.",
        "Copy the hashtags you like and add them to your post.",
      ],
      faq: [
        {
          question: "Why do I need my own API key?",
          answer:
            "The hashtags are written by an OpenAI model, and usage is billed to the key's owner. Your key is stored only in your browser.",
        },
        {
          question: "Can it write the whole post?",
          answer:
            "Yes. On the post-writing page, choose a platform, a tone (such as formal or humorous) and a length, and it writes the post together with its hashtags.",
        },
      ],
    },
    keywords: [
      "ئۇيغۇرچە ھەشتەگ",
      "ھەشتەگ ھاسىللىغۇچ",
      "Uyghur hashtag generator",
      "AI hashtags Uyghur",
    ],
  },
  30: {
    what: "مۇنبەر — دۇنيانىڭ ھەر قايسى جايلىرىدىكى ئۇيغۇرلار ئۈچۈن ئۇيغۇرچە يېزىش ۋە مۇلاھىزە مەيدانى. ھېكايە، كۈندىلىك خاتىرە ۋە ئەسلىمىلەرنى يازالايسىز، مۇلاھىزە مەيدانىدا سوئال سوراپ پىكىر ئالماشتۇرالايسىز.",
    why: "چەتئەلدىكى ئۇيغۇرلار تارقاق ياشايدۇ، ئۆز تىلىدا خاتىرجەم يازىدىغان ۋە سۆھبەتلىشىدىغان ئورۇن ئاز. بۇ مەيدان ھېكايە ۋە تەجرىبىلەرنى دۆلەت ۋە تېما بويىچە توپلاپ، ئوقۇرمەنلەرنى بىر-بىرىگە باغلايدۇ.",
    how: "يازمىلارنى دۆلەتلەر ياكى تېمىلار بويىچە كۆرۈڭ؛ ھەر بىر يازمىنى ئەرەب يېزىقىدا، لاتىن يېزىقىدا ياكى ئىككىسىنى يانمۇيان ئوقۇيالايسىز. مۇلاھىزە مەيدانىدا كۈندىلىك سۆھبەت، دىئاسپورا ھاياتى، تىل ۋە ئەدەبىيات، جامائەت پائالىيىتى ۋە ياردەم ۋە قوللاش بۆلۈملىرى بار.",
    who: "چەتئەلدىكى ئۇيغۇرلار، ئۇيغۇرچە يېزىشنى ياخشى كۆرىدىغانلار ۋە يېڭى شەھەردە ياردەم ياكى مەسلىھەت ئىزدەۋاتقانلار.",
    steps: [
      "يازمىلارنى دۆلەتلەر ياكى تېمىلار بويىچە كۆرۈڭ.",
      "ئوقۇش يېزىقىنى تاللاڭ — ئەرەب يېزىقى، لاتىن يېزىقى ياكى ئىككىسى يانمۇيان.",
      "«يېزىش» بېتىدە ھېكايە ياكى خاتىرىڭىزنى يېزىڭ؛ قوليازمىڭىز ئۆزلۈكىدىن ساقلىنىدۇ.",
      "ھېساباتىڭىزغا كىرىپ، مۇلاھىزە مەيدانىدا «يېڭى تېما» باشلاڭ.",
    ],
    faq: [
      {
        question: "مۇلاھىزە مەيدانىدا يېزىش ئۈچۈن ھېسابات كېرەكمۇ؟",
        answer:
          "يېڭى تېما باشلاش ئۈچۈن ھېساباتىڭىزغا كىرىشىڭىز كېرەك. تېمىلار ۋە جاۋابلار مۇلازىمېتىردا ساقلىنىپ، باشقا ئەزالارغا كۆرۈنىدۇ.",
      },
      {
        question: "«يېزىش» بېتىدە يازغانلىرىم قەيەردە ساقلىنىدۇ؟",
        answer:
          "«يېزىش» بېتىدىكى يازما ۋە قوليازمىلار تور كۆرگۈچىڭىزنىڭ ئۆزىدە ساقلىنىدۇ. شۇڭا ئۇلار باشقا ئۈسكۈنىدە كۆرۈنمەيدۇ؛ باشقىلار بىلەن ئورتاقلاشماقچى بولسىڭىز، مۇلاھىزە مەيدانىدا تېما باشلاڭ.",
      },
    ],
    en: {
      what: "Forum (Munber) is a Uyghur-language space for Uyghurs around the world to write and talk. Write stories, diaries and memories, and ask questions and share views in the discussion forum.",
      why: "Uyghurs abroad live far apart, and there are few places to write and talk calmly in their own language. This space gathers stories and experiences by country and topic and connects readers with one another.",
      how: "Browse posts by country or topic, and read each one in Arabic script, Latin script, or both side by side. The forum has sections for everyday conversation, diaspora life, language and literature, community events, and help and support.",
      who: "Uyghurs abroad, anyone who loves writing in Uyghur, and anyone looking for help or advice in a new city.",
      steps: [
        "Browse posts by country or topic.",
        "Choose your reading script — Arabic, Latin, or both side by side.",
        "Write a story or diary entry on the Write page; your draft is saved automatically.",
        "Sign in and start a new thread in the forum.",
      ],
      faq: [
        {
          question: "Do I need an account to post in the forum?",
          answer:
            "You need to sign in to start a new thread. Threads and replies are stored on the server, where other members can see them.",
        },
        {
          question: "Where is what I write on the Write page stored?",
          answer:
            "Posts and drafts from the Write page are kept in your own browser, so they don't appear on other devices. To share something with others, start a thread in the forum.",
        },
      ],
    },
    keywords: [
      "ئۇيغۇر مۇنبىرى",
      "ئۇيغۇر دىئاسپوراسى",
      "Uyghur munbiri",
      "Uyghur forum",
      "Uyghur diaspora",
    ],
  },
  31: {
    what: "ئۇيغۇر تىلى ئۆگىنىش — باشقا تىلنى بىلىدىغانلارغا ئۇيغۇر تىلىنى ئۆگىتىدىغان سۇپا. ئۆگىنىش ئۆزى بىلىدىغان تىل ئارقىلىق ئېلىپ بېرىلىدۇ.",
    why: "چەت ئەلدە ئۆسكەن ئۇيغۇر بالىلىرىنىڭ كۆپىنچىسى ئۆز ئانا تىلىنى ئىككىنچى تىل سۈپىتىدە ئۆگىنىدۇ. ئۇلارغا ئۇيغۇرچىنى ئۇيغۇرچە چۈشەندۈرۈش ئەمەس، ئۇلار بىلىدىغان تىل ئارقىلىق چۈشەندۈرۈش كېرەك.",
    how: "ئالدى بىلەن ئۆزىڭىز بىلىدىغان تىلنى تاللاڭ، ئاندىن ھەرپ، سۆز ۋە جۈملە باسقۇچلىرى بويىچە ئىلگىرىلەڭ. ھەر كۈنى ئاز بولسىمۇ داۋاملىق مەشىق قىلىش ئەڭ ئۈنۈملۈك.",
    who: "چەت ئەلدىكى ئۇيغۇر ئائىلىلىرىنىڭ بالىلىرى، ئۇيغۇرچە ئۆگەنمەكچى بولغان تەتقىقاتچىلار ۋە تىلغا قىزىققۇچىلار.",
    faq: [
      {
        question: "ئۇيغۇر تىلىنى ئۆزلۈكىدىن ئۆگىنىشكە بولامدۇ؟",
        answer:
          "بولىدۇ. ئالدى بىلەن ئەرەب يېزىقىدىكى ئۇيغۇر ئېلىپبەسىنى ئۆگىنىڭ، ئاندىن كۈندىلىك سۆزلەرنى، ئاخىرىدا جۈملە قۇرۇلمىسىنى. ئوقۇش بىلەن بىللە ئاڭلاش ۋە سۆزلەش مەشىقىنى قوشۇش ئىلگىرىلەشنى تېزلىتىدۇ.",
      },
      {
        question: "ئۇيغۇر تىلى قايسى تىل ئائىلىسىگە تەۋە؟",
        answer:
          "ئۇيغۇر تىلى تۈركىي تىللار ئائىلىسىگە تەۋە بولۇپ، ئۆزبېكچە بىلەن ئەڭ يېقىن. تۈركچە، قازاقچە ۋە قىرغىزچە بىلەنمۇ ئورتاق سۆز ۋە قۇرۇلما كۆپ، شۇڭا بۇ تىللارنى بىلىدىغانلار تېزرەك ئۆگىنىدۇ.",
      },
    ],
    keywords: [
      "ئۇيغۇر تىلى ئۆگىنىش",
      "ئۇيغۇرچە ئۆگىنىش",
      "Uyghur tili öginish",
      "learn Uyghur",
      "Uyghur language course",
      "Uyghur for beginners",
    ],
  },
  32: {
    what: "ئىلمپەن (Tilim Bilim) — خىمىيە، ماتېماتىكا، فىزىكا، بىئولوگىيە ۋە ئاسترونومىيەنى ئۇيغۇرچە، ئىنگلىزچە ۋە ياپونچە ئۆگىنىدىغان مەركەز. 118 ئېلېمېنتلىق دەۋرىي جەدۋەل، ئۈچ تىللىق ئىلمىي لۇغەت، ئۆگىنىش كارتىلىرى ۋە سىناقلار بار.",
    why: "ئىلمىي ئاتالغۇلارنى ئانا تىلدا ۋە ئىنگلىزچە بىللە ئۆگىنىش، مەكتەپتە باشقا تىلدا ئوقۇۋاتقان بالىلارنىڭ ئۇيغۇرچە ئاتالغۇلارنى ئۇنتۇپ قالماسلىقىغا ياردەم بېرىدۇ.",
    how: "بىر پەننى تاللاپ ئاتالغۇلارنى كۆرۈڭ؛ ھەر بىرىنىڭ ئۇيغۇرچە، ئىنگلىزچە ۋە ياپونچە نامى بار، تەلەپپۇزىنىمۇ ئاڭلىغىلى بولىدۇ. ئۆگىنىش كارتىلىرى ئۇنتۇلاي دېگەن ئاتالغۇلارنى ۋاقتىدا قايتا كۆرسىتىدۇ، سىناقلار ئۆزلۈكىدىن ھاسىل قىلىنىدۇ.",
    who: "ئوقۇغۇچىلار، ئاتا-ئانىلار ۋە ئىلىم-پەن دەرسىنى ئۇيغۇرچە ئۆتمەكچى بولغان ئوقۇتقۇچىلار.",
    steps: [
      "خىمىيە، ماتېماتىكا، فىزىكا، بىئولوگىيە ياكى ئاسترونومىيەدىن بىرىنى تاللاڭ.",
      "ئاتالغۇلارنى ئۈچ تىلدا كۆرۈپ، تەلەپپۇزىنى ئاڭلاڭ.",
      "ئۆگىنىش كارتىلىرى بىلەن ھەر كۈنى قىسقا تەكرارلاڭ.",
      "سىناق ئارقىلىق بىلىمىڭىزنى تەكشۈرۈڭ.",
    ],
    faq: [
      {
        question: "دەۋرىي جەدۋەل تولۇقمۇ؟",
        answer:
          "تولۇق. 118 ئېلېمېنتنىڭ ھەممىسى ئۇيغۇرچە، ئىنگلىزچە ۋە ياپونچە نامى بىلەن بار.",
      },
      {
        question: "ئۆگىنىش ئىلگىرىلىشىم ساقلىنامدۇ؟",
        answer:
          "ساقلىنىدۇ. كارتىلار، ئۇدا ئۆگەنگەن كۈنلەر ۋە سىناق نەتىجىلىرى تور كۆرگۈچىڭىزدە ساقلىنىدۇ؛ ھېسابات ھاجەتسىز.",
      },
    ],
    en: {
      what: "Science Hub (Tilim Bilim) is a place to learn chemistry, mathematics, physics, biology and astronomy in Uyghur, English and Japanese. It has a periodic table of all 118 elements, a trilingual science dictionary, flashcards and quizzes.",
      why: "Learning science terms in the mother tongue alongside English helps children who study in another language at school keep their Uyghur terms.",
      how: "Choose a subject and browse its terms; each has a Uyghur, English and Japanese name, and you can hear the pronunciation. Flashcards bring back terms just as you are about to forget them, and quizzes are generated automatically.",
      who: "Students, parents and teachers who want to teach science in Uyghur.",
      steps: [
        "Choose chemistry, mathematics, physics, biology or astronomy.",
        "Read the terms in three languages and listen to the pronunciation.",
        "Review a little every day with the flashcards.",
        "Check what you know with a quiz.",
      ],
      faq: [
        {
          question: "Is the periodic table complete?",
          answer:
            "Yes. All 118 elements are there, with their Uyghur, English and Japanese names.",
        },
        {
          question: "Is my learning progress saved?",
          answer:
            "Yes. Flashcards, your study streak and quiz results are saved in your browser; no account is needed.",
        },
      ],
    },
    keywords: [
      "ئۇيغۇرچە ئىلىم-پەن",
      "ئۇيغۇرچە خىمىيە",
      "Uyghurche ilim-pen",
      "Uyghur science learning",
    ],
  },
  33: {
    what: "خاراكتېر — ئۇيغۇر ئائىلىسىدىكى خاراكتېرلار، رەسىملىك ھېكايىلەر ۋە ئۇيغۇر بىناكارلىقىنى تونۇشتۇرىدىغان رەقەملىك توپلام. ئۇيغۇرچە، ئىنگلىزچە ۋە ياپونچە ئوقۇغىلى بولىدۇ.",
    why: "بالىلار ۋە ئائىلىلەرگە ئۇيغۇر مەدەنىيىتىنى رەسىم، ھېكايە ۋە بىناكارلىق ئارقىلىق كۆرۈمچان ھالدا تونۇشتۇرىدۇ.",
    how: "خاراكتېرلار بۆلىكىدە بوۋا، موما، دادا، ئانا، ئوغۇل بالا ۋە قىز بالىدىن ئىبارەت ئالتە خاراكتېر بار؛ بىرنى چەكسىڭىز تەپسىلىي تونۇشتۇرۇش ئېچىلىدۇ. ھېكايىلەر بۆلىكىدە «ئالتۇن قوزا» قاتارلىق تۆت رەسىملىك ھېكايىنى پۈتۈن ئېكراندا ۋاراقلاپ ئوقۇيسىز. بىناكارلىق بۆلىكىدە ئالتە ئۇيغۇر بىناكارلىق ئېلېمېنتى مەدەنىيەت ئىزاھاتى بىلەن كۆرسىتىلىدۇ.",
    who: "بالىلار، ئاتا-ئانىلار، ئوقۇتقۇچىلار ۋە ئۇيغۇر مەدەنىيىتىگە قىزىقىدىغانلار.",
    steps: [
      "بەتنىڭ ئۈستىدىن تىلنى تاللاڭ: ئۇيغۇرچە، ئىنگلىزچە ياكى ياپونچە.",
      "خاراكتېرلار بۆلىكىدە بىر خاراكتېرنى چېكىپ تونۇشتۇرۇشىنى ئوقۇڭ.",
      "ھېكايىلەر بۆلىكىدىن بىر ھېكايىنى ئېچىپ، بەتلەرنى ۋاراقلاڭ.",
      "بىناكارلىق بۆلىكىدە ئۇيغۇر بىناكارلىقىنىڭ ئالاھىدىلىكلىرىنى كۆرۈڭ.",
    ],
    faq: [
      {
        question: "ھېكايىلەرنى قانداق ۋاراقلايمەن؟",
        answer:
          "ھېكايە پۈتۈن ئېكراندا ئېچىلىدۇ؛ كۇنۇپكا تاختىسىدىكى يا كۇنۇپكىلىرى ياكى بارماق سىيرىش بىلەن ۋاراقلايسىز، ئاپتوماتىك قويۇشمۇ بار.",
      },
      {
        question: "قايسى تىللاردا بار؟",
        answer:
          "ئۇيغۇرچە، ئىنگلىزچە ۋە ياپونچە. خاراكتېر، ھېكايە ۋە بىناكارلىق مەزمۇنلىرى ئۇيغۇرچە-ئىنگلىزچە ئىككى تىللىق.",
      },
    ],
    en: {
      what: "Characters is a digital collection introducing characters from a Uyghur family, illustrated stories and Uyghur architecture. It can be read in Uyghur, English or Japanese.",
      why: "It introduces Uyghur culture to children and families visually, through pictures, stories and architecture.",
      how: "The characters section has six — grandfather, grandmother, father, mother, a boy and a girl; click one to open its details. The stories section has four illustrated stories, such as The Golden Lamb, read page by page in full screen. The architecture section shows six elements of Uyghur architecture with cultural notes.",
      who: "Children, parents, teachers and anyone interested in Uyghur culture.",
      steps: [
        "Choose a language at the top: Uyghur, English or Japanese.",
        "Click a character in the characters section to read about it.",
        "Open a story in the stories section and turn the pages.",
        "Explore Uyghur architecture in the architecture section.",
      ],
      faq: [
        {
          question: "How do I turn the story pages?",
          answer:
            "Stories open in full screen; turn pages with the arrow keys or a swipe, or let autoplay run.",
        },
        {
          question: "Which languages are available?",
          answer:
            "Uyghur, English and Japanese. The characters, stories and architecture content is bilingual in Uyghur and English.",
        },
      ],
    },
    keywords: [
      "ئۇيغۇر مەدەنىيىتى بالىلار ئۈچۈن",
      "ئۇيغۇرچە رەسىملىك ھېكايە",
      "Uyghur culture for kids",
      "Uyghur illustrated stories",
    ],
  },
  34: {
    what: "بالىلار (تىلىم ناخشا ۋە شېئىرلىرى) — بالىلار ئۈچۈن ئۇيغۇرچە ناخشا ۋە شېئىرلار توپلىمى. «كېپىنەك»، «خوراز نېمە دەيدۇ؟» ۋە «ئانام» قاتارلىق ناخشا ۋە شېئىرلارنىڭ تېكىستىنى ئوقۇيالايسىز.",
    why: "ناخشا ۋە شېئىر بالىلارغا سۆز ۋە ئاھاڭنى ئاسان ئېسىدە قالدۇرىدۇ. ئانا تىلدىكى بالىلار ناخشىلىرىنىڭ تېكىستىنى بىر يەرگە توپلاش، ئائىلىدە بىللە ئوقۇش ۋە ئېيتىشنى ئاسانلاشتۇرىدۇ.",
    how: "ناخشىلار ياكى شېئىرلار بېتىنى ئېچىپ، بىرىنى تاللاڭ؛ تولۇق تېكىستى ئېچىلىدۇ. تۈرلەر بېتىدىن تېمىسى بويىچە كۆرۈشكىمۇ بولىدۇ.",
    who: "كىچىك بالىلار، ئاتا-ئانىلار، يەسلى ۋە باشلانغۇچ مەكتەپ ئوقۇتقۇچىلىرى.",
    steps: [
      "ناخشىلار ياكى شېئىرلار بېتىنى تاللاڭ.",
      "بىر ناخشا ياكى شېئىرنى ئېچىپ تېكىستىنى ئوقۇڭ.",
      "بالىڭىز بىلەن بىللە ئوقۇپ، يادلاشقا ياردەم بېرىڭ.",
      "تۈرلەر بېتىدىن باشقا تېمىلارنى كۆرۈڭ.",
    ],
    faq: [
      {
        question: "ناخشىلارنىڭ ئاۋازى بارمۇ؟",
        answer:
          "ھازىرچە يوق؛ ناخشا ۋە شېئىرلارنىڭ تېكىستى بېرىلگەن.",
      },
      {
        question: "قانچە ناخشا ۋە شېئىر بار؟",
        answer:
          "ھازىرچە ئالتە ناخشا ۋە ئالتە شېئىر بار.",
      },
    ],
    en: {
      what: "Children (Tilim Songs & Poems) is a collection of Uyghur songs and poems for children. Read the words of songs and poems such as \"Butterfly\", \"What does the rooster say?\" and \"My mother\".",
      why: "Songs and poems help children remember words and rhythm easily. Having the words of children's songs in the mother tongue in one place makes reading and singing together at home easier.",
      how: "Open the songs or poems page and choose one to see its full text. You can also browse by theme on the categories page.",
      who: "Young children, parents, and kindergarten and primary-school teachers.",
      steps: [
        "Choose the songs page or the poems page.",
        "Open a song or poem and read its words.",
        "Read it together with your child and help them learn it by heart.",
        "Browse other themes on the categories page.",
      ],
      faq: [
        {
          question: "Do the songs have audio?",
          answer:
            "Not yet; the words of the songs and poems are provided.",
        },
        {
          question: "How many songs and poems are there?",
          answer:
            "For now there are six songs and six poems.",
        },
      ],
    },
    keywords: [
      "بالىلار ناخشىلىرى",
      "بالىلار شېئىرلىرى",
      "Uyghur children's songs",
      "Uyghur poems for kids",
    ],
  },
  35: {
    what: "Power QR — QR كود ياساش، سكانېرلاش ۋە رەسىم بىر تەرەپ قىلىش قوراللىرىنى بىر يەرگە جەم قىلغان قورال ساندۇقى. تور بېتى، سىمسىز تور، ئالاقە، WhatsApp قاتارلىق 10 خىل QR كود ياساپ چۈشۈرەلەيسىز. ئۇيغۇرچە، ئىنگلىزچە، ياپونچە، ئۆزبېكچە ۋە تۈركچە ئىشلىتىلىدۇ.",
    why: "QR كود ئارقىلىق تور بېكەت، سىمسىز تور پارولى ياكى ئالاقە ئۇچۇرىنى بىر قېتىم سكانېرلاشتىلا ئورتاقلاشقىلى بولىدۇ — دۇكان، پائالىيەت ۋە ئىسىم كارتىسى ئۈچۈن ناھايىتى قولايلىق. QR كود تور كۆرگۈچىڭىزدە ياسىلىدۇ.",
    how: "QR تىپىنى تاللاڭ، ئۇچۇرنى تولدۇرۇڭ، ئۇسلۇب ۋە رەڭنى تاللاپ چۈشۈرۈڭ. «پارول» تىپى مەخپىي ئۇچۇرنى پارول بىلەن شىفىرلاپ QR كودقا ئايلاندۇرىدۇ. سكانېر كامېرا ئارقىلىق QR كود ۋە باركودنى ئوقۇيدۇ؛ سۈرەت فورماتى ئۆزگەرتكۈچ PNG، JPEG ۋە WebP ئارىسىدا ئايلاندۇرىدۇ، ئايكون ئىشلەپچىقارغۇچ بىر رەسىمدىن iOS ۋە Android ئەپ ئايكونلىرىنى ياسايدۇ.",
    who: "دۇكان ئىگىلىرى، پائالىيەت تەشكىللىگۈچىلەر، ئوقۇتقۇچىلار ۋە ئەپ ياسىغۇچىلار.",
    steps: [
      "QR تىپىنى تاللاڭ — تور بېتى، تېكىست، ئالاقە، پارول، سىمسىز تور، قىسقا ئۇچۇر، تېلېفون، ئېلخەت، WhatsApp ياكى ئىجتىمائىي تارماق.",
      "سانلىق مەلۇماتلارنى كىرگۈزۈڭ.",
      "QR كودنىڭ ئۇسلۇبى ۋە رەڭگىنى خاسلاشتۇرۇڭ.",
      "ئالدىن كۆرۈپ، QR كودنى چۈشۈرۈڭ.",
    ],
    faq: [
      {
        question: "سىمسىز تور QR كودى قانداق ئىشلەيدۇ؟",
        answer:
          "تور نامى (SSID)، پارول ۋە بىخەتەرلىك تىپىنى كىرگۈزۈڭ. مېھمانلار QR كودنى تېلېفون كامېراسى بىلەن سكانېرلىسىلا، پارول يازماي تورغا ئۇلىنالايدۇ.",
      },
      {
        question: "ئۇچۇرلىرىم مۇلازىمېتىرغا يوللىنامدۇ؟",
        answer:
          "يوللانمايدۇ؛ QR كود تور كۆرگۈچىڭىزدە ياسىلىدۇ. پەقەت باركود بىلەن مەھسۇلات ئۇچۇرى ئىزدىگەندىلا، شۇ باركود نومۇرى مەھسۇلات ئۇچۇر ئامبىرىغا يوللىنىدۇ.",
      },
    ],
    en: {
      what: "Power QR is a toolkit that brings QR code creation, scanning and image tools together. Create and download 10 kinds of QR code, including website, Wi-Fi, contact and WhatsApp codes. It works in Uyghur, English, Japanese, Uzbek and Turkish.",
      why: "A QR code shares a website, a Wi-Fi password or contact details with a single scan, which is handy for shops, events and business cards. Your QR codes are generated in your browser.",
      how: "Choose a QR type, fill in the details, pick a style and colours, then download it. The Password type encrypts a secret message with a password and turns it into a QR code. The scanner reads QR codes and barcodes with your camera; the image converter switches between PNG, JPEG and WebP; and the icon maker creates iOS and Android app icons from one image.",
      who: "Shop owners, event organisers, teachers and app makers.",
      steps: [
        "Choose a QR type — website, text, contact, password, Wi-Fi, SMS, phone, email, WhatsApp or social media.",
        "Enter your details.",
        "Customise the QR code's style and colours.",
        "Preview it, then download the QR code.",
      ],
      faq: [
        {
          question: "How does a Wi-Fi QR code work?",
          answer:
            "Enter the network name (SSID), the password and the security type. Guests scan the code with their phone camera and join the network without typing the password.",
        },
        {
          question: "Is my information sent to a server?",
          answer:
            "No; QR codes are generated in your browser. Only when you look up product details from a barcode is that barcode number sent to a product database.",
        },
      ],
    },
    keywords: [
      "ئۇيغۇرچە QR كود",
      "QR كود ياساش",
      "QR kod yasash",
      "Uyghur QR code generator",
    ],
  },
  36: {
    what: "سۆزلۈكلەر — بالىلار ئۈچۈن رەسىملىك ئۇيغۇرچە سۆز ئۆگىنىش ئەپى. مېۋە، ھايۋان، رەڭ ۋە سان، بەدەن ئەزالىرى قاتارلىق 21 تۈردە 250 دىن ئارتۇق سۆز بار؛ ھەر بىر سۆزنىڭ ئىنگلىزچىسى ۋە لاتىنچە ئوقۇلۇشى بىللە بېرىلگەن.",
    why: "بالىلار سۆزلەرنى رەسىم، ئاۋاز ۋە ئويۇن ئارقىلىق تېز ئۆگىنىدۇ. چەتئەلدە چوڭ بولۇۋاتقان بالىلارغا ئۇيغۇرچە سۆزلەرنى ئىنگلىزچىسى بىلەن بىللە كۆرسىتىش، ئانا تىلنى ئائىلىدە ئۆگىتىشنى ئاسانلاشتۇرىدۇ.",
    how: "بىر تۈرنى تاللاڭ؛ ھەر بىر سۆز رەسىم، ئۇيغۇرچە يېزىلىشى، ئىنگلىزچىسى ۋە ئوقۇلۇشى بىلەن كۆرسىتىلىدۇ. ئاۋاز كۇنۇپكىسىنى بېسىپ سۆزنى ئاڭلاڭ، ئاندىن سۆز ئويۇنلىرى بىلەن ئۆگەنگەنلىرىنى مەشىق قىلدۇرۇڭ.",
    who: "ئۇيغۇرچە ئۆگىنىۋاتقان كىچىك بالىلار، ئۇلارنىڭ ئاتا-ئانىسى ۋە ئوقۇتقۇچىلار.",
    steps: [
      "21 تۈرنىڭ بىرىنى تاللاڭ — مەسىلەن، مېۋىلەر ياكى ھايۋانلار.",
      "ھەر بىر سۆزنىڭ رەسىمى، ئۇيغۇرچىسى ۋە ئىنگلىزچىسىنى كۆرۈڭ.",
      "ئاۋاز كۇنۇپكىسىنى بېسىپ سۆزنى ئاڭلاڭ.",
      "سۆز ئويۇنلىرى بىلەن ئۆگەنگەنلىرىنى تەكرارلاڭ.",
    ],
    faq: [
      {
        question: "بۇ ئادەتتىكى لۇغەتمۇ؟",
        answer:
          "ياق. ئۇ چوڭلار ئۈچۈن ئىزدەش لۇغىتى ئەمەس، بالىلارنىڭ كۈندىلىك سۆزلەرنى رەسىم ۋە ئويۇن ئارقىلىق ئۆگىنىشى ئۈچۈن ياسالغان سۆزلۈك ئەپ.",
      },
      {
        question: "سۆزلەرنىڭ ئاۋازى قانداق چىقىدۇ؟",
        answer:
          "ئۈسكۈنىڭىزنىڭ ئاۋازلىق ئوقۇش ئىقتىدارى ئۇيغۇرچە سۆزنى ئوقۇيدۇ، شۇڭا ئاۋاز سۈپىتى ئۈسكۈنىڭىزدىكى ئاۋازغا باغلىق. ھەر بىر سۆزنىڭ لاتىنچە ئوقۇلۇشىمۇ يېزىلغان.",
      },
    ],
    en: {
      what: "Uyghur Words for Kids is a picture-based app for children learning Uyghur words. It has more than 250 words in 21 topics such as fruit, animals, colours and numbers, and body parts, each shown with its English meaning and Latin-script pronunciation.",
      why: "Children learn words fastest through pictures, sound and games. Showing Uyghur words alongside English makes it easier for families abroad to teach the mother tongue at home.",
      how: "Choose a topic; each word appears with a picture, its Uyghur spelling, its English meaning and its pronunciation. Press the sound button to hear the word, then practise with the word games.",
      who: "Young children learning Uyghur, their parents and teachers.",
      steps: [
        "Choose one of the 21 topics — for example, fruit or animals.",
        "Look at each word's picture, Uyghur spelling and English meaning.",
        "Press the sound button to hear the word.",
        "Review what you learned with the word games.",
      ],
      faq: [
        {
          question: "Is this a regular dictionary?",
          answer:
            "No. It is not a look-up dictionary for adults but a vocabulary app made for children to learn everyday words through pictures and games.",
        },
        {
          question: "How are the words pronounced?",
          answer:
            "Your device's speech feature reads the Uyghur word aloud, so the sound depends on the voices your device has. Each word's Latin-script pronunciation is written out too.",
        },
      ],
    },
    keywords: [
      "بالىلار ئۈچۈن ئۇيغۇرچە سۆزلەر",
      "ئۇيغۇرچە سۆزلۈك",
      "Uyghurche sözlük",
      "Uyghur words for kids",
      "learn Uyghur for kids",
    ],
  },
  37: {
    what: "كىتابخۇمار — ئۇيغۇر ئەدەبىياتى ئۈچۈن ياسالغان ئوقۇش مەركىزى. تاللانغان كىتابلار، رەت تىزىملىكى، ھەپتىنىڭ كىتابى ۋە كىتابلاردىن نەقىللەر ئارقىلىق يېڭى كىتاب تاپالايسىز.",
    why: "ئۇيغۇرچە كىتابلار ھەققىدىكى ئۇچۇر تارقاق، نېمە ئوقۇشنى تاللاش تەس. كىتابلارنى بىر يەرگە توپلاپ، ئوقۇرمەنلەرنىڭ پائالىيىتىنى كۆرسىتىش ئوقۇشقا بولغان قىزىقىشنى ئاشۇرىدۇ.",
    how: "باش بەتتىكى تاللانغان كىتاب توپلاملىرى ۋە رەت تىزىملىكىنى كۆرۈڭ، ھەپتىنىڭ كىتابى ۋە نەقىللەر بۆلىكىدىن ئىلھام ئېلىڭ. ئوقۇرمەنلەرنىڭ ئوقۇۋاتقان كىتابلىرى ۋە ئوقۇش ئىستاتىستىكىسىمۇ كۆرسىتىلىدۇ.",
    who: "ئۇيغۇرچە كىتاب ئوقۇشنى ياخشى كۆرىدىغانلار، يېڭى كىتاب ئىزدەۋاتقانلار ۋە ئۇيغۇر ئەدەبىياتىغا قىزىققانلار.",
    steps: [
      "باش بەتتىكى تاللانغان كىتابلار ۋە رەت تىزىملىكىنى كۆرۈڭ.",
      "ھەپتىنىڭ كىتابى ۋە كىتابلاردىن ئېلىنغان نەقىللەرنى ئوقۇڭ.",
      "قىزىققان كىتابنىڭ بېتىنى ئېچىپ، تەپسىلاتىنى كۆرۈڭ.",
    ],
    faq: [
      {
        question: "كىتابخۇماردا نېمىلەر بار؟",
        answer:
          "تاللانغان كىتاب توپلاملىرى، رەت تىزىملىكى، ھەپتىنىڭ كىتابى، كىتابلاردىن نەقىللەر ۋە ئوقۇرمەنلەرنىڭ ئوقۇش ئىستاتىستىكىسى بار.",
      },
    ],
    en: {
      what: "Kitaphumar is a reading hub for Uyghur literature. Discover new books through curated collections, rankings, a Book of the Week and quotes from books.",
      why: "Information about Uyghur books is scattered and it is hard to choose what to read. Bringing books together and showing what readers are doing makes reading more inviting.",
      how: "Browse the curated collections and rankings on the home page, and find inspiration in the Book of the Week and quotes sections. What readers are currently reading and their reading statistics are shown too.",
      who: "People who love reading in Uyghur, readers looking for new books, and anyone interested in Uyghur literature.",
      steps: [
        "Browse the curated books and rankings on the home page.",
        "Read the Book of the Week and quotes taken from books.",
        "Open the page of a book that interests you to see its details.",
      ],
      faq: [
        {
          question: "What is on Kitaphumar?",
          answer:
            "Curated book collections, rankings, a Book of the Week, quotes from books and readers' reading statistics.",
        },
      ],
    },
    keywords: [
      "ئۇيغۇرچە كىتاب",
      "ئۇيغۇر ئەدەبىياتى",
      "كىتابخۇمار",
      "Uyghur books",
      "Uyghur literature",
      "Kitaphumar",
    ],
  },
  38: {
    what: "رامىزان ياردەمچىسى — رامىزان ئېيىدا ناماز، قۇرئان ۋە كۈندىلىك نىشانلىرىڭىزنى پىلانلاپ خاتىرىلەيدىغان ئۇيغۇرچە ياردەمچى. زاكات ۋە فىديە ھېسابلىغۇچ، تەسبىھ، دۇئالار، ئاللاھنىڭ 99 گۈزەل ئىسمى ۋە رامىزان تائاملىرىمۇ بار.",
    why: "رامىزاندا ھەر كۈنلۈك ئىبادەتنى، قۇرئان تىلاۋىتى ۋە نامازلارنى ئىزچىل داۋاملاشتۇرۇشقا پىلان ۋە خاتىرە ياردەم بېرىدۇ. ھەممىسى بىر ئۇيغۇرچە ئەپتە بولغاچقا، ئايرىم قوراللارنى ئىزدەش ھاجەتسىز.",
    how: "باش بەتتە كۈندىلىك نامازلار، قۇرئان خەتمى ۋە كۈندىلىك نىشانلىرىڭىزنى ئادا قىلغانسېرى بەلگىلەيسىز؛ ئىلگىرىلىشىڭىز ئۈسكۈنىڭىزدە ساقلىنىدۇ. زاكات ھېسابلىغۇچقا نەق پۇل، ئالتۇن، كۈمۈش ۋە قەرزلىرىڭىزنى كىرگۈزسىڭىز، نىسابقا يەتكەن-يەتمىگەنلىكى ۋە 2.5% زاكات مىقدارى ھېسابلىنىدۇ. تەسبىھ بېتى زىكىرلىرىڭىزنى سانايدۇ.",
    who: "رامىزاننى پىلانلىق ئۆتكۈزمەكچى بولغان مۇسۇلمانلار ۋە ئائىلىلەر.",
    steps: [
      "باش بەتتە كۈندىلىك نامازلارنى ئادا قىلغانسېرى بەلگىلەڭ.",
      "قۇرئان خەتمىنى پارە بويىچە ئىز قوغلاڭ.",
      "زاكات ياكى فىديە ھېسابلىغۇچتا ئۆز ئەھۋالىڭىزنى ھېسابلاڭ.",
      "تەسبىھ، دۇئالار ۋە 99 گۈزەل ئىسىم بۆلىكىدىن پايدىلىنىڭ.",
    ],
    faq: [
      {
        question: "ياردەمچىدىكى ناماز ۋاقىتلىرى ئېنىقمۇ؟",
        answer:
          "ياردەمچىدىكى ناماز ۋاقىتلىرى ھەر بىر شەھەر ئۈچۈن تەخمىنىي ۋاقىت. ئېنىق ۋاقىت ئۈچۈن يەرلىك مەسچىتنىڭ ۋاقىت جەدۋىلىگە ياكى ناماز ۋاقتىنى شەھەر ۋە چېسلا بويىچە ھېسابلايدىغان «دۇنيا سائىتى» قورالىغا قاراڭ.",
      },
      {
        question: "زاكات ۋە فىديە ھېسابلىغۇچنىڭ نەتىجىسى دىنىي ھۆكۈم ئورنىدا بولامدۇ؟",
        answer:
          "بولمايدۇ. ھېسابلاش پەقەت مۆلچەرلىك يېتەكچىلىك ئۈچۈن. ئېنىق مىقدار ۋە ھۆكۈم ئۈچۈن يەرلىك دىنىي ئالىمغا مۇراجىئەت قىلىڭ.",
      },
    ],
    en: {
      what: "Ramadan Assistant is a Uyghur helper for planning and tracking your prayers, Quran reading and daily goals during Ramadan. It also has zakat and fidya calculators, a tasbih counter, duas, the 99 Names of Allah and Ramadan recipes.",
      why: "A plan and a record help you keep up daily worship, Quran recitation and prayers throughout Ramadan. With everything in one Uyghur app, you don't need to hunt for separate tools.",
      how: "On the home page you tick off the daily prayers, your Quran reading and your daily goals as you complete them, and your progress is saved on your device. Enter your cash, gold, silver and debts into the zakat calculator to see whether you reach the nisab and what 2.5% zakat comes to. The tasbih page counts your dhikr.",
      who: "Muslims and families who want to plan their Ramadan.",
      steps: [
        "Tick off each daily prayer on the home page as you complete it.",
        "Track your Quran khatm juz by juz.",
        "Work out your own case with the zakat or fidya calculator.",
        "Use the tasbih counter, the duas and the 99 Names section.",
      ],
      faq: [
        {
          question: "Are the prayer times in the assistant exact?",
          answer:
            "The prayer times in the assistant are approximate times for each city. For exact times, check your local mosque's timetable or the World Clock tool, which calculates prayer times by city and date.",
        },
        {
          question: "Is the zakat or fidya calculator's result a religious ruling?",
          answer:
            "No. The calculation is only an estimate for guidance. For the exact amount and ruling, consult a local religious scholar.",
        },
      ],
    },
    keywords: [
      "رامىزان ياردەمچىسى",
      "زاكات ھېسابلاش",
      "Ramizan yardemchisi",
      "Uyghur Ramadan app",
    ],
  },
  39: {
    what: "تەگلىكلەر (iTeglik) — تېلېفون ۋە كومپيۇتېر ئۈچۈن يۇقىرى سۈپەتلىك تەگلىك رەسىملىرى توپلىمى. رەسىملەرنى تۈر ۋە رەڭ بويىچە ئىزدەپ، تېلېفون رامكىسىدا ئالدىن كۆرۈپ، چۈشۈرەلەيسىز.",
    why: "تېلېفون ياكى كومپيۇتېرىڭىزنى ئۆزىڭىزگە ياقىدىغان رەسىم بىلەن بېزەش ئۈچۈن، ئۇيغۇرچە كۆرۈنمە يۈزدە تەگلىك تاللاپ چۈشۈرەلەيسىز.",
    how: "توپلامدا تەبىئەت، مەنزىرە، ئالەم ۋە ئابستراكت قاتارلىق تۈرلەر بار؛ رەڭ ئىزدەش ئارقىلىق مەلۇم رەڭدىكى رەسىملەرنى تاپالايسىز. بىر رەسىمنى چەكسىڭىز ئالدىن كۆرۈش كۆزنىكى ئېچىلىپ، رەسىم تېلېفون رامكىسى ئىچىدە كۆرسىتىلىدۇ؛ يېنىدىكى ئۇچۇر تاختىسىدا تۈرلەر ۋە چۈشۈرۈش كۇنۇپكىسى بار. كۆزنەكنى X، Esc ياكى سىرتىنى چېكىپ تاقايسىز.",
    who: "تېلېفون ياكى كومپيۇتېر ئېكرانىنى بېزىمەكچى بولغان ھەممە ئادەم.",
    steps: [
      "توپلامنى كۆرۈپ چىقىڭ ياكى تۈر سۈزگۈچىنى تاللاڭ.",
      "خالىسىڭىز رەڭ ئىزدەش ئارقىلىق ياقتۇرغان رەڭدىكى رەسىملەرنى تېپىڭ.",
      "رەسىمنى چېكىپ، تېلېفون رامكىسىدا ئالدىن كۆرۈڭ.",
      "چۈشۈرۈش كۇنۇپكىسىنى بېسىپ، رەسىمنى ساقلاڭ.",
    ],
    faq: [
      {
        question: "رەسىمنى رەڭ بويىچە قانداق تاپىمەن؟",
        answer:
          "رەڭ ئىزدەش كۆزنىكىدە بىر رەڭنى تاللىسىڭىز، شۇ رەڭ ئاساسلىق بولغان تەگلىكلەر كۆرسىتىلىدۇ.",
      },
      {
        question: "رەسىمنىڭ تېلېفوندا قانداق كۆرۈنىدىغانلىقىنى ئالدىن بىلگىلى بولامدۇ؟",
        answer:
          "بولىدۇ. ئالدىن كۆرۈش كۆزنىكىدە رەسىم ۋاقىت، سىگنال ۋە باتارېيە بەلگىلىرى بار تېلېفون ئېكرانى ئىچىدە كۆرسىتىلىدۇ.",
      },
    ],
    en: {
      what: "Wallpaper (iTeglik) is a collection of high-quality wallpapers for phones and computers. Search by category or colour, preview a wallpaper in a phone frame, and download it.",
      why: "It lets you pick and download a wallpaper for your phone or computer from a Uyghur-language interface.",
      how: "The collection has categories such as nature, landscape, space and abstract, and colour search finds wallpapers in a colour you choose. Click a wallpaper to open a preview that shows it inside a phone frame, with an info panel holding its categories and a download button. Close the preview with X, Esc or a click outside it.",
      who: "Anyone who wants to personalise a phone or computer screen.",
      steps: [
        "Browse the collection or pick a category filter.",
        "Optionally use colour search to find wallpapers in a colour you like.",
        "Click a wallpaper to preview it in a phone frame.",
        "Press download to save it.",
      ],
      faq: [
        {
          question: "How do I find wallpapers by colour?",
          answer:
            "Choose a colour in the colour search window and it shows the wallpapers where that colour dominates.",
        },
        {
          question: "Can I see how it will look on a phone first?",
          answer:
            "Yes. The preview shows the wallpaper inside a phone screen, complete with the time, signal and battery icons.",
        },
      ],
    },
    keywords: [
      "ئۇيغۇرچە تەگلىك",
      "تېلېفون تەگلىك رەسىم",
      "Uyghur wallpapers",
      "iPhone wallpaper download",
    ],
  },
  40: {
    what: "بوياش (رەڭدار دۇنيا) — بالىلار ئۈچۈن ھەقسىز بوياش بەتلىرى. 110 دىن ئارتۇق سىزما رەسىمنى توردا بىۋاسىتە بوياشقا، چۈشۈرۈشكە ياكى بېسىپ چىقىرىشقا بولىدۇ؛ ئۇيغۇرچە، ئىنگلىزچە، تۈركچە ۋە ياپونچە ئىشلىتىلىدۇ.",
    why: "بوياش بالىلارنىڭ دىققىتىنى يىغىشىغا ۋە ئىجادچانلىقىغا پايدىلىق. ئانا تىلدىكى ئارايۈز بالىلارنىڭ ئۆزى ئىشلىتىشىنى ئاسانلاشتۇرىدۇ.",
    how: "«بوياش كۇتۇپخانىسى» دىن بىر رەسىم تاللاڭ. رەڭ، قەلەم قېلىنلىقى ۋە ئۆچۈرگۈچ بىلەن توردا بوياڭ، ئاندىن ساقلاڭ، قەغەزگە بېسىڭ ياكى ھەمبەھرىلەڭ. خالىسىڭىز بوش رەسىمنى چۈشۈرۈپ قەغەزدە بوياتسىڭىزمۇ بولىدۇ.",
    who: "بالىلار، ئاتا-ئانىلار ۋە ئوقۇتقۇچىلار.",
    steps: [
      "كۇتۇپخانىدىن بىر رەسىم تاللاڭ ياكى ئىزدەڭ.",
      "رەڭ ۋە قەلەم قېلىنلىقىنى تاللاپ بوياڭ؛ خاتا بولسا ئۆچۈرگۈچنى ئىشلىتىڭ.",
      "بويالغان رەسىمنى ساقلاڭ ياكى قەغەزگە بېسىڭ.",
      "تىلنى ئۇيغۇرچە، ئىنگلىزچە، تۈركچە ياكى ياپونچىغا ئالماشتۇرۇڭ.",
    ],
    faq: [
      {
        question: "بوياش بەتلىرى ھەقسىزمۇ؟",
        answer:
          "ھەقسىز. بارلىق رەسىملەرنى ھەقسىز بوياش، چۈشۈرۈش ۋە بېسىپ چىقىرىشقا بولىدۇ.",
      },
      {
        question: "قەغەزدە بوياتسام بولامدۇ؟",
        answer:
          "بولىدۇ. رەسىمنى چۈشۈرۈپ ياكى بىۋاسىتە بېسىپ چىقىرىپ، قەغەزدە رەڭلىك قەلەم بىلەن بوياتسىڭىز بولىدۇ.",
      },
    ],
    en: {
      what: "Paint (Colourful World) offers free colouring pages for children. Colour more than 110 line drawings online, or download and print them; it works in Uyghur, English, Turkish and Japanese.",
      why: "Colouring helps children focus and builds creativity. An interface in their mother tongue makes it easy for children to use on their own.",
      how: "Pick a picture from the colouring library. Colour it online with colours, brush sizes and an eraser, then save it, print it or share it. You can also download the blank picture and colour it on paper.",
      who: "Children, parents and teachers.",
      steps: [
        "Pick or search for a picture in the library.",
        "Choose a colour and brush size and start colouring; use the eraser for mistakes.",
        "Save your coloured picture or print it.",
        "Switch the language to Uyghur, English, Turkish or Japanese.",
      ],
      faq: [
        {
          question: "Are the colouring pages free?",
          answer:
            "Yes. Every picture is free to colour, download and print.",
        },
        {
          question: "Can my child colour on paper?",
          answer:
            "Yes. Download the picture or print it directly, then colour it on paper with pencils or crayons.",
        },
      ],
    },
    keywords: [
      "ئۇيغۇرچە بوياش بەتلىرى",
      "بالىلار بوياش رەسىملىرى",
      "Uyghurche boyash",
      "kids colouring pages",
    ],
  },
  41: {
    what: "لايىھە (ئىدراك لايىھە سۇپىسى) — ئۇيغۇرچە تېكىست بىلەن ئىجتىمائىي تاراتقۇ رەسىمى، ئېلان ۋە كارتا لايىھەلەيدىغان تور قورالى. ALKATIP قاتارلىق نۇرغۇن ئۇيغۇرچە خەت نۇسخىسى، قېلىپلار ۋە ئەتلەس، گىرىھ، بادام قاتارلىق ئۇيغۇر نەقىشلىرى بار.",
    why: "كۆپ لايىھە قوراللىرى ئوڭدىن سولغا يېزىلىدىغان ئۇيغۇرچە تېكىستنى توغرا كۆرسىتەلمەيدۇ، ئۇيغۇرچە خەت نۇسخىسىمۇ ئاز. بۇ قورال ئۇيغۇرچە تېكىست ئۈچۈن لايىھەلەنگەن.",
    how: "قېلىپ تاللاڭ ياكى بوش كاتەكتىن باشلاڭ. تېكىست، شەكىل، سىنبەلگە ۋە ئۆزىڭىزنىڭ رەسىمىنى قوشۇڭ؛ «ئۇيغۇر» تاختىسىدىن نەقىش ۋە بېزەكلەرنى قوشالايسىز. قاتلاملارنى باشقۇرۇپ، تەييار لايىھەنى PNG، JPEG ياكى WebP قىلىپ چىقىرىڭ.",
    who: "ئىجتىمائىي تاراتقۇدا ئۇيغۇرچە مەزمۇن ئېلان قىلىدىغانلار، دۇكان ئىگىلىرى، تەشكىلاتلار ۋە لايىھەچىلەر.",
    steps: [
      "قېلىپ ياكى رەسىم چوڭلۇقىنى تاللاڭ.",
      "ئۇيغۇرچە تېكىست يېزىپ، خەت نۇسخىسى، رەڭ ۋە چوڭلۇقىنى تەڭشەڭ.",
      "شەكىل، نەقىش ياكى ئۆزىڭىزنىڭ رەسىمىنى قوشۇڭ.",
      "لايىھەنى PNG، JPEG ياكى WebP قىلىپ چۈشۈرۈڭ.",
    ],
    faq: [
      {
        question: "قانداق ئۇيغۇرچە خەت نۇسخىلىرى بار؟",
        answer:
          "ALKATIP Basma، ALKATIP Elipbe، ALKATIP Gezit ۋە ALKATIP Jornal قاتارلىق نۇرغۇن ئۇيغۇرچە خەت نۇسخىلىرى بار.",
      },
      {
        question: "تېلېفوندا ئىشلىتىشكە بولامدۇ؟",
        answer:
          "بولىدۇ. تېلېفوندا ئېكراننىڭ ئاستىدا قورال بالدىقى چىقىدۇ؛ قورالنى ئەپ قىلىپ قاچىلىۋېلىشقىمۇ بولىدۇ.",
      },
    ],
    en: {
      what: "Design (Idrak Design Studio) is an online tool for designing social media graphics, posters and cards with Uyghur text. It has many Uyghur fonts such as ALKATIP, templates, and Uyghur patterns including etles, girih and badam.",
      why: "Many design tools can't display right-to-left Uyghur text properly, and offer few Uyghur fonts. This tool is built for Uyghur text.",
      how: "Pick a template or start from a blank canvas. Add text, shapes, icons and your own images; the Uyghur panel adds patterns and ornaments. Arrange the layers, then export the finished design as PNG, JPEG or WebP.",
      who: "People who post Uyghur content on social media, shop owners, organisations and designers.",
      steps: [
        "Choose a template or a canvas size.",
        "Write your Uyghur text and set its font, colour and size.",
        "Add shapes, patterns or your own images.",
        "Download the design as PNG, JPEG or WebP.",
      ],
      faq: [
        {
          question: "Which Uyghur fonts are there?",
          answer:
            "Many, including ALKATIP Basma, ALKATIP Elipbe, ALKATIP Gezit and ALKATIP Jornal.",
        },
        {
          question: "Can I use it on a phone?",
          answer:
            "Yes. On a phone a toolbar appears at the bottom of the screen, and you can install the tool as an app.",
        },
      ],
    },
    keywords: [
      "ئۇيغۇرچە لايىھە",
      "ئۇيغۇرچە خەت نۇسخىسى",
      "Uyghurche layihe",
      "Uyghur graphic design tool",
    ],
  },
  42: {
    what: "رېتىم ۋە تىل — مېترونوم رېتىمىغا ئەگىشىپ ئۇيغۇرچە تاۋۇش، بوغۇم ۋە سۆزلەرنى ئاۋاز چىقىرىپ ئوقۇيدىغان مەشىق ئويۇنى. ئاساسىي تاۋۇشلاردىن باشلىنىپ تەدرىجىي قىيىنلىشىدىغان 60 باسقۇچ بار.",
    why: "رېتىمغا ئەگىشىپ ئوقۇش تەلەپپۇزنى ئېنىق، سۆزلەشنى راۋان قىلىشقا ياردەم بېرىدۇ. بالىلار ۋە ئۇيغۇرچە ئۆگىنىۋاتقانلار ئۈچۈن قىزىقارلىق، قەدەممۇ-قەدەم مەشىق.",
    how: "ھەر بىر باسقۇچتا ئېكراندا سەككىز سۆز ياكى بوغۇم چىقىدۇ؛ مېترونوم چېلىنغاندا گەۋدىلەنگەن سۆزنى ئاۋاز چىقىرىپ ئوقۇيسىز. باسقۇچ ئۆرلىگەنسېرى رېتىم تېزلىشىدۇ. ئەركىن ھالەتتە ئۆزىڭىز تاللىغان سۆز تىزىملىكى بىلەن مەشىق قىلالايسىز؛ تەلەپپۇز ھالىتىدە ئاۋازىڭىزنى خاتىرىلىيەلەيسىز. رەڭ تېمىسى ۋە UKIJ خەت نۇسخىلىرىنى تاللىغىلى، نەتىجە ۋە كۈنلۈك سىناقلارغا قاتنىشىپ مۇكاپات ئالغىلى بولىدۇ.",
    who: "ئۇيغۇرچە ئوقۇشنى ئۆگىنىۋاتقان بالىلار، ئائىلىلەر ۋە ئوقۇتقۇچىلار.",
    steps: [
      "باسقۇچ تىزىملىكىدىن بىر باسقۇچ تاللاڭ؛ 1-باسقۇچ ئاساسىي تاۋۇشلاردىن باشلىنىدۇ.",
      "سانىغاندىن كېيىن مېترونوم باشلىنىدۇ.",
      "گەۋدىلەنگەن ھەر بىر سۆزنى رېتىمغا ماس ئاۋاز چىقىرىپ ئوقۇڭ.",
      "باسقۇچ تاماملانغاندا كېيىنكىسىگە ئۆتۈڭ ياكى ئەركىن ھالەتتە ئۆز سۆزلىرىڭىز بىلەن مەشىق قىلىڭ.",
    ],
    faq: [
      {
        question: "ئويۇن ئاۋازىمنى ئاڭلاپ تەلەپپۇزۇمغا باھا بېرەمدۇ؟",
        answer:
          "ياق. ئويۇن ئاۋازىڭىزنى تونۇمايدۇ؛ ئېكراندىكى نەتىجە ۋە رىغبەتلەندۈرۈش سۆزلىرى مەشىقنى داۋاملاشتۇرۇشقا ئىلھام بېرىش ئۈچۈن، ئۇلار تەلەپپۇزغا قويۇلغان باھا ئەمەس. تەلەپپۇزنى ئاتا-ئانا ياكى ئوقۇتقۇچى بىلەن بىللە مەشىق قىلىش ئەڭ ياخشى.",
      },
      {
        question: "تورسىز ئوينىغىلى بولامدۇ؟",
        answer:
          "بولىدۇ. ئويۇننى تېلېفون ياكى كومپيۇتېرغا ئەپ قىلىپ ئورنىتىپ، تورسىزمۇ ئوينىغىلى بولىدۇ.",
      },
    ],
    en: {
      what: "Rhythm Game (Retim we Til) is a practice game in which you read Uyghur sounds, syllables and words aloud to a metronome. It has 60 levels, starting from the basic sounds and growing harder step by step.",
      why: "Reading to a beat helps make pronunciation clear and speech fluent. It is a fun, step-by-step practice for children and anyone learning Uyghur.",
      how: "Each level shows eight words or syllables; when the metronome ticks, read the highlighted word aloud. The beat gets faster as the levels rise. Freestyle mode lets you practise with a word list of your choice, and pronunciation mode lets you record yourself. You can choose colour themes and UKIJ fonts, and earn rewards through achievements and daily challenges.",
      who: "Children, families and teachers working on reading Uyghur.",
      steps: [
        "Pick a level from the list; level 1 starts with the basic sounds.",
        "After the countdown, the metronome starts.",
        "Read each highlighted word aloud in time with the beat.",
        "When the level ends, move on, or practise with your own words in freestyle mode.",
      ],
      faq: [
        {
          question: "Does the game listen to me and rate my pronunciation?",
          answer:
            "No. The game does not recognise your voice; the on-screen results and encouragement are there to keep you practising and are not a rating of your pronunciation. Practising with a parent or teacher works best.",
        },
        {
          question: "Can I play offline?",
          answer:
            "Yes. Install it as an app on your phone or computer and it works without a connection.",
        },
      ],
    },
    keywords: [
      "ئۇيغۇرچە رېتىم ئويۇنى",
      "ئۇيغۇرچە ئوقۇش مەشىقى",
      "Uyghur rhythm reading game",
      "Uyghur pronunciation practice",
    ],
  },
  46: {
    what: "زامان ئىدراك — ئۇيغۇرچە AI قوراللىرى ۋە AI ھەققىدىكى ئۇيغۇرچە ماقالىلەر توپلانغان تور بېكەت. سۆھبەت، يېزىقچىلىق، تەرجىمە، رەسىم ھاسىللاش، رەسىم چوڭايتىش، گرامماتىكا، خەت سەنئىتى ۋە لوگو قوراللىرى بار.",
    why: "AI قوراللىرىنىڭ كۆپىنچىسى ئىنگلىزچە كۆرۈنمە يۈز ۋە ئىنگلىزچە يېتەكچىلىك بىلەن كېلىدۇ. زامان ئىدراك بۇ قوراللارنى ئۇيغۇرچە كۆرۈنمە يۈزدە بىر يەرگە توپلاپ، AI نىڭ تۇرمۇش ۋە خىزمەتكە كۆرسىتىدىغان تەسىرىنى ئۇيغۇرچە ماقالىلەر ئارقىلىق چۈشەندۈرىدۇ.",
    how: "AI قوراللىرى بېتىدىن بىر قورالنى تاللاڭ: سۆھبەت، يازغۇچ (ماقالە، شېئىر، ھېكايە، خەت)، تەرجىمە، رەسىم، چوڭايتىش، گرامماتىكا، خەت سەنئىتى ياكى لوگو. ھەر بىر قورالنى چەكلىك قېتىم ھەقسىز ئىشلىتەلەيسىز؛ قالغان سان بەتتە كۆرسىتىلىدۇ، ئەزالىق پىلانلىرىمۇ بار.",
    who: "ئۇيغۇرچە AI قوراللىرىنى سىناپ كۆرمەكچى بولغانلار، مەزمۇن ئىشلەپچىقارغۇچىلار ۋە AI نىڭ تەرەققىياتىنى ئۇيغۇرچە ئوقۇماقچى بولغانلار.",
    steps: [
      "AI قوراللىرى بېتىنى ئېچىپ، ئېھتىياجىڭىزغا ماس قورالنى تاللاڭ.",
      "تەلىپىڭىزنى يېزىڭ؛ رەسىم قورالىدا ئۇيغۇر كارتون، ئەنئەنىۋى ئۈلگە، ياغ رەسىم ياكى سۇ رەڭ قاتارلىق ئۇسلۇبلارنى تاللىيالايسىز.",
      "ھەقسىز ئىشلىتىش سانى تۈگىسە، تىزىملىتىپ ئەزالىق پىلانلىرىنى كۆرۈڭ.",
      "بلوگ بۆلىكىدە AI ھەققىدىكى ئۇيغۇرچە ماقالىلەرنى ئوقۇڭ.",
    ],
    faq: [
      {
        question: "زامان ئىدراكتا قانداق AI قوراللىرى بار؟",
        answer:
          "سۆھبەت، يازغۇچ (ماقالە، شېئىر، ھېكايە ۋە خەت يېزىش)، تەرجىمە، رەسىم ھاسىللاش، رەسىم چوڭايتىش، گرامماتىكا تەكشۈرۈش، خەت سەنئىتى ۋە لوگو قوراللىرى بار.",
      },
      {
        question: "تەرجىمە قورالى قايسى تىللارنى قوللايدۇ؟",
        answer:
          "ئۇيغۇرچە، ئىنگلىزچە، خەنزۇچە، ئەرەبچە ۋە تۈركچە.",
      },
      {
        question: "زامان ئىدراك ھەقسىزمۇ؟",
        answer:
          "ھەر بىر قورالنى چەكلىك قېتىم ھەقسىز ئىشلىتەلەيسىز ۋە قالغان سان بەتتە كۆرۈنىدۇ. تېخىمۇ كۆپ ئىشلىتىش ئۈچۈن ئەزالىق پىلانلىرى بار.",
      },
    ],
    en: {
      what: "Zaman Idrak brings together Uyghur-language AI tools and Uyghur articles about AI. It offers chat, writing, translation, image generation, image upscaling, grammar, calligraphy and logo tools.",
      why: "Most AI tools come with an English interface and English guidance. Zaman Idrak gathers these tools behind a Uyghur interface and explains, in Uyghur articles, how AI is changing life and work.",
      how: "Choose a tool on the AI tools page: chat, writer (articles, poems, stories, letters), translation, image, upscale, grammar, calligraphy or logo. Each tool can be used free a limited number of times; the page shows how many remain, and membership plans are available.",
      who: "People who want to try AI tools in Uyghur, content creators, and readers who want to follow AI developments in Uyghur.",
      steps: [
        "Open the AI tools page and choose the tool you need.",
        "Write your request; the image tool lets you choose styles such as Uyghur cartoon, traditional pattern, oil painting or watercolour.",
        "When your free uses run out, sign up and look at the membership plans.",
        "Read Uyghur articles about AI in the blog.",
      ],
      faq: [
        {
          question: "Which AI tools does Zaman Idrak offer?",
          answer:
            "Chat, a writer (articles, poems, stories and letters), translation, image generation, image upscaling, grammar checking, calligraphy and logo tools.",
        },
        {
          question: "Which languages does the translation tool support?",
          answer:
            "Uyghur, English, Chinese, Arabic and Turkish.",
        },
        {
          question: "Is Zaman Idrak free?",
          answer:
            "Each tool can be used free a limited number of times, and the remaining count is shown on the page. Membership plans offer more use.",
        },
      ],
    },
    keywords: [
      "زامان ئىدراك",
      "ئۇيغۇرچە AI قوراللىرى",
      "ئۇيغۇرچە AI رەسىم",
      "Zaman Idrak",
      "Uyghur AI tools",
      "Uyghur AI image generator",
    ],
  },
  48: {
    what: "زەررە (زەررىچە) — ئۇيغۇر مەدەنىيىتى ۋە كائىنات مەنزىرىلىرىنى 3D زەررىچىلەر بىلەن كۆرسىتىدىغان ئۆزئارا تەسىرلىك رەقەملىك سەنئەت. ئەتلەس، بادام دوپپا، يىپەك يولى، 12 مۇقام ۋە خوشخەت قاتارلىق 40 تىن ئارتۇق شەكىل بار.",
    why: "ئۇيغۇر نەقىشلىرى ۋە مەدەنىيەت بەلگىلىرىنى زامانىۋى رەقەملىك سەنئەت تىلىدا كۆرسىتىش ياشلارنىڭ قىزىقىشىنى قوزغايدۇ ۋە مەدەنىيەتنى يېڭى شەكىلدە تونۇشتۇرىدۇ.",
    how: "«كۆرۈنۈش تاللاش» تىن بىر شەكىلنى تاللاڭ، زەررىچىلەر شۇ شەكىلگە يىغىلىدۇ. مائۇس، بارماق ياكى تېلېفوننىڭ جىروسكوپى بىلەن ئايلاندۇرۇڭ؛ «قول كونترول» نى ئاچسىڭىز، كامېرا ئالدىدا قولىڭىزنى ھەرىكەتلەندۈرۈپ باشقۇرالايسىز. ئۆزىڭىز تاللىغان سۆزنىمۇ زەررىچىلەر بىلەن كۆرسىتەلەيسىز.",
    who: "رەقەملىك سەنئەت، ئىلىم-پەن ۋە ئۇيغۇر مەدەنىيىتىگە قىزىققان ھەر يېشتىكى كىشىلەر، ئوقۇتقۇچىلار ۋە كۆرگەزمە تەييارلىغۇچىلار.",
    steps: [
      "«كۆرۈنۈش تاللاش» تىن شەكىل تاللاڭ — مەسىلەن، ئەتلەس، سامان يولى ياكى 12 مۇقام.",
      "مائۇس، بارماق ياكى جىروسكوپ بىلەن ئايلاندۇرۇپ چوڭايتىڭ.",
      "«قول كونترول» نى ئېچىپ، كامېرا ئالدىدا قولىڭىز بىلەن باشقۇرۇڭ.",
      "ياقتۇرغان كۆرۈنۈشنى رەسىم قىلىپ ساقلاڭ.",
    ],
    faq: [
      {
        question: "قول كونترولى كامېرانى ئىشلىتەمدۇ؟",
        answer:
          "ئىشلىتىدۇ. قول ھەرىكىتىنى تونۇش MediaPipe ئارقىلىق تور كۆرگۈچىڭىزنىڭ ئىچىدە بولىدۇ. قول كونترولىنى ئاچمىسىڭىز، مائۇس، بارماق ياكى جىروسكوپ بىلەنلا ئىشلىتەلەيسىز.",
      },
      {
        question: "قانداق شەكىللەر بار؟",
        answer:
          "تەبىئەت (سامان يولى، قۇتۇپ نۇرى، دېڭىز، چاقماق)، كائىنات (قۇياش سىستېمىسى، قارا ئۆڭكۈر)، ئىلىم-پەن (ئاتوم، DNA) ۋە ئۇيغۇر مەدەنىيىتى (ئەتلەس، بادام دوپپا، گىلەم دوپپا، يىپەك يولى، گىلەم، خوشخەت، 12 مۇقام).",
      },
    ],
    en: {
      what: "Zerre+ (Zerriche) is interactive digital art that shows Uyghur culture and cosmic scenes in 3D particles. It has more than 40 forms, including etles silk, the badam doppa, the Silk Road, the Twelve Muqams and calligraphy.",
      why: "Showing Uyghur patterns and cultural symbols in the language of modern digital art sparks young people's interest and presents the culture in a new form.",
      how: "Pick a form from the shape menu and the particles gather into it. Turn it with a mouse, a finger or your phone's gyroscope; switch on hand control to steer it by moving your hand in front of the camera. You can also spell out a word of your choice in particles.",
      who: "People of every age interested in digital art, science and Uyghur culture, teachers and exhibition makers.",
      steps: [
        "Pick a form from the shape menu — for example, etles, the Milky Way or the Twelve Muqams.",
        "Rotate and zoom with a mouse, finger or gyroscope.",
        "Turn on hand control and steer it with your hand in front of the camera.",
        "Save the view you like as an image.",
      ],
      faq: [
        {
          question: "Does hand control use the camera?",
          answer:
            "Yes. Hand tracking runs inside your browser with MediaPipe. If you leave hand control off, you can use a mouse, a finger or the gyroscope instead.",
        },
        {
          question: "Which forms are there?",
          answer:
            "Nature (the Milky Way, aurora, ocean, lightning), space (the solar system, a black hole), science (the atom, DNA) and Uyghur culture (etles, the badam doppa, the gilem doppa, the Silk Road, carpet, calligraphy and the Twelve Muqams).",
        },
      ],
    },
    keywords: [
      "زەررىچە",
      "3D زەررىچە سەنئىتى",
      "Zerriche",
      "Uyghur 3D particle art",
    ],
  },
  49: {
    what: "OCR سكانېر — رەسىم ياكى PDF دىكى ئۇيغۇرچە تېكىستنى تونۇپ، كۆچۈرگىلى ۋە تەھرىرلىگىلى بولىدىغان تېكىستكە ئايلاندۇرىدىغان قورال.",
    why: "ئۇيغۇرچە كىتاب، گېزىت ۋە قوليازمىلارنىڭ زور كۆپچىلىكى رەسىم شەكلىدە ساقلانغان. ئۇلارنى تېكىستكە ئايلاندۇرمىغۇچە ئىزدىگىلى، تەھرىرلىگىلى ياكى تەرجىمە قىلغىلى بولمايدۇ — رەقەملىك ساقلاشنىڭ بىرىنچى قەدىمى مۇشۇ.",
    how: "رەسىم ياكى PDF نى سۆرەپ ئەكىرىڭ ياكى تاللاپ يۈكلەڭ. نەتىجىنى ئەرەب يېزىقىدا (UEY) ياكى لاتىن يېزىقىدا (ULY) ئالالايسىز، ئۇنى TXT ياكى ئىزدىگىلى بولىدىغان PDF قىلىپ چۈشۈرەلەيسىز. ئېنىق، تۈز ۋە يورۇق رەسىم ئەڭ ياخشى نەتىجە بېرىدۇ؛ قىڭغىر ياكى غۇۋا رەسىمدە خاتالىق كۆپىيىدۇ.",
    who: "ئۇيغۇرچە ماتېرىيالنى رەقەملەشتۈرۈۋاتقان تەتقىقاتچىلار، كۈتۈپخانىچىلار ۋە كونا كىتابلارنى ساقلاپ قالماقچى بولغانلار.",
    steps: [
      "رەسىم ياكى PDF ھۆججىتىنى قورالغا سۆرەپ ئەكىرىڭ ياكى تاللاپ يۈكلەڭ.",
      "تونۇلغان تېكىستنى تەكشۈرۈپ، خاتا تونۇلغان سۆزلەرنى تۈزىتىڭ.",
      "كېرەك بولسا چىقىرىش يېزىقىنى ئەرەب (UEY) ياكى لاتىن (ULY) قىلىپ ئالماشتۇرۇڭ.",
      "نەتىجىنى TXT ياكى ئىزدىگىلى بولىدىغان PDF قىلىپ چۈشۈرۈڭ.",
    ],
    faq: [
      {
        question: "OCR نېمە؟",
        answer:
          "OCR (Optical Character Recognition) — رەسىمدىكى ھەرپلەرنى تونۇپ، كومپيۇتېر ئوقۇيالايدىغان تېكىستكە ئايلاندۇرىدىغان تېخنىكا. رەسىمدىكى سۆزنى ئىزدىگىلى، كۆچۈرگىلى ۋە تەھرىرلىگىلى بولىدىغان قىلىدۇ.",
      },
      {
        question: "ئۇيغۇرچە OCR نېمە ئۈچۈن قىيىن؟",
        answer:
          "ئۇيغۇر يېزىقى ئەرەب يېزىقىغا ئاساسلانغان بولۇپ، ھەرپلەر بىر-بىرىگە ئۇلىنىپ يېزىلىدۇ ۋە بىر ھەرپنىڭ سۆز بېشى، ئوتتۇرىسى، ئاخىرىدىكى شەكلى ئوخشىمايدۇ. بۇ لاتىن يېزىقىغا سېلىشتۇرغاندا تونۇشنى خېلى مۇرەككەپلەشتۈرىدۇ.",
      },
      {
        question: "OCR سكانېر قايسى تىللارنى تونۇيدۇ؟",
        answer:
          "ئۇيغۇرچىدىن باشقا ئەرەبچە، ئىنگلىزچە، رۇسچە ۋە تۈركچە تېكىستنىمۇ تونۇيدۇ.",
      },
    ],
    en: {
      what: "OCR Scanner recognizes Uyghur text in images and PDFs and turns it into text you can copy and edit.",
      why: "Most Uyghur books, newspapers and manuscripts survive only as images. Until they become text they cannot be searched, edited or translated, so recognition is the first step of digital preservation.",
      how: "Drag in an image or PDF, or choose one to upload. You can take the result in Arabic script (UEY) or Latin script (ULY), and download it as TXT or as a searchable PDF. Clear, straight, well-lit images give the best results; skewed or blurry ones produce more errors.",
      who: "Researchers and librarians digitizing Uyghur material, and anyone who wants to preserve old books.",
      steps: [
        "Drag an image or PDF into the tool, or choose one to upload.",
        "Check the recognized text and correct any misread words.",
        "If needed, switch the output script between Arabic (UEY) and Latin (ULY).",
        "Download the result as TXT or as a searchable PDF.",
      ],
      faq: [
        {
          question: "What is OCR?",
          answer:
            "OCR (optical character recognition) recognizes the letters in an image and turns them into text a computer can read, so the words can be searched, copied and edited.",
        },
        {
          question: "Why is Uyghur OCR difficult?",
          answer:
            "The Uyghur script is based on Arabic script: letters join together, and a letter changes shape at the start, middle and end of a word. That makes recognition considerably harder than for Latin script.",
        },
        {
          question: "Which languages does OCR Scanner recognize?",
          answer:
            "Besides Uyghur, it also recognizes Arabic, English, Russian and Turkish text.",
        },
      ],
    },
    keywords: [
      "ئۇيغۇرچە OCR",
      "رەسىمدىن تېكىست",
      "تېكىست تونۇش",
      "Uyghurche OCR",
      "Uyghur OCR",
      "extract Uyghur text from image",
    ],
  },
  50: {
    what: "ئاۋازنى تېكىستقا — ئۇيغۇرچە سۆزلىگەنلىرىڭىزنى ئاپتوماتىك ھالدا يېزىق تېكىستكە ئايلاندۇرىدىغان قورال.",
    why: "يېزىشتىن سۆزلەش تېز. يىغىن خاتىرىسى، سۆھبەت ۋە دەرس ئاۋازىنى تېكىستكە ئايلاندۇرۇش ۋاقىتنى كۆپ تېجەيدۇ، ھەمدە ئاۋاز ماتېرىيالىنى ئىزدىگىلى بولىدىغان قىلىدۇ.",
    how: "ئاۋاز ھۆججىتىنى يۈكلەڭ ياكى بىۋاسىتە سۆزلەڭ. ئارقا سەپ شاۋقۇنى ئاز، بىر ئادەم ئېنىق سۆزلىگەن ئاۋاز ئەڭ ياخشى نەتىجە بېرىدۇ.",
    who: "ژۇرنالىستلار، ئوقۇغۇچىلار، تەتقىقاتچىلار ۋە كۆپ خاتىرە يازىدىغانلار.",
    steps: [
      "قورالنى ئېچىپ، ئاۋاز ھۆججىتىنى يۈكلەڭ ياكى مىكروفون ئارقىلىق بىۋاسىتە سۆزلەڭ.",
      "ئاۋاز تېكىستكە ئايلىنىپ بولغۇچە ساقلاڭ.",
      "چىققان تېكىستنى ئوقۇپ چىقىپ، كىشى ئىسمى ۋە ئاتالغۇلارنى تەكشۈرۈڭ، ئاندىن كېرەكلىك يەرگە كۆچۈرۈڭ.",
    ],
    faq: [
      {
        question: "ئاۋاز تونۇش (ASR) دېگەن نېمە؟",
        answer:
          "ئاۋاز تونۇش (Automatic Speech Recognition — ASR) سۆزلەنگەن ئاۋازنى يېزىق تېكىستكە ئايلاندۇرىدىغان سۈنئىي ئىدراك تېخنىكىسى. ئۇ يىغىن، سۆھبەت ۋە دەرس ئاۋازلىرىنى تېكىستكە ئايلاندۇرۇشقا ئىشلىتىلىدۇ.",
      },
      {
        question: "تېكىستنىڭ توغرىلىقىنى قانداق ئاشۇرىمەن؟",
        answer:
          "جىمجىت يەردە خاتىرىلەڭ، مىكروفوننى ئاغزىڭىزغا يېقىن تۇتۇڭ ۋە ئېنىق، ئوتتۇراھال سۈرئەتتە سۆزلەڭ. بىر ۋاقىتتا بىرلا ئادەم سۆزلىگەن ئاۋاز ئەڭ ياخشى نەتىجە بېرىدۇ.",
      },
    ],
    en: {
      what: "Voice to Text automatically turns spoken Uyghur into written text.",
      why: "Speaking is faster than typing. Turning meetings, interviews and lectures into text saves a lot of time and makes recordings searchable.",
      how: "Upload an audio file or speak directly. Audio with little background noise and one clear speaker gives the best result.",
      who: "Journalists, students, researchers and anyone who takes a lot of notes.",
      steps: [
        "Open the tool, then upload an audio file or speak into the microphone.",
        "Wait while the audio is converted to text.",
        "Read the result, check names and technical terms, then copy it where you need it.",
      ],
      faq: [
        {
          question: "What is speech recognition (ASR)?",
          answer:
            "Automatic speech recognition (ASR) is AI technology that turns spoken audio into written text. It is used to transcribe meetings, interviews and lectures.",
        },
        {
          question: "How can I get a more accurate transcript?",
          answer:
            "Record somewhere quiet, keep the microphone close and speak clearly at a steady pace. Audio with one speaker at a time gives the best result.",
        },
      ],
    },
    keywords: [
      "ئاۋازنى تېكىستقا ئايلاندۇرۇش",
      "ئۇيغۇرچە ئاۋاز تونۇش",
      "Uyghurche awaz tékistke",
      "Uyghur speech to text",
      "Uyghur voice to text",
    ],
  },
  51: {
    what: "ASR ئاۋاز تونۇش — سۈنئىي ئىدراككە ئاساسلانغان ئاپتوماتىك ئاۋاز تونۇش سىستېمىسى. ئاۋاز ئالدىن تېكىستكە ئايلاندۇرۇلىدىغان تېخنىكىلىق قاتلام.",
    why: "ئاۋاز تونۇش — ئاۋازلىق ياردەمچى، ئاپتوماتىك خەت چۈشۈرۈش ۋە ئاۋاز ئارخىپىنى ئىزدەشنىڭ ئاساسى. ئۇيغۇرچە ئۈچۈن بۇ خىل سىستېما ئاز، شۇڭا ئۆز تىلىمىزغا مەخسۇس قۇرۇلغىنى قىممەتلىك.",
    how: "ئاۋاز ھۆججىتىنى بېرىڭ، سىستېما ئۇنى تېكىستكە ئايلاندۇرۇپ قايتۇرىدۇ. ئېنىق ئېيتىلغان، شاۋقۇنى ئاز ئاۋازدا توغرىلىق سەزگۈر يۇقىرى بولىدۇ.",
    who: "ئاۋاز بىلەن مۇناسىۋەتلىك ئەپ ياسايدىغان پروگراممېرلار، تىل تەتقىقاتچىلىرى ۋە ئاۋاز ئارخىپى بار تەشكىلاتلار.",
    steps: [
      "ئېنىق ئېيتىلغان، شاۋقۇنى ئاز ئاۋاز ھۆججىتىنى تەييارلاڭ.",
      "ئاۋاز ھۆججىتىنى بېرىڭ؛ سىستېما ئۇنى تېكىستكە ئايلاندۇرۇپ قايتۇرىدۇ.",
      "چىققان تېكىستتىكى ئىسىم ۋە ئاتالغۇلارنى تەكشۈرۈڭ.",
    ],
    faq: [
      {
        question: "ASR نېمە؟",
        answer:
          "ASR (Automatic Speech Recognition) — ئىنسان ئاۋازىنى ئاپتوماتىك ھالدا يېزىق تېكىستكە ئايلاندۇرىدىغان تېخنىكا. ئاۋازلىق ياردەمچى، ئاپتوماتىك خەت چۈشۈرۈش ۋە ئاۋاز ئىزدەشنىڭ ئاساسى شۇ.",
      },
      {
        question: "ئۇيغۇرچە ئاۋاز تونۇشنىڭ توغرىلىقى نېمىگە باغلىق؟",
        answer:
          "ئاۋاز سۈپىتى، ئارقا سەپ شاۋقۇنى، شېۋە پەرقى ۋە مودېلنىڭ قانچىلىك ئۇيغۇرچە ئاۋاز بىلەن تەربىيەلەنگەنلىكىگە باغلىق. تۆۋەن مەنبەلىك تىللاردا مودېلنى ئۆز سانلىق مەلۇماتىڭىز بىلەن قايتا تەڭشەش (fine-tuning) نەتىجىنى سەزگۈر ياخشىلايدۇ.",
      },
    ],
    en: {
      what: "ASR Voice Recognition is an AI-based automatic speech recognition system — the technical layer that turns audio into text first.",
      why: "Speech recognition is the basis of voice assistants, automatic transcription and searchable audio archives. Few such systems exist for Uyghur, so one built specifically for the language is valuable.",
      how: "Provide an audio file and the system returns it as text. Accuracy is noticeably higher for clearly spoken audio with little noise.",
      who: "Developers building voice apps, language researchers, and organizations with audio archives.",
      steps: [
        "Prepare a clearly spoken audio file with little background noise.",
        "Provide the audio file; the system returns it as text.",
        "Check names and technical terms in the resulting text.",
      ],
      faq: [
        {
          question: "What is ASR?",
          answer:
            "ASR (automatic speech recognition) is technology that automatically turns human speech into written text. It is the basis of voice assistants, automatic transcription and voice search.",
        },
        {
          question: "What does the accuracy of Uyghur speech recognition depend on?",
          answer:
            "It depends on audio quality, background noise, dialect differences and how much Uyghur speech the model was trained on. For low-resource languages, fine-tuning the model on your own data noticeably improves results.",
        },
      ],
    },
    keywords: [
      "ASR ئۇيغۇرچە",
      "ئاۋاز تونۇش سىستېمىسى",
      "Uyghurche awaz tonush",
      "Uyghur ASR",
      "Uyghur speech recognition",
    ],
  },
  52: {
    what: "تېكىستنى ئاۋازغا — ئۇيغۇرچە يېزىقنى سۈنئىي ئىدراك ئارقىلىق تەبىئىي ئاڭلىنىدىغان ئاۋازغا ئايلاندۇرىدىغان قورال (TTS).",
    why: "ئوقۇشقا قىينىلىدىغانلار، كۆزى ئاجىزلار ۋە ماڭغاچ ئاڭلىماقچى بولغانلار ئۈچۈن تېكىستنى ئاۋازغا ئايلاندۇرۇش مەزمۇننى ئېچىپ بېرىدۇ. بالىلارغا كىتاب ئاڭلىتىشقىمۇ ئىشلىتىلىدۇ.",
    how: "تېكىستنى چاپلاڭ، ئوقۇش ئۇسلۇبىنى تاللاڭ ۋە ئاۋاز ھاسىل قىلىڭ. تىنىش بەلگىلىرىنى توغرا قويۇش ئاۋازنىڭ تەبىئىي ئاڭلىنىشىنى سەزگۈر ياخشىلايدۇ، چۈنكى مودېل تىنىش بەلگىسىگە قاراپ توختايدۇ.",
    who: "كۆزى ئاجىزلار، ئاۋازلىق كىتاب ياسىغۇچىلار، ئوقۇتقۇچىلار ۋە مەزمۇن ئىشلەپچىقارغۇچىلار.",
    steps: [
      "ئۇيغۇرچە تېكىستنى يېزىڭ ياكى چاپلاش تاختىسىدىن چاپلاڭ.",
      "ئوقۇش ئۇسلۇبىنى تاللاڭ.",
      "ئاۋاز ھاسىل قىلىپ قويغۇچتا ئاڭلاڭ، كېرەك بولسا ئاۋاز ھۆججىتىنى چۈشۈرۈڭ.",
      "ئىلگىرى ھاسىل قىلغان ئاۋازلىرىڭىز خاتىرىدە قالىدۇ؛ ئۇلارنى قايتا ئاچالايسىز، قايتا ھاسىل قىلالايسىز ياكى ئۆچۈرەلەيسىز.",
    ],
    faq: [
      {
        question: "TTS نېمە؟",
        answer:
          "TTS (Text to Speech) — يېزىق تېكىستنى ئىنسان ئاۋازىغا ئوخشايدىغان ئاۋازغا ئايلاندۇرىدىغان تېخنىكا. ھازىرقى سۈنئىي ئىدراك مودېللىرى ئاھاڭ ۋە توختاشنىمۇ تەبىئىي قىلالايدۇ.",
      },
      {
        question: "ئۇيغۇرچە ئاۋاز تەبىئىي ئاڭلانمىسا نېمە قىلىمەن؟",
        answer:
          "تېكىستكە پەش ۋە چېكىتنى توغرا قويۇڭ، ئۇزۇن جۈملىنى بۆلۈڭ، ۋە چەت تىلدىن كىرگەن سۆزلەرنى ئۇيغۇرچە تەلەپپۇزى بويىچە يېزىپ بېقىڭ. بۇلار ئاھاڭنى سەزگۈر ياخشىلايدۇ.",
      },
      {
        question: "ھاسىل قىلىنغان ئاۋازنى چۈشۈرەلەمدىم؟",
        answer:
          "بولىدۇ. قويغۇچتىكى چۈشۈرۈش كۇنۇپكىسى ئارقىلىق ئاۋاز ھۆججىتىنى ساقلىۋالالايسىز.",
      },
    ],
    en: {
      what: "Text to Speech (TTS) uses AI to turn written Uyghur into natural-sounding speech.",
      why: "Turning text into speech opens content to people who struggle to read, people with low vision and anyone who wants to listen on the move. It is also used to read books aloud to children.",
      how: "Paste your text, choose a reading style and generate the audio. Correct punctuation makes the voice sound noticeably more natural, because the model pauses at punctuation marks.",
      who: "People with low vision, audiobook makers, teachers and content creators.",
      steps: [
        "Type Uyghur text or paste it from the clipboard.",
        "Choose a reading style.",
        "Generate the audio, listen in the player and download the audio file if you need it.",
        "Audio you generated earlier stays in your history, where you can reopen, regenerate or delete it.",
      ],
      faq: [
        {
          question: "What is TTS?",
          answer:
            "TTS (text to speech) turns written text into speech that sounds like a human voice. Current AI models can also make intonation and pauses sound natural.",
        },
        {
          question: "What if the Uyghur voice does not sound natural?",
          answer:
            "Put commas and full stops in the right places, split long sentences, and try writing loanwords the way they are pronounced in Uyghur. These noticeably improve the intonation.",
        },
        {
          question: "Can I download the generated audio?",
          answer:
            "Yes. Use the download button in the player to save the audio file.",
        },
      ],
    },
    keywords: [
      "تېكىستنى ئاۋازغا",
      "ئۇيغۇرچە ئاۋاز ھاسىللاش",
      "TTS ئۇيغۇرچە",
      "Uyghurche tékist awazgha",
      "Uyghur text to speech",
      "Uyghur TTS",
    ],
  },
  53: {
    what: "تېزلىك سىنىقى — تور كۆرگۈچتىلا چۈشۈرۈش، يۈكلەش، Ping، جىتتىر ۋە يۈكلەنگەندىكى كېچىكىشنى ئۆلچەيدىغان ئۇيغۇرچە تور تېزلىك سىناق قورالى. ئۇيغۇرچە، ئىنگلىزچە، تۈركچە، ياپونچە ۋە خەنزۇچە ئىشلىتىلىدۇ.",
    why: "Mbps سانىنىڭ ئۆزى تورىڭىزنىڭ ۋىدېئو پاراڭ ياكى ئويۇنغا يېتەرلىك ياكى ئەمەسلىكىنى ئېيتىپ بەرمەيدۇ. بۇ سىناق نەتىجىنى «تورىڭىز نېمىلەرنى قىلالايدۇ؟» دېگەن سوئالغا جاۋاب قىلىپ چۈشەندۈرىدۇ.",
    how: "«تېزلىكنى سىناش» نى بېسىڭ. سىناق ئالتە پاراللېل ئېقىم بىلەن چۈشۈرۈش تېزلىكىنى ئۆلچەيدۇ، ئاندىن يۈكلەش ۋە كېچىكىشنى سىنايدۇ. تور تولۇق ئىشلىتىلىۋاتقاندا كېچىكىش قايتا ئۆلچىنىپ A دىن F غىچە باھالىنىدۇ؛ بۇ ۋىدېئو پاراڭنىڭ نېمە ئۈچۈن ئۈزۈلۈپ قالىدىغانلىقىنى چۈشەندۈرىدۇ.",
    who: "ئۆيى ياكى ئىشخانىسىدىكى تورنى تەكشۈرمەكچى، تور تەمىنلىگۈچىسى ۋەدە قىلغان تېزلىك بىلەن سېلىشتۇرماقچى بولغانلار.",
    steps: [
      "«تېزلىكنى سىناش» كۇنۇپكىسىنى بېسىڭ.",
      "سىناق تۈگىگۈچە ساقلاڭ — Ping، چۈشۈرۈش ۋە يۈكلەش ئارقىمۇئارقا ئۆلچىنىدۇ.",
      "«تورىڭىز نېمىلەرنى قىلالايدۇ؟» بۆلىكىدىن تورىڭىزنىڭ 4K ۋىدېئو، ۋىدېئو پاراڭ ۋە توردا ئويۇن ئويناشقا يېتەرلىك ياكى ئەمەسلىكىنى كۆرۈڭ.",
      "نەتىجىنى رەسىم قىلىپ چۈشۈرۈڭ ياكى ئۇلانمىسىنى ئورتاقلىشىڭ.",
    ],
    faq: [
      {
        question: "تورىمنىڭ كۈن بويى قانداق ئۆزگىرىدىغانلىقىنى كۆرگىلى بولامدۇ؟",
        answer:
          "بولىدۇ. «ئۈزلۈكسىز كۆزىتىش» نى باشلىسىڭىز، سىناق بەلگىلەنگەن ۋاقىت ئارىلىقىدا تەكرارلىنىپ، 24 سائەتلىك دىئاگرامما سىزىلىدۇ. بۇنىڭ ئۈچۈن بەتنى ئوچۇق قويۇڭ.",
      },
      {
        question: "سىناق نەتىجىلىرىم ساقلىنامدۇ؟",
        answer:
          "ئالدىنقى سىناقلار پەقەت ئۈسكۈنىڭىزدە 30 كۈن ساقلىنىدۇ. نەتىجىڭىزنى ئومۇمىي ستاتىستىكىغا قوشۇش ئۆز ئىختىيارىڭىز؛ قوشسىڭىز ئىسىمسىز يىغىلىدۇ ۋە IP ئادرېسىڭىز ساقلانمايدۇ.",
      },
    ],
    en: {
      what: "Speed Test is a Uyghur internet speed test that measures download, upload, ping, jitter and latency under load, right in your browser. It works in Uyghur, English, Turkish, Japanese and Chinese.",
      why: "A Mbps figure alone doesn't tell you whether your connection is good enough for video calls or gaming. This test explains the result by showing what your connection can handle.",
      how: "Press \"Start speed test\". The test measures download speed over six parallel streams, then tests upload and latency. Latency is measured again while the line is fully loaded and graded from A to F, which explains why a video call keeps stuttering.",
      who: "Anyone checking the connection at home or at work, or comparing it with the speed their provider promised.",
      steps: [
        "Press the \"Start speed test\" button.",
        "Wait for the test to finish — ping, download and upload are measured in turn.",
        "Check the \"What your connection can handle\" panel to see whether it copes with 4K video, video calls and online gaming.",
        "Save the result as an image, or share its link.",
      ],
      faq: [
        {
          question: "Can I see how my connection changes through the day?",
          answer:
            "Yes. Start continuous monitoring and the test repeats at the interval you set, drawing a 24-hour chart. Keep the page open while it runs.",
        },
        {
          question: "Are my results stored?",
          answer:
            "Your past tests are kept only on your device, for 30 days. Adding your result to the public statistics is optional; if you do, it is collected anonymously and your IP address is not stored.",
        },
      ],
    },
    keywords: [
      "تور تېزلىك سىنىقى",
      "تېزلىك سىنىقى",
      "Uyghurche tor tézlik",
      "internet speed test",
    ],
  },
  58: {
    what: "بازار (قەشقەر بازىرى) — ئۆزىڭىزنىڭ قەشقەر بازىرىنى قۇرىدىغان ئۇيغۇرچە شەھەر قۇرۇش ئويۇنى. كاۋاپ، لەغمەن، پولۇ، سامسا ۋە مانتا دۇكانلىرى، چايخانا، ساپال ۋە يىپەك دۇكانلىرىنى قۇرۇپ، زىيارەتچىلەرنى كۈتۈۋالىسىز.",
    why: "ئويۇن ئارقىلىق ئۇيغۇر بازار مەدەنىيىتى — تاماقلار، ھۈنەر ۋە بىنالار — بىلەن تونۇشۇش قىزىقارلىق ۋە ئېسىدە قالىدىغان ئۇسۇل.",
    how: "ئالدى بىلەن تاش يول سېلىپ، بازار دەرۋازىسىنى قويۇڭ — دەرۋازا بولمىسا زىيارەتچى كەلمەيدۇ. ئاندىن تاماق دۇكانلىرىنى ئېچىپ كىرىم ئېلىڭ، بازارنى بېزەپ چىرايلىق قىلىڭ. ۋەزىپىلەر، كۈندىلىك مۇكاپاتلار، بايرام ۋە كارۋان پائالىيەتلىرى بار.",
    who: "ئۇيغۇرچە ئويۇن ئىزدەۋاتقان بالىلار، ياشلار ۋە ئائىلىلەر.",
    steps: [
      "«يوللار» دىن «تاش يول» نى تاللاپ يول سېلىڭ.",
      "«مەدەنىيەت» تىن «بازار دەرۋازىسى» نى قويۇڭ.",
      "«تاماق» تىن كاۋاپ، لەغمەن ياكى پولۇ دۇكىنى ئېچىڭ.",
      "ۋەزىپىلەرنى ئورۇنلاپ، يېڭى بىنا ۋە بېزەكلەرنى ئېچىڭ.",
    ],
    faq: [
      {
        question: "ئويناش ئۈچۈن ھېسابات كېرەكمۇ؟",
        answer:
          "كېرەك ئەمەس، ھېساباتسىزمۇ ئوينىيالايسىز. ھېساباتىڭىزغا كىرسىڭىز، بازىرىڭىز مۇلازىمېتىردا ساقلىنىدۇ.",
      },
      {
        question: "نېمە ئۈچۈن زىيارەتچى كەلمەيۋاتىدۇ؟",
        answer:
          "بازار دەرۋازىسى قويۇلمىغان بولۇشى مۇمكىن — دەرۋازا بولمىسا زىيارەتچى كەلمەيدۇ. يول سالسىڭىز زىيارەتچىلەر تېزراق ماڭىدۇ، تاماق دۇكانلىرى كىرىم ئېلىپ كېلىدۇ.",
      },
    ],
    en: {
      what: "Bazar (Kashgar Bazaar) is a Uyghur city-building game in which you create your own Kashgar bazaar. Build kebab, laghman, polo, samsa and manta stalls, a teahouse, pottery and silk shops, and welcome visitors.",
      why: "Getting to know Uyghur bazaar culture — its food, crafts and buildings — through a game is fun and memorable.",
      how: "First lay a stone path and place the bazaar gate — without a gate, no visitors come. Then open food stalls to earn income and decorate the bazaar to make it beautiful. There are quests, daily rewards, festivals and caravan events.",
      who: "Children, young people and families looking for a game in Uyghur.",
      steps: [
        "Choose the stone path under Paths and lay a road.",
        "Place the bazaar gate from the Culture category.",
        "Open a kebab, laghman or polo stall from the Food category.",
        "Complete quests to unlock new buildings and decorations.",
      ],
      faq: [
        {
          question: "Do I need an account to play?",
          answer:
            "No, you can play without one. If you sign in, your bazaar is saved on the server.",
        },
        {
          question: "Why aren't any visitors coming?",
          answer:
            "You may not have placed the bazaar gate — without it, no visitors come. Paths help visitors move faster, and food stalls bring in income.",
        },
      ],
    },
    keywords: [
      "قەشقەر بازىرى ئويۇنى",
      "ئۇيغۇرچە ئويۇن",
      "Qeshqer bazari",
      "Kashgar bazaar game",
    ],
  },
  59: {
    what: "كەلگۈسى — رەسىم سىزدۇرۇش ئۈچۈن تەلەپ (prompt) يازىدىغان ئۇيغۇرچە ئىجادىيەت خىزمەت بوشلۇقى. ئىدىيەڭىزنى يېزىپ، ئۇسلۇب، رەڭ، يورۇقلۇق ۋە نىسبەتنى تاللىسىڭىز، تولۇق تەلەپ تۈزۈلىدۇ؛ ئۇنى كۆچۈرۈپ خالىغان رەسىم سىزىش قورالىدا ئىشلىتەلەيسىز.",
    why: "ياخشى تەلەپ يازسىڭىز سۈنئىي ئىدراك تېخىمۇ ياخشى رەسىم سىزىدۇ. بۇ بوشلۇق تەلەپنىڭ ھەر بىر قىسمىنى تاللاش ئارقىلىق تۈزۈشنى ئۆگىتىدۇ ۋە ئاسانلاشتۇرىدۇ.",
    how: "باش بەتتىكى ئاساسىي كۇنۇپكا ياكى يان تاختىدىكى رەسىم بەلگىسى ئىجادىيەت بوشلۇقىنى ئاچىدۇ. ئىدىيەڭىزنى ۋە رەسىمدە بولماسلىقى كېرەك بولغان نەرسىلەرنى يېزىپ، ئۇسلۇب، رەڭ، يورۇقلۇق، نىسبەت ۋە تەپسىلات دەرىجىسىنى تاللاڭ. ئورمان، كىتاب مۇقاۋىسى ۋە كەلگۈسى شەھەر دېگەن تەييار ئۈلگىلەردىن باشلىسىڭىزمۇ بولىدۇ. «كۆرسەتمە قوراللىرى» دا تەلەپنى كۆچۈرەلەيسىز ياكى تېكىست ھۆججىتى قىلىپ چۈشۈرەلەيسىز.",
    who: "سۈنئىي ئىدراك رەسىم قوراللىرىنى ئىشلىتىدىغان لايىھەلىگۈچى، يازغۇچى ۋە ئوقۇغۇچىلار.",
    steps: [
      "ئىجادىيەت بوشلۇقىنى ئېچىڭ.",
      "ئىدىيەڭىزنى يېزىڭ ياكى تەييار ئۈلگىلەرنىڭ بىرىنى تاللاڭ.",
      "ئۇسلۇب، رەڭ، يورۇقلۇق ۋە نىسبەتنى تاللاڭ.",
      "تۈزۈلگەن تەلەپنى كۆچۈرۈڭ ياكى چۈشۈرۈڭ، ياقتۇرغانلىرىنى ساقلاڭ.",
    ],
    faq: [
      {
        question: "بۇ قورال رەسىم سىزامدۇ؟",
        answer:
          "ياق. ئۇ پەقەت تەلەپنى تۈزىدۇ، ھېچقانداق سۈنئىي ئىدراك مۇلازىمىتىگە ئۇلانمايدۇ. تەلەپنى كۆچۈرۈپ، ئۆزىڭىز ئىشلىتىدىغان رەسىم قورالىغا چاپلايسىز.",
      },
      {
        question: "ئىدىيەلىرىم ساقلىنامدۇ؟",
        answer:
          "ھازىرقى ئارگىنال ئۆزلۈكىدىن ساقلىنىدۇ، 12 گىچە ئىدىيەنى ساقلاپ قويغىلى بولىدۇ. ھەممىسى پەقەت شۇ تور كۆرگۈچتە تۇرىدۇ.",
      },
    ],
    en: {
      what: "Kelgusi is a Uyghur creative workspace for writing image prompts. Write your idea, choose a style, palette, lighting and aspect ratio, and it assembles a complete prompt you can copy into any image tool.",
      why: "A better prompt gets a better picture from AI. The workspace teaches and simplifies prompt writing by letting you choose each part of the prompt.",
      how: "Open the creative workspace from the home page's main button or the canvas icon in the sidebar. Write your idea and anything to leave out, then choose the style, palette, lighting, aspect ratio and level of detail. You can also start from the forest, book-cover and future-city presets. The prompt tools let you copy the prompt or download it as a text file.",
      who: "Designers, writers and students who use AI image tools.",
      steps: [
        "Open the creative workspace.",
        "Write your idea, or choose one of the presets.",
        "Pick a style, palette, lighting and aspect ratio.",
        "Copy or download the prompt, and save the ones you like.",
      ],
      faq: [
        {
          question: "Does it draw images?",
          answer:
            "No. It only assembles the prompt and connects to no AI service. Copy the prompt and paste it into the image tool you use.",
        },
        {
          question: "Are my ideas saved?",
          answer:
            "Your current draft is restored automatically, and you can keep up to 12 saved ideas. They stay in that browser only.",
        },
      ],
    },
    keywords: [
      "ئۇيغۇرچە prompt",
      "رەسىم تەلىپى يېزىش",
      "Uyghur prompt builder",
      "AI image prompt workspace",
    ],
  },
  61: {
    what: "ئاددى خاتىرە (FreeNote) — دىققەتنى چېچىۋەتمەي يېزىشقا لايىھەلەنگەن Markdown يېزىش ئەپى. ئۇيغۇرچە قاتارلىق 10 تىلدا ئىشلىتىلىدۇ، يازغانلىرىڭىز تور كۆرگۈچىڭىزدە ساقلىنىدۇ.",
    why: "ئۇزۇن يازما، كۈندىلىك خاتىرە ياكى ماقالە يازغاندا، ئاددىي ۋە تىنچ بەت دىققەتنى يېزىشقا مەركەزلەشتۈرىدۇ.",
    how: "يېڭى ھۆججەت قۇرۇپ يېزىڭ؛ ھۆججەتلەر ساقلىغۇچتا تىزىلىدۇ، ئۇلارنى ئىزدەش ۋە قاداقلاشقا بولىدۇ. جۈملە ياكى ئابزاس دىققىتى، ماشىنكا ھالىتى، ئالدىن كۆرۈش ۋە مۇندەرىجە بار؛ سۆز سانى نىشانىمۇ بەلگىلىيەلەيسىز. يازمىنى Markdown، TXT ياكى HTML قىلىپ چىقىرالايسىز.",
    who: "يازغۇچىلار، ئوقۇغۇچىلار، بلوگچىلار ۋە ھەر كۈنى خاتىرە يازىدىغانلار.",
    steps: [
      "يېڭى ھۆججەت قۇرۇپ، نامىنى يېزىڭ.",
      "دىققەت ھالىتى ياكى ماشىنكا ھالىتىنى ئېچىپ يېزىڭ.",
      "سۆز سانى نىشانى بەلگىلەپ، ئىلگىرىلىشىڭىزنى كۆرۈڭ.",
      "تەييار يازمىنى Markdown، TXT ياكى HTML قىلىپ چىقىرىڭ.",
    ],
    faq: [
      {
        question: "يازغانلىرىم قەيەردە ساقلىنىدۇ؟",
        answer:
          "تور كۆرگۈچىڭىزنىڭ ئۆزىدە ساقلىنىدۇ، ھېسابات ھاجەتسىز. باشقا ئۈسكۈنىگە ئۆزلۈكىدىن ماسلاشمايدۇ، شۇڭا مۇھىم يازمىلارنى چىقىرىپ ساقلاپ قويۇڭ.",
      },
      {
        question: "ئارايۈزنى ئۇيغۇرچە قىلغىلى بولامدۇ؟",
        answer:
          "بولىدۇ. ئۇيغۇرچە بىلەن بىرگە ئىنگلىزچە، نېمىسچە، فىرانسۇزچە، ئىسپانچە، ئىتالىيانچە، رۇسچە، خەنزۇچە، كورېيەچە ۋە پورتۇگالچە بار.",
      },
    ],
    en: {
      what: "Simple Notes (FreeNote) is a Markdown writing app built for distraction-free writing. It works in 10 languages, including Uyghur, and keeps what you write in your browser.",
      why: "When you write long pieces, diaries or articles, a simple, quiet page keeps your attention on the writing.",
      how: "Create a document and write; documents are listed in the library, where you can search and pin them. There are sentence and paragraph focus, a typewriter mode, preview and an outline, and you can set a word-count goal. Export your writing as Markdown, TXT or HTML.",
      who: "Writers, students, bloggers and anyone who writes notes every day.",
      steps: [
        "Create a new document and give it a title.",
        "Turn on focus or typewriter mode and write.",
        "Set a word-count goal and watch your progress.",
        "Export the finished piece as Markdown, TXT or HTML.",
      ],
      faq: [
        {
          question: "Where is my writing stored?",
          answer:
            "In your own browser, with no account needed. It doesn't sync to other devices, so export anything important.",
        },
        {
          question: "Can I switch the interface to Uyghur?",
          answer:
            "Yes. Alongside Uyghur there are English, German, French, Spanish, Italian, Russian, Chinese, Korean and Portuguese.",
        },
      ],
    },
    keywords: [
      "ئۇيغۇرچە خاتىرە ئەپى",
      "Markdown يېزىش",
      "Uyghurche xatire",
      "distraction-free writing app",
    ],
  },
  62: {
    what: "يازغۇچىلار — ئۇيغۇر يازغۇچى، شائىر ۋە ئالىملىرىنىڭ رەقەملىك ئارخىپى. ئابدۇرېھىم ئۆتكۈر، زوردۇن سابىر، زۇنۇن قادىر ۋە پەرھات تۇرسۇن قاتارلىق 20 ئەدىبنىڭ رەسىمى، تەرجىمىھالى ۋە ئەسەرلىرى بار.",
    why: "ئىنتېرنېتتە ئۇيغۇر ئەدىبلىرىنىڭ رەسىملىرى كۆپىنچە كونا ۋە غۇۋا، ئۇچۇرلىرى تارقاق. بۇ ئارخىپ ئۇلارنى بىر يەرگە توپلاپ، ئەدەبىياتىمىزنى كېيىنكى ئەۋلادلارغا تونۇشتۇرىدۇ.",
    how: "ئىسىم بويىچە ئۇيغۇرچە ياكى ئىنگلىزچە ئىزدەڭ، ياكى شائىر، رومانچى، ئالىم، دراماتورگ ۋە مۇخبىر قاتارلىق تۈرلەر بويىچە سۈزۈڭ. بىر ئەدىبنى چەكسىڭىز، تەرجىمىھالى ۋە ئەسەرلىرى ئېچىلىدۇ.",
    who: "ئۇيغۇر ئەدەبىياتىغا قىزىققانلار، ئوقۇغۇچى، ئوقۇتقۇچى ۋە تەتقىقاتچىلار.",
    steps: [
      "ئەدىبنى ئىسمى بىلەن ئۇيغۇرچە ياكى ئىنگلىزچە ئىزدەڭ.",
      "شائىر، رومانچى ياكى ئالىم قاتارلىق تۈرلەر بويىچە سۈزۈڭ.",
      "ئەدىبنىڭ كارتىسىنى چېكىپ تەرجىمىھالى ۋە ئەسەرلىرىنى ئوقۇڭ.",
      "تەتقىقاتتا ئىشلەتمەكچى بولغان ئۇچۇرلارنى باشقا مەنبەلەر بىلەن سېلىشتۇرۇڭ.",
    ],
    faq: [
      {
        question: "رەسىملەر ئەسلى سۈرەتمۇ؟",
        answer:
          "رەسىملەر كونا، غۇۋا سۈرەتلەردىن سۈنئىي ئىدراك ئارقىلىق ئېنىقلاشتۇرۇلۇپ ئەسلىگە كەلتۈرۈلگەن؛ بېكەت بۇنى ئوچۇق ئەسكەرتىدۇ.",
      },
      {
        question: "تەرجىمىھاللار قايسى تىلدا؟",
        answer:
          "ئەدىبلەرنىڭ ئىسمى ئۇيغۇرچە ۋە ئىنگلىزچە، تەرجىمىھالى ۋە ئەسەرلىرى ئىنگلىزچە يېزىلغان.",
      },
    ],
    en: {
      what: "Writers is a digital archive of Uyghur writers, poets and scholars. It has portraits, biographies and works of 20 figures, including Abdurehim Ötkür, Zordun Sabir, Zunun Qadir and Perhat Tursun.",
      why: "Online, portraits of Uyghur writers are often old and blurry, and information about them is scattered. This archive brings them together and introduces Uyghur literature to the next generation.",
      how: "Search by name in Uyghur or English, or filter by role — poet, novelist, scholar, playwright or journalist. Select a writer to open their biography and works.",
      who: "Anyone interested in Uyghur literature, students, teachers and researchers.",
      steps: [
        "Search for a writer by name in Uyghur or English.",
        "Filter by role, such as poet, novelist or scholar.",
        "Select a writer's card to read their biography and works.",
        "Check anything you plan to use in research against other sources.",
      ],
      faq: [
        {
          question: "Are the portraits original photographs?",
          answer:
            "The portraits were restored from old, blurry photographs using AI, and the site says so openly.",
        },
        {
          question: "What language are the biographies in?",
          answer:
            "Names are given in Uyghur and English; the biographies and lists of works are in English.",
        },
      ],
    },
    keywords: [
      "ئۇيغۇر يازغۇچىلار",
      "ئۇيغۇر شائىرلىرى",
      "Uyghur yazghuchilar",
      "Uyghur writers",
      "Uyghur literature",
    ],
  },
  63: {
    what: "ئويۇن ئىدراك — ئۇيغۇر بالىلىرى ئۈچۈن ياسالغان ئويناپ ئۆگىنىش سۇپىسى. ھەرپ، سۆز، ھېكايە، مەدەنىيەت ۋە سان ئۆگىتىدىغان يۈزلىگەن ئويۇن بىر يەرگە توپلانغان.",
    why: "بالىلار ئويۇن ئارقىلىق تېز ۋە خۇشال ئۆگىنىدۇ. قىسقا، رەڭدار پائالىيەتلەر ئۇيغۇرچە ھەرپ ۋە سۆزلەرنى كۈندىلىك ئادەتكە ئايلاندۇرىدۇ؛ يۇلتۇز، مۇكاپات ۋە كۈنلۈك داۋاملىشىش خاتىرىسى بالىلارنى قايتا كېلىشكە ئىلھاملاندۇرىدۇ.",
    how: "ئويۇنلار بۆلىكىدە ئويۇنلارنى تۈرى بويىچە كۆرۈڭ ياكى نامى بويىچە ئىزدەڭ. سۆزلۈك بۆلىكىدە سۆزلەرنىڭ ئۇيغۇرچە، ئىنگلىزچە، ياپونچە ۋە تۈركچىسىنى كۆرەلەيسىز؛ ھېكايە، مەدەنىيەت مۇزېيى ۋە كۈنلۈك خىرىس بۆلەكلىرىمۇ بار.",
    who: "بالىلار، ئۇيغۇرچە ئۆگىنىۋاتقان ئائىلىلەر ۋە ئويۇن ئارقىلىق دەرس ئۆتمەكچى بولغان ئوقۇتقۇچىلار.",
    steps: [
      "ئويۇنلار بۆلىكىنى ئېچىپ، تۈر ياكى ئىزدەش ئارقىلىق بىر ئويۇن تاللاڭ.",
      "ئويۇننى ئويناڭ؛ ئەڭ يۇقىرى نومۇرىڭىز ۋە يۇلتۇزلىرىڭىز تور كۆرگۈچىڭىزدە ساقلىنىدۇ.",
      "كۈنلۈك خىرىستا شۇ كۈننىڭ سۆزى، ئىبارىسى ۋە ئويۇنىنى تاماملاڭ.",
      "ئىلگىرىلەش تاختىسىدىن يۇلتۇز، مۇكاپات ۋە كۈنلۈك داۋاملىشىش خاتىرىڭىزنى كۆرۈڭ.",
    ],
    faq: [
      {
        question: "ئويۇن ئىدراكتا قانداق ئويۇنلار بار؟",
        answer:
          "ھەرپ، سۆز، ئىبارە، سان، ئەستە ساقلاش، رىتىم ۋە مەدەنىيەتكە ئائىت ئۆگىنىش ئويۇنلىرىدىن باشقا، بوياش، ئىملا، ھەرپ يېزىش، سۆز ئىزدەش، باشقاتىش ۋە ھەرىكەت ئويۇنلىرىمۇ بار.",
      },
      {
        question: "قايسى تىللاردا ئىشلىتىشكە بولىدۇ؟",
        answer:
          "كۆرۈنمە يۈزى ئۇيغۇرچە، ئىنگلىزچە، تۈركچە ۋە ياپونچە. سۆزلۈكتىكى ھەر بىر سۆزنىڭ ئۇيغۇرچىسى، ئوقۇلۇشى ۋە ئىنگلىزچە، ياپونچە، تۈركچە تەرجىمىسى بار.",
      },
      {
        question: "بالامنىڭ ئىلگىرىلىشى ساقلىنامدۇ؟",
        answer:
          "ساقلىنىدۇ. نومۇر، يۇلتۇز، مۇكاپات ۋە كۈنلۈك داۋاملىشىش خاتىرىسى شۇ تور كۆرگۈچنىڭ ئۆزىدە ساقلىنىدۇ. باشقا ئۈسكۈنە ياكى باشقا تور كۆرگۈچتە ئاچسىڭىز، ئىلگىرىلەش ئايرىم ھېسابلىنىدۇ.",
      },
    ],
    en: {
      what: "Oyun Idirak is a play-and-learn platform for Uyghur children, with hundreds of games for letters, words, stories, culture and numbers in one place.",
      why: "Children learn quickly and happily through play. Short, colourful activities make Uyghur letters and words part of daily life, and stars, rewards and a daily streak encourage children to come back.",
      how: "Browse games by category in the games section, or search by name. The vocabulary section shows each word in Uyghur, English, Japanese and Turkish, and there are also stories, a culture museum and a daily challenge.",
      who: "Children, families learning Uyghur, and teachers who want to teach through games.",
      steps: [
        "Open the games section and pick a game by category or search.",
        "Play; your best scores and stars are saved in your browser.",
        "Complete the daily challenge's word, phrase and game of the day.",
        "See your stars, rewards and daily streak on the progress dashboard.",
      ],
      faq: [
        {
          question: "What kinds of games are on Oyun Idirak?",
          answer:
            "Besides learning games for letters, words, phrases, numbers, memory, rhythm and culture, there are colouring, spelling, letter-tracing, word-search, puzzle and action games.",
        },
        {
          question: "Which languages can I use?",
          answer:
            "The interface is available in Uyghur, English, Turkish and Japanese. Every vocabulary word has its Uyghur form, pronunciation, and English, Japanese and Turkish translations.",
        },
        {
          question: "Is my child's progress saved?",
          answer:
            "Yes. Scores, stars, rewards and the daily streak are saved in that browser. Opening the site on another device or browser starts separate progress.",
        },
      ],
    },
    keywords: [
      "ئۇيغۇرچە ئويۇنلار",
      "بالىلار ئويۇنى",
      "ئويناپ ئۆگىنىش",
      "Uyghurche oyunlar",
      "Uyghur games for kids",
      "learn Uyghur with games",
    ],
  },
  64: {
    what: "ئىنگلىزچە ئۆگىنىش — ئۇيغۇرچە سۆزلىگۈچىلەر ئۈچۈن ھەقسىز ئىنگلىز تىلى ئۆگىنىش سۇپىسى. گرامماتىكا ئۇيغۇرچە چۈشەندۈرۈلىدۇ؛ سۆز ئۆگىنىش، تەكرارلاش، جۈملە تۈزۈش، سۆزلەش مەشىقى ۋە سۈنئىي ئىدراك ئۇستاز بار.",
    why: "ئىنگلىزچە دەرسلىكلەرنىڭ كۆپىنچىسى باشقا تىللار ئارقىلىق چۈشەندۈرۈلىدۇ. يېڭى ئۇقۇمنى ئانا تىلدا چۈشىنىش ئاسان؛ ئۇيغۇرچە سۆزلىگۈچىلەر كۆپ سادىر قىلىدىغان خاتالىقلارغا ئايرىم دىققەت قىلىش ئۆگىنىشنى تېزلىتىدۇ.",
    how: "«كۈندىلىك» ۋە «سۆزلەر» بەتلىرىدىن يېڭى سۆز ئۆگىنىڭ، «تەكرارلاش» ئۇلارنى ئۇنتۇلاي دېگەندە قايتا كۆرسىتىدۇ. «گرامماتىكا» دەرسلىرى ئۇيغۇرچە چۈشەندۈرۈلىدۇ، «خاتالىقلىرىم» سىزگە كۆپ ئۇچرايدىغان خاتالىقلارنى كۆرسىتىدۇ. «جۈملە» ۋە «سۆزلەش» بىلەن مەشىق قىلىپ، سوئالىڭىزنى «AI ئۇستاز» دىن سوراڭ.",
    who: "ئىنگلىزچە ئۆگەنمەكچى بولغان ئۇيغۇر ئوقۇغۇچىلار، چەتئەلدە ئوقۇماقچى ياكى ئىشلىمەكچى بولغانلار ۋە ئىنگلىزچە ئۆگىنىۋاتقان بالىلار.",
    steps: [
      "«كۈندىلىك» بېتىدىن بۈگۈنكى سۆزلەرنى ئۆگىنىڭ.",
      "«تەكرارلاش» ئارقىلىق ئۆگەنگەن سۆزلەرنى ۋاقتىدا قايتا كۆرۈڭ.",
      "«گرامماتىكا» دەرسىنى ئوقۇپ، «جۈملە» دە مەشىق قىلىڭ.",
      "«سۆزلەش» تە ئاۋازلىق مەشىق قىلىڭ؛ سوئالىڭىز بولسا «AI ئۇستاز» دىن سوراڭ.",
    ],
    faq: [
      {
        question: "ئىنگلىزچە ئۆگىنىش ھەقسىزمۇ؟",
        answer:
          "ھەقسىز. ئۆگىنىش ئىلگىرىلىشىڭىز ئۈسكۈنىڭىزدە ساقلىنىدۇ؛ سۆز، تەكرارلاش، سىناق ۋە گرامماتىكا بۆلەكلىرى ئۈسكۈنىڭىزنىڭ ئۆزىدە ئىشلەيدۇ.",
      },
      {
        question: "بالىلار ئۈچۈن بۆلەك بارمۇ؟",
        answer:
          "بار. «بالىلار» بۆلىكىدە كىچىك بالىلارغا ماس ئىنگلىزچە ئۆگىنىش بار.",
      },
    ],
    en: {
      what: "Uyghur English is a free English learning platform for Uyghur speakers. Grammar is explained in Uyghur, and there is vocabulary learning, spaced review, sentence building, speaking practice and an AI teacher.",
      why: "Most English courses are explained through other languages. New ideas are easier to grasp in your mother tongue, and focusing on the mistakes Uyghur speakers commonly make speeds up learning.",
      how: "Learn new words on the Daily and Words pages, and Review brings them back just before you forget them. Grammar lessons are explained in Uyghur, and My mistakes shows the errors you make most. Practise with Sentences and Speaking, and ask the AI teacher your questions.",
      who: "Uyghur students learning English, people planning to study or work abroad, and children learning English.",
      steps: [
        "Learn today's words on the Daily page.",
        "Use Review to see learned words again at the right time.",
        "Read a grammar lesson and practise in Sentences.",
        "Practise aloud in Speaking, and ask the AI teacher if you have questions.",
      ],
      faq: [
        {
          question: "Is Uyghur English free?",
          answer:
            "Yes. Your progress is saved on your device, and the vocabulary, review, quiz and grammar sections run on the device itself.",
        },
        {
          question: "Is there a section for children?",
          answer:
            "Yes. The Kids section offers English learning suited to young children.",
        },
      ],
    },
    keywords: [
      "ئىنگلىزچە ئۆگىنىش",
      "ئۇيغۇرچە ئىنگلىزچە",
      "Inglizche öginish",
      "learn English in Uyghur",
      "English for Uyghur speakers",
    ],
  },
  65: {
    what: "قەھرىمانلار (يىپەك يولى قوغدىغۇچىلىرى) — تور كۆرگۈچتە ئوينىلىدىغان ھەقسىز ئۇيغۇرچە ھەرىكەت ئويۇنى. تۇغلۇق، مەنسۇر، نۇزۇگۇم، گۈلنار ياكى ئىپارنى تاللاپ، بەش دولقۇن دۈشمەنگە تاقابىل تۇرۇپ، ئاخىرىدا باشلىقنى يېڭىسىز.",
    why: "ئۇيغۇرچە ئويۇنلار ئاز. بۇ ئويۇن ئۇيغۇر قەھرىمانلىرى ۋە يىپەك يولى مەنزىرىلىرىنى ئۆز تىلىمىزدىكى ئويۇنغا ئايلاندۇرۇپ، ياشلارنى مەدەنىيىتىمىزگە يېقىنلاشتۇرىدۇ.",
    how: "ئوينىماقچى بولغان قەھرىماننى تاللاڭ، ھەر بىرىنىڭ ئۆزگىچە ئىقتىدارى بار. WASD ياكى يا ئوق كۇنۇپكىلىرى بىلەن مېڭىڭ، قەھرىمان يېقىندىكى دۈشمەنگە ئۆزلۈكىدىن ھۇجۇم قىلىدۇ. Space بىلەن ئېتىلىڭ، E بىلەن ئىقتىدار ئىشلىتىڭ، Q بىلەن شىپا ئىچىملىكى ئىچىڭ؛ دولقۇنلار ئارىسىدا كۈچەيتىش تاللاڭ.",
    who: "ئۇيغۇرچە ئويۇن ئىزدەۋاتقان ياشلار ۋە ئائىلىلەر.",
    steps: [
      "ئويۇننى باشلاپ، بەش قەھرىماننىڭ بىرىنى تاللاڭ.",
      "دۈشمەن دولقۇنلىرىغا تاقابىل تۇرۇپ، ئالتە خىل نەرسىنى يىغىڭ.",
      "دولقۇنلار ئارىسىدا كۈچەيتىش تاللاڭ.",
      "ئاخىرقى باشلىقنى يېڭىپ، ئەڭ يۇقىرى نومۇرىڭىزنى يېڭىلاڭ.",
    ],
    faq: [
      {
        question: "تېلېفوندا ئوينىغىلى بولامدۇ؟",
        answer:
          "بولىدۇ. تېلېفوندا ئېكران تۇتقۇچى ۋە كۇنۇپكىلار چىقىدۇ؛ كومپيۇتېردا كۇنۇپكا تاختىسى ۋە مائۇس بىلەن ئوينايسىز.",
      },
      {
        question: "كۆپ كىشىلىك ئويناشقا بولامدۇ؟",
        answer:
          "ياق، ئويۇن يالغۇز ئوينىلىدۇ؛ باش بەتتىكى ۋەزىپە ھېكايىلىرى ۋە گۇرۇپپا بىرىكمىلىرى پەقەت ئۇقۇم سۈپىتىدە كۆرسىتىلگەن. ئەڭ يۇقىرى نومۇرىڭىز تور كۆرگۈچىڭىزدە ساقلىنىدۇ.",
      },
    ],
    en: {
      what: "Heroes (Guardians of the Silk Road) is a free Uyghur action game played in the browser. Choose Tughluk, Mansur, Nuzugum, Gulnar or Ipar, survive five enemy waves and defeat the final boss.",
      why: "There are few games in Uyghur. This one turns Uyghur heroes and Silk Road landscapes into a game in our own language and brings young people closer to the culture.",
      how: "Choose your hero; each has a distinct ability. Move with WASD or the arrow keys, and your hero attacks nearby enemies automatically. Dash with Space, use your ability with E and drink a healing potion with Q; pick upgrades between waves.",
      who: "Young people and families looking for a game in Uyghur.",
      steps: [
        "Start the game and choose one of the five heroes.",
        "Survive the enemy waves and collect the six kinds of items.",
        "Pick upgrades between waves.",
        "Defeat the final boss and beat your best score.",
      ],
      faq: [
        {
          question: "Can I play on a phone?",
          answer:
            "Yes. Phones get an on-screen joystick and buttons; on a computer you play with the keyboard and mouse.",
        },
        {
          question: "Is there multiplayer?",
          answer:
            "No, the game is single-player; the mission stories and team line-ups on the home page are shown as concepts only. Your best score is saved in your browser.",
        },
      ],
    },
    keywords: [
      "ئۇيغۇرچە ئويۇن",
      "يىپەك يولى قوغدىغۇچىلىرى",
      "Uyghur heroes game",
      "Guardians of the Silk Road",
    ],
  },
  66: {
    what: "نەقىش — ئۇيغۇر ئەنئەنىۋى نەقىشلىرىنى ئۇيغۇرچە ۋە ئىنگلىزچە تونۇشتۇرىدىغان بېكەت. 20 نەقىش، 35 دوپپا بەلگىسى، شۇنداقلا گىلەم، ئەتلەس، مېمارلىق ۋە ياغاچ ئويمىسىدىكى نەقىش توپلاملىرى بار.",
    why: "نەقىش ئۇيغۇر مەدەنىيىتىنىڭ كۆرۈنۈش تىلى؛ ھەر بىر شەكىلنىڭ ئۆز ئىسمى ۋە مەنىسى بار. بۇ بېكەت شۇ ناملار ۋە مەنىلەرنى ساقلاپ، لايىھەچى، ئوقۇغۇچى ۋە ھۈنەرۋەنلەرگە پايدىلىنىش مەنبەسى بولىدۇ.",
    how: "نەقىشلەرنى گېئومېتىرىيىلىك، ئۆسۈملۈك ياكى ئارىلاش تۈرلەر بويىچە سۈزۈپ كۆرۈڭ؛ ھەر بىرىنى چەكسىڭىز ئىسمى ۋە تەپسىلاتى ئېچىلىدۇ. «دوپپا» بۆلىكىدىكى بەلگىلەرنى چېكىپ مەنىسىنى ئوقۇڭ. EN / ئۇيغۇرچە كۇنۇپكىسى تىل ۋە يۆنىلىشنى ئالماشتۇرىدۇ.",
    who: "ئۇيغۇر نەقىشلىرىگە قىزىققانلار، لايىھەچىلەر، رەسسام ۋە ھۈنەرۋەنلەر، ئوقۇغۇچى ۋە ئوقۇتقۇچىلار.",
    steps: [
      "«نەقىشلەر» بۆلىكىدە نەقىشلەرنى تۈر بويىچە سۈزۈڭ.",
      "بىر نەقىشنى چېكىپ ئىسمى ۋە تەپسىلاتىنى كۆرۈڭ.",
      "«دوپپا» بۆلىكىدىكى بەلگىلەرنى چېكىپ مەنىسىنى ئوقۇڭ.",
      "گىلەم، ئەتلەس، مېمارلىق، بەلگىلەر ۋە ياغاچ ئويمىسى توپلاملىرىنى كۆرۈڭ.",
    ],
    faq: [
      {
        question: "بۇ بېكەتتە نەقىش لايىھەلىگىلى بولامدۇ؟",
        answer:
          "بولمايدۇ. نەقىش لايىھەلەش قورالى ئەمەس، بەلكى نەقىشلەرنىڭ ناملىرى، تۈرلىرى ۋە مەنىلىرىنى تونۇشتۇرىدىغان كۆرگەزمە ۋە پايدىلىنىش مەنبەسى.",
      },
      {
        question: "ئىنگلىزچە ئوقۇغىلى بولامدۇ؟",
        answer:
          "بولىدۇ. بارلىق نام، تۈر ۋە مەنا ئىزاھاتلىرى ئىككى تىللىق؛ EN / ئۇيغۇرچە كۇنۇپكىسى تىلنى ۋە بەتنىڭ يۆنىلىشىنى ئالماشتۇرىدۇ.",
      },
    ],
    en: {
      what: "Neqish introduces traditional Uyghur ornamental motifs in Uyghur and English. It has 20 motifs, 35 doppa symbols, and collections of patterns from carpets, etles silk, architecture and wood carving.",
      why: "Neqish is the visual language of Uyghur culture, and every shape has its own name and meaning. The site keeps those names and meanings, as a reference for designers, students and craftspeople.",
      how: "Filter the motifs by geometric, floral or mixed, and select one to open its name and details. Tap the symbols in the Doppa section to read their meanings. The EN / ئۇيغۇرچە button switches the language and reading direction.",
      who: "Anyone interested in Uyghur ornament, designers, artists and craftspeople, students and teachers.",
      steps: [
        "Filter the motifs by type in the Motifs section.",
        "Select a motif to see its name and details.",
        "Tap the symbols in the Doppa section to read their meanings.",
        "Browse the carpet, etles, architecture, symbol and wood-carving collections.",
      ],
      faq: [
        {
          question: "Can I design patterns on this site?",
          answer:
            "No. It is not a design tool but a gallery and reference that introduces the names, types and meanings of the motifs.",
        },
        {
          question: "Can I read it in English?",
          answer:
            "Yes. Every name, family and meaning note is bilingual, and the EN / ئۇيغۇرچە button switches the language and the page direction.",
        },
      ],
    },
    keywords: [
      "ئۇيغۇر نەقىشلىرى",
      "دوپپا نەقىشى",
      "Uyghur neqishliri",
      "Uyghur patterns",
      "Uyghur motifs",
    ],
  },
  68: {
    what: "OCR — تېكىست ئاجرىتىش: سۈنئىي ئىدراك ئارقىلىق رەسىم ۋە PDF ھۆججەتلىرىدىن تېكىست ئاجرىتىدىغان قورال. 18 دىن ئارتۇق تىلنى، شۇ جۈملىدىن ئۇيغۇرچىنى قوللايدۇ.",
    why: "PDF نىڭ كۆپىنچىسى ئەمەلىيەتتە رەسىم — ئىچىدىكى تېكىستنى ئىزدىگىلىمۇ، كۆچۈرگىلىمۇ بولمايدۇ. كۆپ تىللىق OCR بىر ھۆججەتتە ئۇيغۇرچە بىلەن باشقا تىل ئارىلاش كەلگەندىمۇ ئىشلەيدۇ.",
    how: "رەسىم ياكى PDF نى يۈكلەڭ، تىلنى تاللاڭ ۋە ئاجرىتىلغان تېكىستنى كۆچۈرۈڭ. كۆپ بەتلىك PDF نى بىر قېتىمدا بېرەلەيسىز.",
    who: "ھۆججەت ئارخىپلايدىغان ئىشخانىلار، تەتقىقاتچىلار، ئوقۇغۇچىلار ۋە كۆپ تىللىق ماتېرىيال بىلەن ئىشلەيدىغانلار.",
    steps: [
      "رەسىم ياكى PDF ھۆججىتىنى سۆرەپ ئەكىرىڭ ياكى چېكىپ يۈكلەڭ (20 MB غىچە).",
      "تىلنى ئاپتوماتىك بايقاشقا قالدۇرۇڭ ياكى ئۆزىڭىز تاللاڭ.",
      "تېكىست ئاجرىتىش كۇنۇپكىسىنى بېسىڭ.",
      "نەتىجىنى تەھرىرلەڭ، كۆچۈرۈڭ، چۈشۈرۈڭ ياكى ھەمبەھىرلەڭ؛ بۇرۇنقى نەتىجىلەرنى تارىخ بېتىدىن تاپالايسىز.",
    ],
    faq: [
      {
        question: "PDF دىن ئۇيغۇرچە تېكىستنى قانداق ئالىمەن؟",
        answer:
          "PDF نى OCR قورالىغا يۈكلەڭ ۋە تىل سۈپىتىدە ئۇيغۇرچىنى تاللاڭ. ئەگەر PDF ئەسلىدە تېكىست ھۆججىتى بولسا كۆچۈرسىڭىزلا بولىدۇ؛ سكانېردىن ئۆتكەن رەسىم PDF بولسا OCR زۆرۈر.",
      },
      {
        question: "OCR نەتىجىسىنى قانداق ئېنىقراق قىلىمەن؟",
        answer:
          "رەسىمنى يۇقىرى ئېنىقلىقتا (300 DPI ئەتراپىدا) سكانېردىن ئۆتكۈزۈڭ، بەتنى تۈز قويۇڭ، يورۇقلۇقنى تەڭ قىلىڭ ۋە سايە چۈشمىسۇن. قىڭغىر ۋە غۇۋا رەسىم خاتالىقنىڭ ئەڭ چوڭ سەۋەبى.",
      },
      {
        question: "قانچە تىلنى قوللايدۇ؟",
        answer:
          "18 دىن ئارتۇق تىلنى قوللايدۇ ۋە ئۇيغۇرچە شۇنىڭ ئىچىدە. بۇ ئۇيغۇرچە بىلەن باشقا تىل ئارىلاش كەلگەن ھۆججەتلەرنى بىر تەرەپ قىلىشقا قولايلىق.",
      },
    ],
    en: {
      what: "AI OCR extracts text from images and PDF files using AI. It supports more than 18 languages, including Uyghur.",
      why: "Most PDFs are really images, so the text inside cannot be searched or copied. Multilingual OCR also works when Uyghur and another language appear in the same document.",
      how: "Upload an image or PDF, choose the language and copy the extracted text. You can submit a multi-page PDF in one go.",
      who: "Offices archiving documents, researchers, students and anyone working with multilingual material.",
      steps: [
        "Drag an image or PDF into the tool, or click to upload one (up to 20 MB).",
        "Leave the language on automatic detection or choose it yourself.",
        "Press the button to extract the text.",
        "Edit, copy, download or share the result; earlier results are on the History page.",
      ],
      faq: [
        {
          question: "How do I get Uyghur text out of a PDF?",
          answer:
            "Upload the PDF to the OCR tool and choose Uyghur as the language. If the PDF already contains real text, you can simply copy it; a scanned, image-only PDF needs OCR.",
        },
        {
          question: "How can I make OCR results more accurate?",
          answer:
            "Scan at high resolution (around 300 DPI), keep the page straight, light it evenly and avoid shadows. Skewed and blurry images are the biggest cause of errors.",
        },
        {
          question: "How many languages does it support?",
          answer:
            "It supports more than 18 languages, including Uyghur. That makes it convenient for documents that mix Uyghur with another language.",
        },
      ],
    },
    keywords: [
      "PDF دىن تېكىست ئاجرىتىش",
      "ئۇيغۇرچە OCR",
      "AI OCR",
      "Uyghurche PDF tékist",
      "Uyghur OCR PDF",
      "extract text from PDF Uyghur",
    ],
  },
  69: {
    what: "ئۇيغۇرچە كالېندار — پىلانلىرىڭىزنى يىللىق، ئايلىق، ھەپتىلىك ۋە كۈنلۈك كۆرۈنۈشتە باشقۇرىدىغان، پۈتۈنلەي ئۇيغۇرچە كالېندار. ئاي ۋە ھەپتە كۈنلىرىنىڭ ناملىرى ئۇيغۇرچە، يۆنىلىشى ئوڭدىن سولغا.",
    why: "كۆپىنچە كالېندار ئەپلىرىدە ئۇيغۇرچە يوق. ئۆز تىلىڭىزدا پىلان تۈزۈش كۈندىلىك ئىشلارنى تېخىمۇ ئاسان ۋە يېقىن قىلىدۇ؛ ھېسابات ئېچىشمۇ ھاجەتسىز.",
    how: "«يېڭى پىلان قوشۇش» نى بېسىپ، پىلان تېمىسى، چېسلا، باشلىنىش ۋە ئاخىرلىشىش ۋاقتى، ئورۇن ۋە ئىزاھاتنى كىرگۈزۈڭ. ھەر بىر پىلانغا رەڭ، ئەھمىيەت دەرىجىسى ۋە تەكرارلىنىش (ھەر كۈنى، ھەر ھەپتە، ھەر ئاي ياكى ھەر يىل) بەلگىلىيەلەيسىز. پىلاننى سۆرەپ باشقا كۈنگە ياكى ۋاقىتقا يۆتكىگىلى بولىدۇ.",
    who: "كۈندىلىك ئىشلىرىنى، ئوقۇش ياكى خىزمەت پىلانىنى ئۇيغۇرچە باشقۇرماقچى بولغان ھەممە ئادەم.",
    steps: [
      "يىللىق، ئايلىق، ھەپتىلىك ياكى كۈنلۈك كۆرۈنۈشنى تاللاڭ.",
      "«يېڭى پىلان قوشۇش» نى بېسىپ، پىلان تېمىسى، ۋاقتى ۋە ئورنىنى كىرگۈزۈڭ.",
      "رەڭ، ئەھمىيەت دەرىجىسى ۋە تەكرارلىنىشنى تاللاپ ساقلاڭ.",
      "زاپاسلاش ئۈچۈن پىلانلارنى JSON ياكى iCal ھۆججىتى قىلىپ ساقلاڭ.",
    ],
    faq: [
      {
        question: "پىلانلىرىم قەيەردە ساقلىنىدۇ؟",
        answer:
          "پىلانلار تور كۆرگۈچىڭىزنىڭ ئۆزىدە ساقلىنىدۇ، ھېسابات ئېچىش ھاجەتسىز. شۇڭا ئۇلار باشقا ئۈسكۈنىگە ئۆزلۈكىدىن يۆتكەلمەيدۇ؛ JSON ھۆججىتى قىلىپ زاپاسلاپ، كېيىن قايتا ئوقۇتسىڭىز بولىدۇ.",
      },
      {
        question: "پىلانلىرىمنى باشقا كالېندار ئەپلىرىگە يۆتكىيەلەمدىم؟",
        answer:
          "يۆتكىيەلەيسىز. «ساقلاش / ئوقۇش» تىزىملىكىدىن iCal ھۆججىتى چىقىرىڭ؛ Google Calendar ۋە Outlook قاتارلىق iCal نى قوللايدىغان ئەپلەر بۇ ھۆججەتنى ئوقۇيالايدۇ.",
      },
    ],
    en: {
      what: "Uyghur Calendar is a calendar entirely in Uyghur for managing your plans in year, month, week and day views. Month and weekday names are in Uyghur, and the layout reads right to left.",
      why: "Most calendar apps offer no Uyghur. Planning in your own language makes everyday organisation easier and more personal, and you don't need an account.",
      how: "Press \"Add new plan\" and enter a title, date, start and end times, a location and notes. Give each plan a colour, a priority and a repeat (daily, weekly, monthly or yearly). Drag a plan to move it to another day or time.",
      who: "Anyone who wants to manage daily tasks, study or work plans in Uyghur.",
      steps: [
        "Choose the year, month, week or day view.",
        "Press \"Add new plan\" and enter the title, time and location.",
        "Choose a colour, priority and repeat, then save.",
        "Export your plans as a JSON or iCal file for a backup.",
      ],
      faq: [
        {
          question: "Where are my plans stored?",
          answer:
            "In your own browser, with no account needed. That means they don't move to other devices on their own, so export a JSON file as a backup and import it again later.",
        },
        {
          question: "Can I move my plans to another calendar app?",
          answer:
            "Yes. Export an iCal file from the Save / Import menu; apps that support iCal, such as Google Calendar and Outlook, can import it.",
        },
      ],
    },
    keywords: [
      "ئۇيغۇرچە كالېندار",
      "ئۇيغۇرچە پىلان",
      "Uyghurche kalendar",
      "Uyghur calendar",
    ],
  },
  70: {
    what: "سۈنئىي ئەقىل مودېلى — ئۇيغۇرچىنى ئاساس قىلغان UyghurAI مودېل ئائىلىسىنى تونۇشتۇرىدىغان تور بېكەت. تەكلىماكان، مەشرەپ، ئەتلەس، لوپنۇر، كرورەن، تارىم، مۇقام ۋە دوپپا قاتارلىق سەككىز مودېلنىڭ مەقسىتى، ئىقتىدار يۆنىلىشى ۋە يول خەرىتىسى بايان قىلىنىدۇ.",
    why: "ئومۇمىي AI مودېللىرى ئۇيغۇرچىدا ئاجىز، چۈنكى ئۇلارنىڭ تەربىيەلىنىش سانلىق مەلۇماتىدا ئۇيغۇرچە ئاز. ئۇيغۇرچىنى ئاساس قىلىپ لايىھەلەنگەن مودېل ئائىلىسى پاراڭ، ئاگېنت، لايىھە، رەسىم، خەت ۋە ئاۋاز قاتارلىق ساھەلەردە بۇ بوشلۇقنى تولدۇرۇشنى مەقسەت قىلىدۇ.",
    how: "مودېللار بېتىدىن ھەر بىر مودېلنىڭ مەقسىتى ۋە يول خەرىتىسىنى ئوقۇڭ، كۆرسەتمە بەتلىرىدە ئۇلارنىڭ قانداق ئىشلەيدىغانلىقىنى كۆرۈڭ. بۇ مودېللار تېخى ئاممىغا ئېلان قىلىنمىغان؛ ئالدىن سىناشقا قاتناشماقچى بولسىڭىز كۈتۈش تىزىملىكىگە تىزىملىتىڭ.",
    who: "AI ئەپ ياسايدىغان پروگراممېرلار، تىل تېخنىكىسى تەتقىقاتچىلىرى ۋە قايسى مودېلنى ئىشلىتىشنى قارار قىلماقچى بولغان تەشكىلاتلار.",
    steps: [
      "مودېللار بېتىنى ئېچىپ، سەككىز مودېلنىڭ قايسى ساھەگە قارىتىلغانلىقىنى كۆرۈڭ.",
      "ئۆزىڭىزگە مۇناسىۋەتلىك مودېلنىڭ ئايرىم بېتىدىن ئۇنىڭ يول خەرىتىسىنى ئوقۇڭ.",
      "ئالدىن سىناش ئىمكانىيىتىگە ئېرىشمەكچى بولسىڭىز، كۈتۈش تىزىملىكىگە تىزىملىتىڭ.",
    ],
    faq: [
      {
        question: "ئۇيغۇرچە ئۈچۈن قايسى مودېل ياخشى؟",
        answer:
          "بىرلا جاۋاب يوق. ئومۇمىي ئۆلچەملەر (benchmark) ئۇيغۇرچە ئىقتىدارنى ئۆلچىمەيدۇ، شۇڭا ئۆز ۋەزىپىڭىزدىن 20-50 مىسال ئېلىپ بىر نەچچە مودېلنى ئۆزىڭىز سېلىشتۇرۇش ئەڭ توغرا ئۇسۇل.",
      },
      {
        question: "UyghurAI مودېللىرىنى ھازىر ئىشلىتەلەمدىم؟",
        answer:
          "ياق. تەكلىماكان، مەشرەپ، ئەتلەس، لوپنۇر، كرورەن، تارىم، مۇقام ۋە دوپپا تېخى ئېلان قىلىنمىغان پىلانلانغان مودېللار. تور بېكەتتىكى بەتلەر ئۇلارنىڭ يۆنىلىشىنى چۈشەندۈرىدۇ؛ ئالدىن سىناشقا قاتنىشىش ئۈچۈن كۈتۈش تىزىملىكى بار.",
      },
    ],
    en: {
      what: "AI Model is the website for the UyghurAI model family, a set of Uyghur-first models. It describes the purpose, intended capabilities and roadmap of eight models: Taklimakan, Meshrep, Atlas, Lopnur, Kiroran, Tarim, Muqam and Doppa.",
      why: "General-purpose AI models are weak in Uyghur because their training data contains little Uyghur. A Uyghur-first model family aims to close that gap across chat, agents, design, images, script and voice.",
      how: "Read each model's purpose and roadmap on the models page, and see how they are meant to work on the demo pages. The models have not been released to the public yet; join the waitlist if you want early access.",
      who: "Developers building AI apps, language-technology researchers, and organizations deciding which model to use.",
      steps: [
        "Open the models page to see which area each of the eight models targets.",
        "Read the roadmap on the page of the model that matters to you.",
        "Join the waitlist if you want early access.",
      ],
      faq: [
        {
          question: "Which model is best for Uyghur?",
          answer:
            "There is no single answer. General benchmarks do not measure Uyghur ability, so the most reliable method is to take 20–50 examples from your own task and compare several models yourself.",
        },
        {
          question: "Can I use the UyghurAI models now?",
          answer:
            "No. Taklimakan, Meshrep, Atlas, Lopnur, Kiroran, Tarim, Muqam and Doppa are planned models that have not been released. The site explains their direction, and there is a waitlist for early access.",
        },
      ],
    },
    keywords: [
      "ئۇيغۇرچە AI مودېل",
      "مودېل سىناش",
      "Uyghurche AI model",
      "Uyghur language model",
      "Uyghur LLM",
    ],
  },
  71: {
    what: "ياردەمچى ئورلاشتۇرغۇچ — سۈنئىي ئىدراك ئاگېنتلىرىنى سۆرەپ قويۇش ئارقىلىق ئۆز-ئارا ئۇلاپ، ئىش ئېقىمى قۇرىدىغان كۆرۈنمە سۇپا.",
    why: "بىر AI مودېلىغا بىر سوئال بېرىش ئاددىي؛ ئەمما كۆپ باسقۇچلۇق خىزمەتنى — ئۇچۇر يىغىش، تەھلىل قىلىش، دوكلات يېزىش — ئاپتوماتلاشتۇرۇش ئۈچۈن ئاگېنتلارنى ئۇلاش كېرەك. كود يازماي تۇرۇپ بۇنى قۇرالايدىغان بولۇش توسالغۇنى تۆۋەنلىتىدۇ.",
    how: "ئاگېنت ئامبىرىدىن تەتقىقاتچى، ئانالىزچى، يازغۇچى، كودلىغۇچى، تەكشۈرگۈچى ياكى خۇلاسىلىگۈچى ئاگېنتنى تاختىغا سۆرەڭ ۋە ئۇلارنى چىزىق بىلەن ئۇلاڭ. شەرتلىك تارماق ۋە ئادەم تەستىقى دەرۋازىسى قوشالايسىز. ئەقلىي ئېقىم قۇرغۇچقا نىشانىڭىزنى يازسىڭىز، ئۇ سىزگە بىر ئېقىم قۇرۇپ بېرىدۇ.",
    who: "خىزمىتىنى ئاپتوماتلاشتۇرماقچى بولغان كىچىك سودىگەرلەر، مەزمۇن ئىشلەپچىقارغۇچىلار ۋە AI ئېقىمى قۇرۇۋاتقان پروگراممېرلار.",
    steps: [
      "«ئەقلىي ئېقىم قۇرغۇچ» نى ئېچىپ نىشانىڭىزنى يېزىڭ، ياكى ئاگېنت ئامبىرىدىن ئاگېنتلارنى تاختىغا سۆرەڭ.",
      "ئاگېنتلارنى باشلاش ۋە ئاخىرلىشىش تۈگۈنلىرى ئارىسىدا چىزىق بىلەن ئۇلاڭ؛ كېرەك بولسا شەرتلىك تارماق ياكى تەستىق دەرۋازىسى قوشۇڭ.",
      "«خىزمەت ئېقىمىنى ئىجرا قىلىش» نى بېسىپ ۋەزىپىنى كىرگۈزۈڭ، ئاندىن ئىجرا ۋاقىت جەدۋىلىدىن ھەر بىر باسقۇچنى كۆزىتىڭ.",
      "ئېقىم ياخشى ئىشلىسە ئۇنى ساقلاڭ؛ دىئاگنوستىكا بۆلىكى خاتالىقلارنى كۆرسىتىپ بېرىدۇ.",
    ],
    faq: [
      {
        question: "AI ئاگېنت نېمە؟",
        answer:
          "AI ئاگېنت — پەقەت جاۋاب يازىدىغان ئەمەس، بەلكى قورال ئىشلىتىپ ۋەزىپىنى ئۆزى ئورۇنلايدىغان سىستېما. ئۇ پىلان تۈزىدۇ، قەدەم-قەدەم ئىجرا قىلىدۇ ۋە نەتىجىنى تەكشۈرۈپ ئۆزىنى تۈزىتىدۇ.",
      },
      {
        question: "ياردەمچى ئورلاشتۇرغۇچتا قانداق ئاگېنتلار بار؟",
        answer:
          "تەتقىقاتچى، ئانالىزچى، يازغۇچى، كودلىغۇچى، تەكشۈرگۈچى ۋە خۇلاسىلىگۈچى ئاگېنتلار بار. ئۇلارنى باشلاش، ئاخىرلىشىش، شەرت ۋە تەستىق دەرۋازىسى تۈگۈنلىرى بىلەن بىرلەشتۈرۈپ ئېقىم قۇرىسىز.",
      },
      {
        question: "ئېقىم ئىجرا بولۇۋاتقاندا ئادەم ئارىلىشالامدۇ؟",
        answer:
          "ئارىلىشالايدۇ. ئېقىمغا تەستىق دەرۋازىسى قويسىڭىز، ئىجرا شۇ يەرگە كەلگەندە توختاپ، سىزنىڭ تەستىقىڭىزنى ساقلايدۇ.",
      },
    ],
    en: {
      what: "Yardem is a visual platform for building workflows by dragging AI agents onto a canvas and connecting them.",
      why: "Asking one AI model one question is simple, but automating multi-step work — gathering information, analysing it, writing a report — means connecting agents. Being able to build that without writing code lowers the barrier.",
      how: "Drag researcher, analyst, writer, coder, reviewer or summarizer agents from the agent library onto the canvas and connect them with lines. You can add conditional branches and human approval gates. Describe your goal in the smart flow builder and it drafts a workflow for you.",
      who: "Small businesses, content creators and developers who want to automate their work with AI.",
      steps: [
        "Open the smart flow builder and describe your goal, or drag agents from the agent library onto the canvas.",
        "Connect the agents between the start and end nodes; add a conditional branch or an approval gate if needed.",
        "Press Run workflow, enter the task, and follow each step on the execution timeline.",
        "Save the workflow once it works; the diagnostics panel points out problems.",
      ],
      faq: [
        {
          question: "What is an AI agent?",
          answer:
            "An AI agent is a system that does more than write an answer: it uses tools to carry out a task itself. It makes a plan, works step by step, and checks and corrects its own results.",
        },
        {
          question: "Which agents does Yardem offer?",
          answer:
            "Researcher, analyst, writer, coder, reviewer and summarizer agents. You combine them with start, end, condition and approval-gate nodes to build a workflow.",
        },
        {
          question: "Can a person step in while a workflow runs?",
          answer:
            "Yes. Put an approval gate in the workflow and the run pauses there until you approve it.",
        },
      ],
    },
    keywords: [
      "AI ئاگېنت",
      "ئىش ئېقىمى ئاپتوماتلاشتۇرۇش",
      "Uyghurche AI agent",
      "AI agent workflow",
      "AI automation Uyghur",
    ],
  },
  72: {
    what: "ئېلىپبە — ئۇيغۇر ئېلىپبەسىدىكى 32 ھەرپنى رەسىم، تەلەپپۇز ئاۋازى، مىسال سۆز ۋە ھەرپ شەكىللىرى ئارقىلىق ئۆگىتىدىغان سۇپا.",
    why: "ئۇيغۇر يېزىقى ئەرەب يېزىقىغا ئاساسلانغان بولۇپ، ھەرپلەر ئۇلىنىپ يېزىلىدۇ ۋە بىر ھەرپنىڭ ئورنىغا قاراپ شەكلى ئۆزگىرىدۇ. بۇنى مەشىقسىز ئۆزلەشتۈرۈش تەس، شۇڭا ئېلىپبە — ئوقۇش ۋە يېزىشنىڭ بىرىنچى قەدىمى.",
    how: "ھەرپ كارتىسىنى ئۆرۈپ، ھەرپنىڭ سۆزدىكى ئورنىغا قاراپ ئۆزگىرىدىغان شەكىللىرىنى كۆرۈڭ ۋە تەلەپپۇزىنى ئاڭلاڭ. سوزۇق ۋە ئۈزۈك تاۋۇشلارنى ئايرىم كۆرەلەيسىز. بىر كۈندە بىر نەچچە ھەرپ يېتەرلىك.",
    who: "بالىلار، ئۇيغۇرچە ئوقۇشنى يېڭىدىن باشلىغانلار، ئاتا-ئانىلار، ئوقۇتقۇچىلار ۋە چەت ئەلدە ئۆسكەن ئۇيغۇر ئائىلىلىرىنىڭ پەرزەنتلىرى.",
    steps: [
      "ھەرپلەر بېتىنى ئېچىپ، ئېلىپبەدىكى 32 ھەرپنى كۆرۈڭ.",
      "سوزۇق ياكى ئۈزۈك تاۋۇش سۈزگۈچىنى تاللاڭ، ياكى ئىختىيارىي بىر ھەرپ تاللىتىڭ.",
      "كارتىنى ئۆرۈپ ھەرپنىڭ شەكىللىرىنى كۆرۈڭ ۋە تەلەپپۇزىنى ئاڭلاڭ.",
      "ھەرپنىڭ ئايرىم بېتىنى ئېچىپ، ئۇنى قايتا-قايتا ئاڭلاپ تەكرارلاڭ.",
    ],
    faq: [
      {
        question: "ئۇيغۇر ئېلىپبەسىدە قانچە ھەرپ بار؟",
        answer:
          "ھازىر ئىشلىتىلىۋاتقان ئەرەب يېزىقىغا ئاساسلانغان ئۇيغۇر ئېلىپبەسىدە 32 ھەرپ بار — 8 سوزۇق تاۋۇش ۋە 24 ئۈزۈك تاۋۇش. ھەر بىر تاۋۇشنىڭ ئۆز ھەرپى بولغاچقا، يېزىلىشى بىلەن ئوقۇلۇشى بىردەك.",
      },
      {
        question: "ئۇيغۇر ھەرپلىرىنىڭ نەچچە خىل شەكلى بار؟",
        answer:
          "كۆپ ھەرپنىڭ سۆزدىكى ئورنىغا قاراپ تۆت خىل شەكلى بار: يالغۇز، سۆز بېشى، سۆز ئوتتۇرىسى ۋە سۆز ئاخىرى. بەزى ھەرپلەر كەينىدىكى ھەرپكە ئۇلانمايدۇ، شۇڭا ئۇلارنىڭ شەكلى ئازراق بولىدۇ.",
      },
    ],
    en: {
      what: "Elipbe teaches the 32 letters of the Uyghur alphabet through illustrations, pronunciation recordings, example words and letter forms.",
      why: "Uyghur script is based on Arabic script: letters join, and a letter changes shape depending on its position. That is hard to master without practice, so the alphabet is the first step to reading and writing.",
      how: "Flip a letter card to see how the letter changes shape with its position in a word, and listen to its pronunciation. You can view vowels and consonants separately. A few letters a day are enough.",
      who: "Children, beginners learning to read Uyghur, parents, teachers, and children of Uyghur families growing up abroad.",
      steps: [
        "Open the letters page to see all 32 letters of the alphabet.",
        "Choose the vowel or consonant filter, or let the site pick a random letter.",
        "Flip a card to see the letter's forms and hear its pronunciation.",
        "Open the letter's own page and listen to it again as you practise.",
      ],
      faq: [
        {
          question: "How many letters are in the Uyghur alphabet?",
          answer:
            "The Arabic-based Uyghur alphabet in use today has 32 letters: 8 vowels and 24 consonants. Each sound has its own letter, so words are read the way they are written.",
        },
        {
          question: "How many forms does a Uyghur letter have?",
          answer:
            "Most letters have four forms depending on their position: isolated, initial, medial and final. Some letters do not join to the letter after them, so they have fewer forms.",
        },
      ],
    },
    keywords: [
      "ئۇيغۇر ئېلىپبەسى",
      "ئۇيغۇرچە ھەرپ ئۆگىنىش",
      "Uyghur élipbe",
      "Uyghur alphabet",
      "Uyghur letters",
      "ئېلىپبە",
      "ئۇيغۇرچە ئېلىپبە",
      "ئېلىپبە ئۆگىنىش",
      "ئېلىپبە بېتى",
      "Elipbe",
      "Uyghur alphabet for kids",
    ],
  },
  73: {
    what: "مودا (ئۇيغۇر مىراس مودا ئارخىپى) — كۇچا، خوتەن، قەشقەر، تۇرپان قاتارلىق 12 بوستانلىقتىكى ئۇيغۇر ئاياللىرىنىڭ ئەنئەنىۋى كىيىملىرىنى توپلىغان رەقەملىك ئارخىپ. 32 كىيىم كۆرۈنۈشى ۋە 77 سۈرەت بار.",
    why: "ھەر بىر يۇرتنىڭ كىيىم شەكلى، باش كىيىمى، زىننىتى ۋە رەڭلىرى ئۆزگىچە. بۇ ئارخىپ ئۇلارنى بىر يەرگە توپلاپ، يۇرتلار ئارىسىدىكى پەرقنى كۆرۈشنى ۋە بۇ مىراسنى ئۆگىنىشنى ئاسانلاشتۇرىدۇ.",
    how: "«بوستانلىق ئاتلىسى» دا يۇرتتىن يۇرتقا يۆتكىلىپ، شۇ يۇرتنىڭ كىيىملىرىنى ئېچىڭ، ياكى كاتالوگنى رايون، كىيىم ۋە رەڭ بويىچە ئىزدەڭ. «ئۈچ كۆرۈنۈش ستۇدىيىسى» بىر كىيىمنىڭ پايدىلىنىش سۈرىتى، 3D قايتا قۇرۇلمىسى ۋە قاتلام سىزمىسىنى يانمۇيان سېلىشتۇرىدۇ.",
    who: "ئۇيغۇر كىيىم مەدەنىيىتىگە قىزىققانلار، كىيىم لايىھەچىلىرى، تەتقىقاتچى ۋە ئوقۇغۇچىلار.",
    steps: [
      "بوستانلىق ئاتلىسىدىن بىر يۇرتنى تاللاڭ.",
      "كاتالوگنى رايون، كىيىم ياكى رەڭ بويىچە ئىزدەڭ.",
      "بىر كىيىمنى ئېچىپ، كىيىم، باش كىيىم، زىننەت، ئاياغ ۋە رەڭ تەپسىلاتىنى كۆرۈڭ.",
      "ئۈچ كۆرۈنۈش ستۇدىيىسىدا پايدىلىنىش سۈرىتى، 3D كۆرۈنۈش ۋە قاتلام سىزمىسىنى سېلىشتۇرۇڭ.",
    ],
    faq: [
      {
        question: "3D سۈرەتلەر ئەسلىي كىيىملەرنىڭ سۈرىتىمۇ؟",
        answer:
          "ياق. 3D قايتا قۇرۇلمىلار سۈنئىي ئىدراك ياردىمىدە ياسالغان، چۈشەندۈرۈش خاراكتېرلىك ئۆگىنىش ۋاسىتىسى بولۇپ، ئارخىپتا بۇ ئوچۇق ئەسكەرتىلگەن. ھەر بىرىنى پايدىلىنىش سۈرىتى بىلەن سېلىشتۇرۇپ كۆرگىلى بولىدۇ.",
      },
      {
        question: "قايسى تىللاردا ئوقۇغىلى بولىدۇ؟",
        answer:
          "ئالتە تىلدا: ئۇيغۇرچە (ئەرەب، لاتىن ۋە سلاۋىيان يېزىقىدا)، ئىنگلىزچە، ياپونچە ۋە تۈركچە.",
      },
    ],
    en: {
      what: "Fashion (Uyghur Heritage Fashion Archive) is a digital archive of traditional Uyghur women's dress from 12 oasis regions, including Kucha, Khotan, Kashgar and Turpan. It holds 32 looks and 77 images.",
      why: "Every region has its own cut, headwear, ornament and colours. The archive brings them together, so you can see how the regions differ and learn about this heritage more easily.",
      how: "Travel from oasis to oasis in the Oasis atlas and open that region's dress, or search the catalogue by region, garment and colour. The Three-view studio compares a look's reference image, 3D reconstruction and garment diagram side by side.",
      who: "Anyone interested in Uyghur dress, fashion designers, researchers and students.",
      steps: [
        "Choose a region in the Oasis atlas.",
        "Search the catalogue by region, garment or colour.",
        "Open a look to see its garments, headwear, ornaments, footwear and colours.",
        "Compare the reference image, 3D view and garment diagram in the Three-view studio.",
      ],
      faq: [
        {
          question: "Are the 3D images photographs of real garments?",
          answer:
            "No. The 3D reconstructions are AI-assisted, interpretive study aids, and the archive says so openly. You can compare each one with its reference image.",
        },
        {
          question: "Which languages can I read it in?",
          answer:
            "Six: Uyghur in Arabic, Latin and Cyrillic script, English, Japanese and Turkish.",
        },
      ],
    },
    keywords: [
      "ئۇيغۇر مىللىي كىيىملىرى",
      "ئۇيغۇر مودا",
      "Uyghur milliy kiyimliri",
      "Uyghur traditional dress",
      "Uyghur fashion",
    ],
  },
  74: {
    what: "ئىشىك — ئەنئەنىۋى ئۇيغۇر ئىشىكلىرىنىڭ رەڭگى، ئويما نەقىشلىرى، ھويلا مېمارچىلىقى ۋە يىپەك يولى كۆرۈنمە مەدەنىيىتىنى تونۇشتۇرىدىغان مەدەنىي مىراس تور بېكىتى. ئۇيغۇرچە، ئىنگلىزچە، ياپونچە ۋە تۈركچە ئوقۇغىلى بولىدۇ.",
    why: "ئۇيغۇر ئىشىكلىرى ھويلا ئۆيلىرىنىڭ چىرايى؛ ئۇلارنىڭ رەڭگى ۋە نەقىشى ياغاچ ئويمىچىلىق ھۈنىرىنى ۋە مەدەنىي كىملىكنى ئەكس ئەتتۈرىدۇ. ئۇلارنى خاتىرىلەش ۋە تونۇشتۇرۇش بۇ ھۈنەرنى ساقلاشقا ياردەم بېرىدۇ.",
    how: "ئىشىك كۆرگەزمىسىدىكى ھەر بىر ئىشىكنىڭ رەڭ تاختىسى، نەقىش تەھلىلى ۋە سىمۋوللۇق مەنىسىنى ئوقۇڭ. ئۈچ ئۆلچەملىك كۆرگۈچتە ئالتە ئىشىك ئۇسلۇبى ۋە ئالتە رەڭنى ئالماشتۇرۇپ، ئىشىكنى ئايلاندۇرۇپ كۆرۈڭ؛ كېسىم ئۈلگىسىدە ئىشىكنىڭ 10 قەۋەتلىك قۇرۇلمىسىنى ئايرىپ كۆرەلەيسىز.",
    who: "ئۇيغۇر مېمارچىلىقى ۋە نەقىش سەنئىتىگە قىزىققانلار، لايىھەچىلەر، ياغاچچىلار ۋە ئوقۇغۇچىلار.",
    steps: [
      "ئىشىك كۆرگەزمىسىدىن بىر ئىشىكنى ئېچىپ، رەڭ ۋە نەقىش تەھلىلىنى ئوقۇڭ.",
      "ئۈچ ئۆلچەملىك كۆرگۈچتە ئىشىك ئۇسلۇبى ۋە رەڭنى تاللاپ، ئايلاندۇرۇپ چوڭايتىڭ.",
      "كېسىم ئۈلگىسىدە ئىشىكنىڭ قەۋەتلىرىنى ئايرىپ كۆرۈڭ.",
      "نەقىش كۈتۈپخانىسى ۋە مەدەنىيەت ھېكايىسى بۆلىكىدە نەقىشلەرنىڭ كېلىپ چىقىشىنى ئۆگىنىڭ.",
    ],
    faq: [
      {
        question: "ئۈچ ئۆلچەملىك كۆرگۈچتە قانداق ئىشىكلەر بار؟",
        answer:
          "ئالتە ئۇسلۇب بار: كلاسسىك تاختايلىق، مىخلىق دەرۋازا، كاتەكچىلىك، ئويما مېدالىيونلۇق، گۈل نەقىشلىك ۋە گېئومېتىرىيەلىك. ئۇلارنى پىرۇزە، قىزىل، كۆك، ھەسەل رەڭ، يېشىل ۋە بىنەپشە رەڭلەردە كۆرەلەيسىز.",
      },
      {
        question: "تور بېكەتتە قانچە ئىشىك رەسىمى بار؟",
        answer:
          "70 پارچە ئۈچ ئۆلچەملىك ئىشىك رەسىمى ئارخىپى بار.",
      },
    ],
    en: {
      what: "Doors is a cultural-heritage site about traditional Uyghur doors: their colours, carved patterns, courtyard architecture and the Silk Road visual culture behind them. It is available in Uyghur, English, Japanese and Turkish.",
      why: "Uyghur doors are the face of the courtyard house; their colours and patterns reflect woodcarving craft and cultural identity. Recording and presenting them helps preserve that craft.",
      how: "Read each door's colour palette, pattern analysis and symbolic meaning in the door gallery. In the 3D viewer, switch between six door styles and six colours and turn the door around; the cutaway model separates a door's 10 construction layers.",
      who: "Anyone interested in Uyghur architecture and ornament, designers, woodworkers and students.",
      steps: [
        "Open a door in the gallery and read its colour and pattern analysis.",
        "In the 3D viewer, choose a style and colour, then rotate and zoom.",
        "Separate the door's layers in the cutaway model.",
        "Learn where the motifs come from in the pattern library and cultural story.",
      ],
      faq: [
        {
          question: "Which doors are in the 3D viewer?",
          answer:
            "Six styles: classic panel, studded gate, lattice screen, carved medallion, floral rosette and geometric grid, each in turquoise, red, blue, honey, green or purple.",
        },
        {
          question: "How many door images are on the site?",
          answer:
            "An archive of 70 rendered door studies.",
        },
      ],
    },
    keywords: [
      "ئۇيغۇر ئىشىكلىرى",
      "ئۇيغۇر نەقىشى",
      "Uyghur doors",
      "Uyghur woodcarving",
      "Uyghur courtyard architecture",
    ],
  },
  75: {
    what: "خەرىتە (مىراس خەرىتىسى) — شەرقىي تۈركىستاندىكى شەھەر، كەنت، تارىخىي ئورۇن، مەسچىت ۋە تەبىئىي مەنزىرىلەرنى ئۇيغۇرچە ۋە ئىنگلىزچە كۆرسىتىدىغان ئۆزئارا تەسىرلىك خەرىتە. ئورۇنلارنى 2D، 3D ياكى يەر شارى كۆرۈنۈشىدە بايقىيالايسىز.",
    why: "نۇرغۇن خەرىتىلەر ئۇيغۇر ماكانلىرىنى باشقا تىلدا ياكى سىرتتىن تېڭىلغان نام بىلەن كۆرسىتىدۇ. بۇ خەرىتە ھەر بىر ئورۇننى ئۇيغۇرچە نامى بىلەن كۆرسىتىپ، نامنىڭ تارىخى، مەنبەلىرى ۋە ئورۇننىڭ ھازىرقى ئەھۋالىنى بىللە خاتىرىلەيدۇ.",
    how: "ئورۇننى ئۇيغۇرچە ياكى ئىنگلىزچە ئىزدەڭ، ياكى تۈرلەر بويىچە سۈزۈڭ. ئورۇننى چەكسىڭىز، تەپسىلاتى، نام تارىخى ۋە مەنبەلىرى ئېچىلىدۇ. «ۋاقىت قاتلىمى» ئورۇنلارنى مەۋجۇت بولغان يىللىرى بويىچە سۈزىدۇ؛ «بايقاش سەپەرلىرى» تاللانغان ئورۇنلار ئارىسىدا 3D سەپەر قىلدۇرىدۇ.",
    who: "شەرقىي تۈركىستاننىڭ جۇغراپىيىسى ۋە مىراسلىرىغا قىزىققانلار، ئوقۇغۇچى ۋە تەتقىقاتچىلار، شۇنداقلا ئائىلىسىنىڭ يۇرتىنى خەرىتىدىن تاپماقچى بولغان چەتئەلدىكى ئۇيغۇرلار.",
    steps: [
      "ئورۇن نامىنى ئۇيغۇرچە ياكى ئىنگلىزچە ئىزدەڭ، ياكى شەھەر، مەسچىت، تارىخىي ئورۇن قاتارلىق تۈرلەرنى تاللاڭ.",
      "2D، 3D ياكى يەر شارى كۆرۈنۈشىنى ۋە خەرىتە ئۇسلۇبىنى تاللاڭ.",
      "ئورۇننى چېكىپ، تەپسىلاتى، نام تارىخى ۋە مەنبەلىرىنى ئوقۇڭ.",
      "ياقتۇرغان ئورۇنلارنى ساقلىۋېلىڭ ياكى ئۇلانمىسىنى ھەمبەھىرلەڭ.",
    ],
    faq: [
      {
        question: "ئۇيغۇرچە ناملارنى لاتىن ياكى سلاۋىيان يېزىقىدا ئوقۇغىلى بولامدۇ؟",
        answer:
          "بولىدۇ. ئۇيغۇرچە تېكىست ئەرەب يېزىقىدا ساقلىنىدۇ، ئەمما ئۇنى لاتىن (ULY) ياكى سلاۋىيان يېزىقىدا كۆرسىتىشنى تاللىيالايسىز. ئورۇن ناملىرىدا تەكشۈرۈلگەن ئىملا ئىشلىتىلىدۇ، مەسىلەن Ürümchi ۋە Qeshqer.",
      },
      {
        question: "خەرىتىگە ئۆزۈم ئۇچۇر قوشالامدىم؟",
        answer:
          "قوشالايسىز. بىر ئورۇن ھەققىدىكى خاتىرىڭىزنى يوللىيالايسىز ياكى ئائىلىڭىزنىڭ يۇرتىنى قوشالايسىز. خاتىرىلەر تەكشۈرۈلگەندىن كېيىن كۆرۈنىدۇ. يۇرت ئادرېس سۈپىتىدە ئەمەس، كەڭ بىر رايون سۈپىتىدە ساقلىنىدۇ ۋە كەم دېگەندە بەش كىشى ئوخشاش رايوننى قوشقاندىلا ئېلان قىلىنىدۇ.",
      },
    ],
    en: {
      what: "Map (Miras Map) is an interactive map of cities, villages, historic sites, mosques and natural landmarks across East Turkistan, in Uyghur and English. You can explore places in 2D, 3D or globe view.",
      why: "Many maps show Uyghur places in another language, or under names imposed from outside. This map shows each place under its Uyghur name, and records the name's history, its sources and what has happened to the place.",
      how: "Search for a place in Uyghur or English, or filter by category. Select a place to open its details, naming history and sources. The time layer filters places by the years they existed, and Journeys take you between curated places in 3D.",
      who: "Anyone interested in the geography and heritage of East Turkistan, students and researchers, and Uyghurs abroad who want to find their family's hometown on a map.",
      steps: [
        "Search for a place in Uyghur or English, or pick a category such as cities, mosques or historic sites.",
        "Choose a 2D, 3D or globe view and a map style.",
        "Select a place to read its details, naming history and sources.",
        "Save the places you like, or share a link to them.",
      ],
      faq: [
        {
          question: "Can I read the Uyghur names in Latin or Cyrillic script?",
          answer:
            "Yes. Uyghur text is stored in Arabic script, and you can switch the display to Latin (ULY) or Cyrillic. Place names use checked spellings, such as Ürümchi and Qeshqer.",
        },
        {
          question: "Can I add my own information to the map?",
          answer:
            "Yes. You can submit a memory about a place, or add where your family comes from. Memories appear after review. A hometown is stored as a broad area, never an address, and an area is published only once at least five people have added it.",
        },
      ],
    },
    keywords: [
      "ئۇيغۇرچە خەرىتە",
      "شەرقىي تۈركىستان خەرىتىسى",
      "Uyghurche xerite",
      "East Turkistan map",
      "Uyghur map",
    ],
  },
  76: {
    what: "يىپەك مەيدانى — يىپەك شەھەرچىسى قىياپىتىدىكى ئۈچ ئۆلچەملىك رەڭ مۇسابىقىسى ئويۇنى. تور كۆرگۈچتە بىۋاسىتە ئوينىلىدۇ، كۆرۈنمە يۈزى پۈتۈنلەي ئۇيغۇرچە.",
    why: "بۇ ئويۇن قانسىز، رەڭ بەلگىلىك مۇسابىقە بولۇپ، ئۇيغۇر ھويلا ۋە بازار كۆرۈنۈشلىرىدىن ئىلھاملانغان، ئۇيغۇرچە ئاتالغان 12 رايونلۇق مەيداندا ئۆتىدۇ. يالغۇز ياكى دوستلار بىلەن ئويناشقا ماس.",
    how: "يالغۇز ئويناپ سەككىز روبوتقا قارشى چىقىڭ، ياكى ئۆيگە كىرىپ توققۇز كىشىگىچە دوستلىرىڭىز بىلەن ئويناڭ. كۆپۈك، ئانار ۋە يۇلتۇز ناملىق ئۈچ خىل رەڭ قورالى بار. ئىككى ئويۇن ھالىتى بار: 25 نومۇرغا يېتىش، ۋە رەقىبتىن چۈشكەن نەۋاتنى يىغىدىغان «نىشان جەزملەش».",
    who: "دوستلىرى بىلەن تور ئارقىلىق ئويناشنى ياخشى كۆرىدىغانلار ۋە ئۇيغۇرچە كۆرۈنمە يۈزلۈك ھەرىكەت ئويۇنى ئىزدىگەنلەر.",
    steps: [
      "يالغۇز ئويناشنى ياكى كۆپ كىشىلىك ئۆينى تاللاڭ؛ دوستلىرىڭىزنى تەكلىپ ئۇلانمىسى بىلەن چاقىرالايسىز.",
      "كۆپۈك، ئانار ياكى يۇلتۇز قورالىنى تاللاڭ.",
      "كومپيۇتېردا كۇنۇپكا ۋە مائۇس، تېلېفوندا سېزىمچان كونترول بىلەن ئويناڭ.",
    ],
    faq: [
      {
        question: "دوستلىرىم بىلەن ئوينىيالامدىم؟",
        answer:
          "ئوينىيالايسىز. كۆپ كىشىلىك ئۆيلەردە توققۇز كىشىگىچە ئوينىغىلى بولىدۇ؛ ئاپتوماتىك جۈپلەش، تەكلىپ ئۇلانمىسى ۋە ئويۇن ئوتتۇرىسىدا قوشۇلۇش ئىمكانىيىتى بار.",
      },
      {
        question: "تېلېفوندا ئوينىغىلى بولامدۇ؟",
        answer:
          "بولىدۇ. ئويۇن كومپيۇتېر ۋە تېلېفوننىڭ ھازىرقى تور كۆرگۈچلىرىدە ئىشلەيدۇ ۋە تولۇق سېزىمچان كونترولى بار.",
      },
    ],
    en: {
      what: "Yipek Meydani is a 3D colour-tag game set in a Silk City. It plays directly in the browser with a fully Uyghur interface.",
      why: "It is a non-lethal colour-tag contest set in an arena inspired by Uyghur courtyards and bazaars, with 12 Uyghur-named districts. It suits solo play or play with friends.",
      how: "Play solo against eight bots, or join a room with up to nine friends. There are three colour launchers, named Köpük, Anar and Yultuz, and two modes: first to 25 points, and Target Confirmed, where you collect the token a tagged rival drops.",
      who: "Players who enjoy online games with friends and want an action game with a Uyghur interface.",
      steps: [
        "Choose solo play or a multiplayer room; invite friends with an invite link.",
        "Pick the Köpük, Anar or Yultuz launcher.",
        "Play with keyboard and mouse on a computer, or touch controls on a phone.",
      ],
      faq: [
        {
          question: "Can I play with friends?",
          answer:
            "Yes. Multiplayer rooms hold up to nine people, with automatic matchmaking, invite links and drop-in play.",
        },
        {
          question: "Can I play on a phone?",
          answer:
            "Yes. The game runs in current desktop and mobile browsers and has full touch controls.",
        },
      ],
    },
    keywords: [
      "يىپەك مەيدانى",
      "ئۇيغۇرچە ئويۇن",
      "Yipek Meydani",
      "Uyghur multiplayer game",
    ],
  },
  77: {
    what: "موتور ئويۇنى — 1991-يىلدىكى كلاسسىك ئويۇننىڭ ئەركىن يول روھىدىن ئىلھاملانغان، بىرىنچى شەخس نۇقتىسىدىكى يىپەك يولى موتوسىكىلىت بەيگىسى. تور كۆرگۈچتە ئوينىلىدۇ.",
    why: "بەيگە يولى توپا تاملىق قورۇ-ئۆيلەر، ياغاچ بالكونلار، تۇرپان نەقىشلىك مۇنارى ۋە ئۈرۈمچى خەلقئارا چوڭ بازار كۆزىتىش مۇنارى قاتارلىق ئۇيغۇر شەھەر كۆرۈنۈشلىرىدىن ئىلھاملانغان.",
    how: "W ياكى ↑ تېزلىتىش، S ياكى ↓ تورمۇز، A/D ياكى ←/→ بۇرۇلۇش، Shift نىترو، Space يېقىن رەقىبكە زەربە، P ياكى Esc ۋاقىتلىق توختىتىش ئۈچۈن. سېزىمچان ئېكرانلىق ئۈسكۈنىلەردە كونترول كۇنۇپكىلىرى ئاپتوماتىك كۆرۈنىدۇ.",
    who: "تېزلىك ۋە بەيگە ئويۇنلىرىنى ياخشى كۆرىدىغانلار.",
    steps: [
      "ئويۇننى ئېچىپ بەيگىنى باشلاڭ.",
      "W بىلەن تېزلىتىپ، A ۋە D بىلەن بۇرۇلۇڭ؛ تۈز يولدا Shift بىلەن نىترو ئىشلىتىڭ.",
      "يېقىن كەلگەن رەقىبكە Space بىلەن زەربە بېرىپ، ئالدىغا ئۆتۈڭ.",
      "P ياكى Esc بىلەن ئويۇننى ۋاقىتلىق توختىتالايسىز.",
    ],
    faq: [
      {
        question: "كونترول كۇنۇپكىلىرى قايسى؟",
        answer:
          "W ياكى ↑ تېزلىتىش، S ياكى ↓ تورمۇز، A/D ياكى ←/→ بۇرۇلۇش، Shift نىترو، Space رەقىبكە زەربە، P ياكى Esc ۋاقىتلىق توختىتىش.",
      },
      {
        question: "تېلېفوندا ئوينىغىلى بولامدۇ؟",
        answer:
          "بولىدۇ. سېزىمچان ئېكرانلىق ئۈسكۈنىلەردە كونترول كۇنۇپكىلىرى ئاپتوماتىك كۆرۈنىدۇ.",
      },
    ],
    en: {
      what: "Motor Game is a first-person Silk Road motorcycle race inspired by the open-road spirit of a classic 1991 game. It plays in the browser.",
      why: "The track runs past scenes inspired by Uyghur cities: earthen-walled courtyard houses, wooden balconies, the patterned minaret of Turpan and the observation tower of Ürümchi's International Grand Bazaar.",
      how: "W or ↑ accelerates, S or ↓ brakes, A/D or ←/→ steer, Shift fires the nitro, Space strikes a nearby rival, and P or Esc pauses. Touch controls appear automatically on touch-screen devices.",
      who: "Players who enjoy speed and racing games.",
      steps: [
        "Open the game and start the race.",
        "Accelerate with W and steer with A and D; use nitro with Shift on the straights.",
        "Strike a rival who comes close with Space, and pull ahead.",
        "Pause at any time with P or Esc.",
      ],
      faq: [
        {
          question: "What are the controls?",
          answer:
            "W or ↑ accelerate, S or ↓ brake, A/D or ←/→ steer, Shift nitro, Space strike a rival, P or Esc pause.",
        },
        {
          question: "Can I play on a phone?",
          answer:
            "Yes. Touch controls appear automatically on touch-screen devices.",
        },
      ],
    },
    keywords: [
      "موتوسىكىلىت بەيگىسى",
      "ئۇيغۇرچە بەيگە ئويۇنى",
      "Uyghur motorcycle racing game",
      "Silk Road racing",
    ],
  },
  78: {
    what: "ئاناتومىيە دەرىسخانىسى — پۈتۈنلەي ئۇيغۇرچە ئىنسان ئاتلاسى ۋە ئۈچ ئۆلچەملىك ئەزا ئۇستاخانىسى. پۈتۈن بەدەن (2234 بۆلەك)، باش-بويۇن (643 بۆلەك) ۋە ئايال تەتقىقات ئۈلگىسىنى 15 ئەزا سىستېمىسى بويىچە كۆرگىلى بولىدۇ.",
    why: "ئاناتومىيە ماتېرىياللىرىنىڭ كۆپىنچىسى ئىنگلىزچە ياكى خەنزۇچە. بەدەن قۇرۇلمىسىنى ئانا تىلدا ۋە ئۈچ ئۆلچەملىك ھالەتتە ئايلاندۇرۇپ كۆرۈش چۈشىنىشنى ئاسانلاشتۇرىدۇ.",
    how: "ئاتلاستا ئەزا سىستېمىلىرىنى ئېچىپ، قۇرۇلما ئىزدەڭ ۋە ھەر بىر بۆلەكنى ئايرىپ كۆرۈڭ. ئەزا ئۇستاخانىسىدا يۈرەك، مېڭە، ئۆپكە، جىگەر، بۆرەك، كۆز، ئۈچەي، ئۈسەك ۋە تېرىنى سۆرەپ ئايلاندۇرۇڭ، بەلگە نۇقتىلىرىنى چېكىپ ھەر بىر قۇرۇلما ھەققىدە ئوقۇڭ.",
    who: "تېببىي ئوقۇغۇچىلار، بىئولوگىيە ئوقۇتقۇچىلىرى، ئوتتۇرا مەكتەپ ئوقۇغۇچىلىرى ۋە ئىنسان بەدىنىگە قىزىققانلار.",
    steps: [
      "ئاتلاستا پۈتۈن بەدەن، باش-بويۇن ياكى ئايال ئۈلگىسىنى تاللاڭ.",
      "ئەزا سىستېمىسىنى ئېچىپ، قۇرۇلما ئىزدەڭ ياكى بىر بۆلەكنى ئايرىپ كۆرۈڭ.",
      "ئەزا ئۇستاخانىسىغا ئۆتۈپ، ئەزانى ئايلاندۇرۇڭ، چوڭايتىڭ ۋە بەلگە نۇقتىلىرىنى چېكىڭ.",
      "ئۆگىنىش كارتىلىرىدىن ئەزانىڭ ئىقتىدارى، مىكروسكوپ كۆرۈنۈشى ۋە كلىنىكىلىق خاتىرىلىرىنى ئوقۇڭ.",
    ],
    faq: [
      {
        question: "قايسى ئەزالارنى ئۈچ ئۆلچەملىك كۆرگىلى بولىدۇ؟",
        answer:
          "يۈرەك، مېڭە، ئۆپكە، جىگەر، بۆرەك، كۆز، ئۈچەي، ئۈسەك ۋە تېرە — جەمئىي توققۇز ئەزا. ھەر بىرىنىڭ بەلگە نۇقتىلىرى ۋە ئۆگىنىش كارتىلىرى بار.",
      },
      {
        question: "ئاتلاستا قانچە بۆلەك بار؟",
        answer:
          "پۈتۈن بەدەن ئۈلگىسىدە 2234، باش-بويۇن ئۈلگىسىدە 643 بۆلەك بار؛ ئۇلار 15 ئەزا سىستېمىسىغا ئايرىلغان.",
      },
    ],
    en: {
      what: "Anatomy Studio is a human atlas and 3D organ workshop entirely in Uyghur. Explore the full body (2,234 parts), the head and neck (643 parts) and a female study model across 15 organ systems.",
      why: "Most anatomy material is in English or Chinese. Studying the body's structure in your own language, and turning it around in 3D, makes it easier to understand.",
      how: "In the atlas, open organ systems, search for structures and isolate any part. In the organ workshop, drag to rotate the heart, brain, lungs, liver, kidney, eye, intestine, stomach and skin, and click markers to read about each structure.",
      who: "Medical students, biology teachers, secondary-school students and anyone curious about the human body.",
      steps: [
        "In the atlas, choose the full body, head and neck, or the female model.",
        "Open an organ system, search for a structure or isolate a part.",
        "Switch to the organ workshop to rotate and zoom an organ and click its markers.",
        "Read each organ's function, microscope view and clinical notes on its study cards.",
      ],
      faq: [
        {
          question: "Which organs can I view in 3D?",
          answer:
            "Nine: the heart, brain, lungs, liver, kidney, eye, intestine, stomach and skin. Each has markers and study cards.",
        },
        {
          question: "How many parts does the atlas contain?",
          answer:
            "The full-body model has 2,234 parts and the head-and-neck model 643, grouped into 15 organ systems.",
        },
      ],
    },
    keywords: [
      "ئاناتومىيە",
      "ئىنسان بەدىنى",
      "ئۇيغۇرچە ئاناتومىيە",
      "Uyghur anatomy",
      "3D human anatomy Uyghur",
    ],
  },
  79: {
    what: "بۈلبۈلباغ — بازار، مەسچىت، دەرەخلەر ۋە ئېرىق بويىدىكى كوچىلارنى ئۆز ئىچىگە ئالغان ئۈچ ئۆلچەملىك ئۇيغۇر شەھەرچىسى. باش بەتتىن پىيادە سەيلە ياكى پويىز سەپىرىنى تاللىغىلى بولىدۇ.",
    why: "كوچىلارنى ئۆزىڭىز ئايلىنىپ، شەھەرنىڭ بىناكارلىقى ۋە مۇھىتىنى تاماشا قىلالايسىز. پىيادە سەيلەدە رەسىملىك لۇغەت ۋە يول باشلىغۇچمۇ بار.",
    how: "پىيادە سەيلەدە WASD بىلەن مېڭىڭ، مائۇس بىلەن قاراڭ، Shift بىلەن يۈگۈرۈڭ ۋە E بىلەن ئۆزئارا ھەرىكەت قىلىڭ. بۇلار كومپيۇتېرنىڭ كونۇپكا تاختىسى ۋە مائۇسى ئۈچۈن كۆرسىتىلگەن باشقۇرۇش ئۇسۇللىرى.",
    who: "ئۇيغۇرچە كۆرۈنمە مۇھىت ۋە شەھەر مەدەنىيىتىگە قىزىقىدىغانلار، شۇنداقلا ئەركىن سەيلە قىلىشنى ياقتۇرىدىغانلار.",
    steps: [
      "باش بەتتىن «پىيادە سەيلە» ياكى «پويىز سەپىرى» نى تاللاڭ.",
      "پىيادە سەيلە تاللىسىڭىز، شەھەر يۈكلەنگەندىن كېيىن «بۈلبۈلباغقا كىرىڭ» نى بېسىڭ.",
      "N بىلەن يول باشلىغۇچنى، L بىلەن رەسىملىك لۇغەتنى ئېچىڭ. Esc مائۇسنى قويۇپ بېرىدۇ.",
    ],
    example: "بازار ياكى ئېرىق بويىنى سەيلە قىلىپ كۆرۈڭ، ئاندىن L ئارقىلىق رەسىملىك لۇغەتنى ئېچىڭ. دەسلەپكى كۆرۈنۈشكە قايتىش ئۈچۈن R نى بېسىڭ.",
    faq: [
      { question: "پىيادە سەيلە بىلەن پويىز سەپىرىنى قانداق تاللايمەن؟", answer: "بۈلبۈلباغنىڭ باش بېتىدە ئىككى ئايرىم ئۇلانما بار. پىيادە سەيلە كوچىلارنى ئەركىن ئايلىنىش ئۈچۈن، پويىز سەپىرى بولسا پويىزدا ئولتۇرۇپ شەھەر مەنزىرىسىنى كۆرۈش ئۈچۈن." },
      { question: "مائۇسنى قانداق قويۇپ بېرىمەن؟", answer: "پىيادە سەيلە جەريانىدا Esc نى بېسىڭ. باش بەتكە قايتىش ئۇلانمىسى ئارقىلىق ساياھەت ئۇسۇلىنى قايتا تاللىغىلى بولىدۇ." },
    ],
    en: {
      what: "Bulbulbagh is a 3D Uyghur town with a bazaar, mosques, trees and streets beside a water channel. Its home screen offers a walking tour and a train journey.",
      why: "Explore the town's architecture and atmosphere at your own pace. The walking tour also includes a picture dictionary and a navigator.",
      how: "On a computer, use WASD to walk, the mouse to look, Shift to run and E to interact. These are the keyboard and mouse controls shown by the walking tour.",
      who: "People interested in Uyghur visual culture, virtual towns and open-ended exploration.",
      steps: ["Choose the walking tour or train journey on the home screen.", "For the walking tour, wait for the town to load, then select the button to enter Bulbulbagh.", "Press N for the navigator or L for the picture dictionary. Press Esc to release the mouse."],
      example: "Explore the bazaar or water channel, then open the picture dictionary with L. Press R if you want to return to the initial view.",
      faq: [
        { question: "How do I choose between walking and taking the train?", answer: "The Bulbulbagh home screen has two separate links. The walking tour lets you explore streets freely; the train journey lets you see the town's scenery from a train." },
        { question: "How do I release the mouse?", answer: "Press Esc during the walking tour. Use the home link when you want to choose a different tour mode." },
      ],
    },
    keywords: ["بۈلبۈلباغ", "Bulbulbagh", "Uyghur virtual town", "Uyghur walking tour"],
  },
  80: {
    what: "توك يولى (Circuitz) — ئوقۇغۇچىلار ئۈچۈن ئۇيغۇرچە توك تىزمىسى لابوراتورىيەسى. ئېلېمېنتلارنى ئۇلاپ، تىزمىنىڭ ھەر بىر نۇقتىسىدىكى كۈچلەنمە ۋە ھەر بىر تارماقتىكى توكنى جانلىق كۆرەلەيسىز.",
    why: "توك، كۈچلەنمە، قارشىلىق ۋە قۇۋۋەت ئابستراكت چۈشەنچىلەر. ئۇلارنى ئويناپ تۇرۇپ، ئۆلچەپ كۆرۈش ئارقىلىق ئۆگىنىش دەرسلىكتىكى فورمۇلىنى جانلىق تەجرىبىگە ئايلاندۇرىدۇ.",
    how: "تاختىغا باتارېيە، لامپا، قارشىلىق، تەڭشىلىشچان قارشىلىق، كوندېنساتور، ئاچقۇچ، LED، ساقلىغۇچ، توك ئۆلچىگۈچ ۋە كۈچلەنمە ئۆلچىگۈچ قويۇپ سىم بىلەن ئۇلاڭ. ھەر بىر ئېلېمېنتنىڭ توكى، كۈچلەنمىسى ۋە قۇۋۋىتى ئۆلچەم تاختىسىدا كۆرۈنىدۇ، ئوسسىللوگراف ئۇلارنىڭ ۋاقىتقا قاراپ ئۆزگىرىشىنى سىزىدۇ.",
    who: "فىزىكا ئۆگىنىۋاتقان ئوقۇغۇچىلار، ئوقۇتقۇچىلار ۋە ئېلېكترونىكىغا قىزىققان ھەر قانداق ئادەم.",
    steps: [
      "10 قەدەملىك دەرسنىڭ بىرىنچىسىدىن باشلاڭ؛ دەرس نىشانى جانلىق تىزمىدا ئاپتوماتىك تەكشۈرۈلىدۇ.",
      "ئېلېمېنتلارنى تاختىغا قويۇپ، سىم بىلەن ئۇلاڭ.",
      "ئۆلچەم تاختىسى ۋە ئوسسىللوگرافتا توك ۋە كۈچلەنمىنى كۆزىتىڭ.",
      "تىزمىنى ساقلاڭ ياكى JSON ھۆججىتى قىلىپ چىقىرىڭ.",
    ],
    faq: [
      {
        question: "توك يولى قايسى تىللاردا بار؟",
        answer:
          "ئۇيغۇرچە، ئىنگلىزچە، ياپونچە ۋە تۈركچە؛ بىر چېكىشتىلا ئالماشتۇرغىلى بولىدۇ.",
      },
      {
        question: "دەرس ۋە ئۈلگە تىزمىلار بارمۇ؟",
        answer:
          "بار. 10 قەدەملىك دەرس بار، ھەر بىر دەرسنىڭ نىشانى جانلىق تىزمىدا ئاپتوماتىك تەكشۈرۈلىدۇ. كۈچلەنمە بۆلگۈچ ۋە قىسقا تۇتىشىش كۆرسەتمىسى قاتارلىق 10 تەييار ئۈلگە تىزمىمۇ بار.",
      },
    ],
    en: {
      what: "Circuitz is a Uyghur-first circuit lab for students. Connect components and watch every node voltage and branch current update live.",
      why: "Current, voltage, resistance and power are abstract ideas. Learning them by playing and measuring turns textbook formulas into hands-on experiments.",
      how: "Place a battery, bulb, resistor, potentiometer, capacitor, switch, LED, fuse, ammeter or voltmeter on the board and wire them up. The measurement panel shows each component's current, voltage and power, and the oscilloscope traces how they change over time.",
      who: "Students learning physics, teachers, and anyone curious about electronics.",
      steps: [
        "Start with the first of the 10 guided lessons; each lesson's goal is checked against the live circuit.",
        "Place components on the board and connect them with wires.",
        "Watch current and voltage on the measurement panel and oscilloscope.",
        "Save the circuit, or export it as a JSON file.",
      ],
      faq: [
        {
          question: "Which languages is Circuitz available in?",
          answer:
            "Uyghur, English, Japanese and Turkish, one click apart.",
        },
        {
          question: "Are there lessons and example circuits?",
          answer:
            "Yes. There are 10 guided lessons whose goals are checked automatically against the live circuit, and 10 preset circuits, including a voltage divider and a short-circuit demo.",
        },
      ],
    },
    keywords: [
      "توك تىزمىسى",
      "ئۇيغۇرچە فىزىكا",
      "Circuitz",
      "circuit simulator Uyghur",
      "Uyghur physics lab",
    ],
  },
  81: {
    what: "بېتىم — سۈنئىي ئىدراك ئارقىلىق ئۇيغۇرچە تور بەتلىرىنى بىر نەچچە سېكۇنتتا قۇرىدىغان سۇپا. تەييار قېلىپتىن باشلاپ، نەتىجىنى جانلىق كۆرەلەيسىز.",
    why: "ئۇيغۇرچە تور بەت ياساش ئىككى توسالغۇغا يولۇقىدۇ: كود بىلىمى ۋە RTL (ئوڭدىن سولغا) تەڭشىكى. ئىككىسىنى AI ئۈستىگە ئالسا، مەزمۇنغا كۆڭۈل بۆلۈش ئىمكانىيىتى تۇغۇلىدۇ.",
    how: "قانداق بەت كېرەكلىكىنى ئۇيغۇرچە ياكى لاتىن ھەرپلىرى بىلەن يېزىڭ، بېتىم ئەڭ ماس قېلىپنى تاپىدۇ؛ ياكى 15 تەييار قېلىپتىن بىرىنى تاللاڭ. ماركا نامى، رەڭ، خەت نۇسخىسى ۋە قاراڭغۇ-يورۇق ئۇسلۇبنى ئۆزگەرتىپ، بەتتىكى تېكىستنى بىۋاسىتە تەھرىرلەڭ.",
    who: "كىچىك سودىگەرلەر، ئوقۇتقۇچىلار، تەشكىلاتلار ۋە شەخسىي بەت ياسىماقچى بولغانلار.",
    steps: [
      "باش بەتتە قانداق بەت كېرەكلىكىنى يېزىڭ ياكى 15 تەييار قېلىپتىن بىرىنى تاللاڭ.",
      "قېلىپنى كومپيۇتېر ۋە تېلېفون كۆرۈنۈشىدە جانلىق كۆرۈڭ.",
      "ماركا نامى، رەڭ، خەت نۇسخىسى (ALKATIP Basma ياكى UKIJ Tuz) ۋە قاراڭغۇ-يورۇق ئۇسلۇبنى تەڭشەڭ؛ تەھرىرلەش ھالىتىدە بەتنى چېكىپ تېكىستنى ئۆزگەرتىڭ.",
      "تەييار بولغان بەتنى بىرلا HTML ھۆججىتى قىلىپ چۈشۈرۈڭ.",
    ],
    faq: [
      {
        question: "بېتىمدا قانداق قېلىپلار بار؟",
        answer:
          "15 تولۇق قېلىپ بار: باشقۇرۇش تاختىسى، SaaS تونۇشتۇرۇش بېتى، تور دۇكىنى، ئەسەرلەر توپلىمى، بلوگ، قەھۋەخانا تىزىملىكى، AI پاراڭ، ئالدىن بۇيرۇتۇش، قوللانما، توي تەكلىپنامىسى، جەمئىيەت تەشكىلاتى، مەكتەپ سىنىپى، خەۋەر، ئۆگىنىش كارتىلىرى ۋە سودا مۇندەرىجىسى. ھەممىسى ئوڭدىن سولغا يېزىلىدىغان ئۇيغۇرچە بەت.",
      },
      {
        question: "ياسىغان بېتىمنى قانداق ئىشلىتىمەن؟",
        answer:
          "بەتنى بىرلا HTML ھۆججىتى قىلىپ چۈشۈرىسىز. ئۇنىڭغا قۇرۇش باسقۇچى ياكى قوشۇمچە ھۆججەت كەتمەيدۇ؛ بۇ ھۆججەتنى خالىغان تور بەت مۇلازىمىتىگە يۈكلىسىڭىزلا بولىدۇ.",
      },
    ],
    en: {
      what: "Betim builds quality Uyghur web pages in seconds. Start from a ready-made template and see the result live.",
      why: "Making a Uyghur website runs into two obstacles: coding knowledge and right-to-left (RTL) layout. When the tool takes care of both, you can focus on the content.",
      how: "Describe the page you need in Uyghur or Latin letters and Betim finds the closest template, or pick one of 15 ready-made templates. Change the brand name, colour, font and light or dark theme, and edit the text directly on the page.",
      who: "Small businesses, teachers, organizations and anyone who wants a personal page.",
      steps: [
        "On the home page, describe the page you need or choose one of 15 ready-made templates.",
        "Preview the template live in desktop and mobile views.",
        "Adjust the brand name, colour, font (ALKATIP Basma or UKIJ Tuz) and light or dark theme; in edit mode, click the page to change its text.",
        "Download the finished page as a single HTML file.",
      ],
      faq: [
        {
          question: "What templates does Betim offer?",
          answer:
            "There are 15 complete templates: dashboard, SaaS landing page, online store, portfolio, blog, cafe menu, AI chat, booking, documentation, wedding invitation, community organization, school class, news, flashcards and business directory. All are right-to-left Uyghur pages.",
        },
        {
          question: "How do I use the page I made?",
          answer:
            "You download the page as a single HTML file. It needs no build step or extra files; upload that file to any web host.",
        },
      ],
    },
    keywords: [
      "ئۇيغۇرچە تور بەت ياساش",
      "AI بىلەن بەت قۇرۇش",
      "Uyghurche tor bet yasash",
      "Uyghur website builder",
      "AI website builder Uyghur",
    ],
  },
  82: {
    what: "ئۇيغۇر سىزما دەپتىرى — ئۇيغۇر شەھەرلىرى، تارىخى، زېمىنى ۋە ھۈنەرلىرىنى 31 سۇلۇق بوياق سىزمىسى ئارقىلىق كۆرسىتىدىغان، ۋاراقلىغىلى بولىدىغان رەقەملىك كىتاب. ھېيتگاھ جامەسىدىن قۇتادغۇ بىلىككىچە، تەكلىماكاندىن ئون ئىككى مۇقامغىچە.",
    why: "ئۇيغۇر مەدەنىيىتىنى سۆز بىلەنلا ئەمەس، رەسىم ئارقىلىق تونۇشتۇرۇش ئۇنى كىچىك-چوڭ ھەممەيلەنگە يېقىن قىلىدۇ. پۈتۈن كىتاب ئۇيغۇرچە بولۇپ، ئۇيغۇرچە كىتابتەك ئوڭ تەرەپتىن ئېچىلىدۇ.",
    how: "بەتنى سۆرەپ ۋاراقلاڭ — ۋاراق خۇددى قەغەزدەك ئېگىلىدۇ. مىس چوڭايتقۇچنى سىزمىنىڭ ئۈستىگە سۆرەپ ئىنچىكە يەرلىرىنى كۆرۈڭ. مۇندەرىجە سىزمىلارنى قەدىمكى ئۇيغۇر خانلىقى، قاراخانىيلار دەۋرى، شەھەر ۋە ئىمارەت، زېمىن ۋە سۇ، ھۈنەر ۋە تۇرمۇش دېگەن ئالتە زالغا ئايرىيدۇ.",
    who: "ئۇيغۇر مەدەنىيىتى ۋە تارىخىغا قىزىققان ھەر يېشتىكى ئوقۇرمەنلەر، ئوقۇتقۇچى ۋە ئاتا-ئانىلار.",
    steps: [
      "كىتاب ئېچىلغاندىن كېيىن بەتنى سۆرەپ ۋاراقلاڭ.",
      "چوڭايتقۇچنى سىزمىنىڭ ئۈستىگە سۆرەپ ئىنچىكە يەرلىرىنى كۆرۈڭ.",
      "مۇندەرىجىدىن ئالتە زالنىڭ بىرىنى تاللاپ، خالىغان سىزمىغا ئۆتۈڭ.",
      "ياقتۇرغان سىزمىڭىزنىڭ ئۇلانمىسىنى ئورتاقلىشىڭ.",
    ],
    faq: [
      {
        question: "بۇ بوياش كىتابىمۇ؟",
        answer:
          "ياق. ئۇ بوياش ئۈچۈن ئەمەس، كۆرۈش ۋە ئوقۇش ئۈچۈن ياسالغان سىزما دەپتىرى؛ سىزمىلار سۇلۇق بوياق بىلەن سىزىلغان.",
      },
      {
        question: "كىتابتا قايسى جايلار ۋە تېمىلار بار؟",
        answer:
          "قەشقەر، تۇرپان، خوتەن، قۇمۇل ۋە ئاتۇش قاتارلىق جايلار؛ كارىز، يارغول، بېزەكلىك ۋە قوچۇ؛ مەھمۇد كاشغەرى، يۈسۈپ خاس ھاجىپ ۋە سۇلتان سۇتۇق بۇغراخان؛ ئون ئىككى مۇقام، مەشرەپ، ئەتلەس ۋە دوپپا، تونۇر نان ۋە يېڭىسار پىچىقى.",
      },
    ],
    en: {
      what: "Uyghur Sketchbook is a page-turning digital book of 31 watercolour drawings of Uyghur cities, history, land and crafts — from the Heytgah Mosque to the Qutadghu Bilig, and from the Taklamakan to the Twelve Muqams.",
      why: "Showing Uyghur culture through pictures, not only words, brings it closer to readers of every age. The whole book is in Uyghur and, like a Uyghur book, opens from the right.",
      how: "Drag a page to turn it, and the leaf bends like paper. Drag the brass magnifier across a drawing to see the details. The index groups the drawings into six galleries: the ancient Uyghur kingdom, the Karakhanid era, cities and buildings, land and water, crafts, and daily life.",
      who: "Readers of every age interested in Uyghur culture and history, teachers and parents.",
      steps: [
        "Once the book opens, drag a page to turn it.",
        "Drag the magnifier across a drawing to see the details.",
        "Pick one of the six galleries in the index and go to any drawing.",
        "Share a link to the drawing you like.",
      ],
      faq: [
        {
          question: "Is this a colouring book?",
          answer:
            "No. It is a sketchbook made for looking and reading, not for colouring in; the drawings are painted in watercolour.",
        },
        {
          question: "Which places and subjects are in the book?",
          answer:
            "Places such as Kashgar, Turpan, Khotan, Qumul and Atush; the karez, Yarghol, Bezeklik and Qocho; Mehmud Kashgari, Yusup Xas Hajip and Sultan Satuq Bughraxan; the Twelve Muqams, meshrep, etles silk and the doppa, tonur nan and the Yengisar knife.",
        },
      ],
    },
    keywords: [
      "ئۇيغۇر سىزما دەپتىرى",
      "ئۇيغۇر رەسىملىرى",
      "Uyghur sizma depteri",
      "Uyghur sketchbook",
      "Uyghur watercolour",
    ],
  },
  83: {
    what: "مېمار — ئۇيغۇر مېمارچىلىقىنى ئۈچ ئۆلچەملىك كۆرسىتىدىغان ئاتلاس. قەشقەر ھويلىلىق ئۆيى، ھېيتگاھ جامەسى، سۇلتان ئەمىن مۇنارى، كارىز ۋە بېزەكلىك مىڭ ئۆي قاتارلىق سەككىز ئىمارەتنى ئايلاندۇرۇپ كۆرۈپ، ھەر بىر بۆلىكىنىڭ چۈشەندۈرۈشىنى ئوقۇيالايسىز.",
    why: "ئۇيغۇر مېمارچىلىقى ھەققىدىكى ئۇچۇرلار تارقاق، كۆپىنچىسى باشقا تىللاردا. مېمار ئىمارەتلەرنى، ئۇلارنىڭ قۇرۇلمىسىنى ۋە مېمارچىلىق ئاتالغۇلىرىنى ئۇيغۇرچە بىر يەرگە جەم قىلىدۇ.",
    how: "بىر ئىمارەتنى تاللاپ، ئۈچ ئۆلچەملىك كۆرگۈچتە ئايلاندۇرۇڭ ۋە بەلگىلەرنى چېكىپ ھەر بىر بۆلىكىنىڭ چۈشەندۈرۈشىنى ئوقۇڭ. «قۇرۇلۇش» ئىمارەتنىڭ قانداق كۆتۈرۈلگەنلىكىنى، «ھەقىقىي ئۆلچەم» ئۇنىڭ 1.7 مېتىرلىق ئادەمگە سېلىشتۇرغاندىكى چوڭلۇقىنى كۆرسىتىدۇ. خەرىتە، تارىخ سىزىقى ۋە مېمارچىلىق لۇغىتىمۇ بار.",
    who: "ئۇيغۇر مېمارچىلىقىغا قىزىققانلار، مېمارچىلىق ۋە تارىخ ئوقۇغۇچىلىرى ۋە ئوقۇتقۇچىلار.",
    steps: [
      "ئاتلاستىن بىر ئىمارەتنى تاللاڭ.",
      "ئۈچ ئۆلچەملىك كۆرگۈچتە ئايلاندۇرۇپ، بەلگىلەرنى چېكىپ چۈشەندۈرۈشىنى ئوقۇڭ.",
      "«قۇرۇلۇش»، «ساياھەت» ياكى «ھەقىقىي ئۆلچەم» نى سىناپ بېقىڭ.",
      "خەرىتە، تارىخ سىزىقى ۋە لۇغەت بەتلىرىدىن پايدىلىنىڭ.",
    ],
    faq: [
      {
        question: "ئۈچ ئۆلچەملىك ماكېتلار ئىمارەتلەرنىڭ ئەينى ئۆزىمۇ؟",
        answer:
          "ياق. ھازىرقى ماكېتلار ۋاقىتلىق ئورۇنباسار بولۇپ، كۆرگۈچنىڭ ئۈستىدە ئاگاھلاندۇرۇش بەلگىسى چىقىپ تۇرىدۇ؛ ئىمارەتلەرنىڭ ھەقىقىي ماكېتلىرى تەييارلىنىۋاتىدۇ. چۈشەندۈرۈش، خەرىتە، تارىخ سىزىقى ۋە لۇغەت ئىشلەۋېرىدۇ.",
      },
      {
        question: "لاتىن يېزىقىدا ئوقۇغىلى بولامدۇ؟",
        answer:
          "بولىدۇ. باشتىكى «ئە / Ee» كۇنۇپكىسى بىلەن ئەرەب يېزىقى ۋە لاتىن يېزىقى (ULY) ئارىسىدا ئالماشتۇرالايسىز. بېكەت تور ئۈزۈلگەندىمۇ ئىشلەيدۇ.",
      },
    ],
    en: {
      what: "Mimar is a 3D atlas of Uyghur architecture. Turn eight buildings — including a Kashgar courtyard house, the Heytgah Mosque, the Emin Minaret, a karez and the Bezeklik caves — and read about each of their parts.",
      why: "Information about Uyghur architecture is scattered, and most of it is in other languages. Mimar brings the buildings, how they are built and the architectural terms together in Uyghur.",
      how: "Choose a building, turn it in the 3D viewer and tap its markers to read about each part. Construction shows how the building rises, and True scale shows its size next to a 1.7-metre person. There is also a map, a timeline and an architecture glossary.",
      who: "Anyone interested in Uyghur architecture, architecture and history students, and teachers.",
      steps: [
        "Choose a building from the atlas.",
        "Turn it in the 3D viewer and tap the markers to read about each part.",
        "Try Construction, Tour or True scale.",
        "Explore the map, timeline and glossary pages.",
      ],
      faq: [
        {
          question: "Are the 3D models the real buildings?",
          answer:
            "Not yet. The current models are temporary placeholders, and the viewer shows a warning badge while the real models are being prepared. The descriptions, map, timeline and glossary all work.",
        },
        {
          question: "Can I read it in Latin script?",
          answer:
            "Yes. The \"ئە / Ee\" button at the top switches between Arabic script and Latin script (ULY). The site also works offline.",
        },
      ],
    },
    keywords: [
      "ئۇيغۇر مېمارچىلىقى",
      "مېمار",
      "Uyghur memarchiliqi",
      "Uyghur architecture",
    ],
  },
  84: {
    what: "چىن تۆمۈر باتۇر — ئۇيغۇر رىۋايىتىدىكى قەھرىمان چىن تۆمۈر باتۇر ۋە ئۇنىڭ ئېتى بىلەن ئۇيغۇر بىناكارلىقىدىن ئىلھاملانغان رەڭدار بوستان ھويلىسىدا سەپەر قىلىدىغان ئۈچ ئۆلچەملىك تور كۆرگۈچ ئويۇنى.",
    why: "ئويۇن رىۋايەت قەھرىمانىنى قىزىقارلىق، زامانىۋى ئۇسلۇبتا جانلاندۇرىدۇ. مەيداندىكى ھويلا، ئۈزۈم بارىڭى ۋە ئېرىق ئۇيغۇر بوستانلىقىنىڭ كۆرۈنۈشىنى ئەسلىتىدۇ.",
    how: "WASD ياكى يا ئوقلار بىلەن يۆنىلىش ۋە تېزلىكنى كونترول قىلىڭ، Space بىلەن سەكرەڭ، Shift بىلەن تورمۇز قىلىڭ. ھاۋادا سول-ئوڭ ياكى Q/E بىلەن ئايلىنىڭ، ئۈستى ياكى K بىلەن تۇتۇش ھەرىكىتى قىلىڭ. تېلېفوندا سول تاياقچە ۋە سەكرەش كۇنۇپكىسى بار.",
    who: "ئۇيغۇر رىۋايەتلىرى ۋە قىزىقارلىق ئۈچ ئۆلچەملىك ئويۇنلارغا قىزىققانلار.",
    steps: [
      "ئويۇننى ئېچىپ، چىن تۆمۈر باتۇرنى ئېتى بىلەن بوستان ھويلىسىغا ئېلىپ كىرىڭ.",
      "WASD ياكى سول تاياقچە بىلەن ماڭىڭ، Space بىلەن سەكرەڭ.",
      "ھاۋادا ئايلىنىش ۋە تۇتۇش ھەرىكەتلىرىنى بىرلەشتۈرۈپ ماھارەت كۆرسىتىڭ.",
    ],
    faq: [
      {
        question: "كونترول قانداق؟",
        answer:
          "كۇنۇپكا تاختىسىدا WASD ياكى يا ئوقلار بىلەن ماڭىسىز، Space بىلەن سەكرەيسىز، Shift بىلەن تورمۇز قىلىسىز؛ ھاۋادا Q/E بىلەن ئايلىنىپ، K بىلەن تۇتۇش ھەرىكىتى قىلىسىز. تېلېفوندا سول تاياقچە ۋە سەكرەش كۇنۇپكىسى بار.",
      },
      {
        question: "چىن تۆمۈر باتۇر كىم؟",
        answer:
          "ئۇيغۇر خەلق رىۋايەتلىرىدىن ئىلھاملانغان قەھرىمان. بۇ ئويۇندا ئۇ ئېتى بىلەن رەڭدار بوستان ھويلىسىدا سەپەر قىلىدۇ.",
      },
    ],
    en: {
      what: "Chin Tömür Batur is a 3D browser game in which the legendary Uyghur hero Chin Tömür Batur and his horse journey through a colourful oasis courtyard inspired by Uyghur architecture.",
      why: "The game brings a folk hero to life in a playful, modern style. The courtyard, grape arbour and water rill evoke a Uyghur oasis.",
      how: "Steer and set your speed with WASD or the arrow keys, jump with Space and brake with Shift. In the air, spin with left/right or Q/E and grab with up or K. On phones there is a left stick and a jump button.",
      who: "Anyone interested in Uyghur legends and playful 3D games.",
      steps: [
        "Open the game and ride Chin Tömür Batur and his horse into the oasis courtyard.",
        "Move with WASD or the left stick, and jump with Space.",
        "Combine spins and grabs in the air to show off tricks.",
      ],
      faq: [
        {
          question: "What are the controls?",
          answer:
            "On a keyboard, move with WASD or the arrow keys, jump with Space and brake with Shift; in the air, spin with Q/E and grab with K. On phones there is a left stick and a jump button.",
        },
        {
          question: "Who is Chin Tömür Batur?",
          answer:
            "A hero inspired by Uyghur folk legend. In this game he journeys with his horse through a colourful oasis courtyard.",
        },
      ],
    },
    keywords: [
      "چىن تۆمۈر باتۇر",
      "ئۇيغۇر رىۋايىتى",
      "Chin Tomur Batur",
      "Uyghur 3D game",
    ],
  },
  85: {
    what: "ئىملا — ئۇيغۇرچە تېكىستتىكى ئىملا خاتالىقلىرىنى تېز تەكشۈرۈپ، توغرا شەكلىنى تەۋسىيە قىلىدىغان قورال.",
    why: "ئۇيغۇرچە يېزىقتا ھەرپ شەكلى ۋە ئۇلىنىش سەۋەبىدىن كۆزگە چېلىقمايدىغان خاتالىق كۆپ بولىدۇ. ئاپتوماتىك تەكشۈرۈش رەسمىي ھۆججەت ۋە ئېلان قىلىنىدىغان مەزمۇندا ئالاھىدە ئەسقاتىدۇ.",
    how: "تېكىستنى چاپلاڭ ياكى TXT، RTF، DOCX ھۆججىتىنى ئېچىڭ. خاتا سۆزلەرنىڭ ئاستىغا سىزىق سىزىلىدۇ ۋە ھەر بىرىگە بەشكىچە تۈزىتىش تەۋسىيە قىلىنىدۇ. تەۋسىيەلەرنى بىردىن كۆرۈپ چىقىڭ — ئالاھىدە ئاتالغۇ ۋە كىشى ئىسمى خاتا دەپ بەلگە قىلىنىشى مۇمكىن.",
    who: "يازغۇچىلار، ئوقۇتقۇچىلار، تەرجىمانلار ۋە ئۇيغۇرچە مەزمۇن ئېلان قىلىدىغانلار.",
    steps: [
      "تېكىستنى تەھرىرلىگۈچكە چاپلاڭ ياكى TXT، RTF، DOCX ھۆججىتىنى ئېچىڭ.",
      "ئاستىغا سىزىق سىزىلغان سۆزنى چېكىپ، تەۋسىيە قىلىنغان تۈزىتىشلەرنى كۆرۈڭ.",
      "توغرا شەكلىنى تاللاڭ؛ سۆز ئەسلىدە توغرا بولسا ئۇنى شەخسىي لۇغىتىڭىزگە قوشۇڭ.",
      "تۈزىتىلگەن تېكىستنى كۆچۈرۈڭ ياكى TXT، RTF، DOCX قىلىپ چۈشۈرۈڭ.",
    ],
    faq: [
      {
        question: "ئىملا قانچىلىك سۆزنى تونۇيدۇ؟",
        answer:
          "ئىملا 441 مىڭدىن ئارتۇق سۆزلۈك ئۇيغۇرچە سۆز ئامبىرىغا تايىنىدۇ؛ سۆز ئامبىرى ۋە تۈزىتىش سانلىق مەلۇماتى UyghurEdit++ تىن ئېلىنغان. ئامبىردا يوق، ئەمما قوشۇمچە قوشۇلۇپ توغرا ياسالغان سۆزلەرنىمۇ تونۇشقا تىرىشىدۇ.",
      },
      {
        question: "ئۇيغۇرچە كونۇپكام يوق، قانداق يازىمەن؟",
        answer:
          "لاتىن ھەرپلىرى (ULY) بىلەن يازسىڭىز، ئىملا ئۇنى ئۇيغۇرچە ئەرەب يېزىقىغا ئايلاندۇرىدۇ. ئېكراندىكى ئۇيغۇرچە كونۇپكا تاختىسىنىمۇ ئىشلىتەلەيسىز.",
      },
      {
        question: "تورسىز ئىشلىتەلەمدىم؟",
        answer:
          "بولىدۇ. ئىملانى ئەپ (PWA) سۈپىتىدە قاچىلىسىڭىز، تورسىز ھالەتتىمۇ تەكشۈرەلەيدۇ؛ بۇ ھالەتتە تېكىستىڭىز تور كۆرگۈچتىن سىرتقا چىقمايدۇ.",
      },
    ],
    en: {
      what: "Imla quickly checks Uyghur text for spelling mistakes and suggests the correct form.",
      why: "Because of letter shapes and joining, written Uyghur hides mistakes that are easy to miss. Automatic checking is especially useful for official documents and anything you publish.",
      how: "Paste your text or open a TXT, RTF or DOCX file. Misspelled words are underlined, with up to five suggested corrections each. Review the suggestions one by one — specialist terms and personal names may be flagged by mistake.",
      who: "Writers, teachers, translators and anyone publishing Uyghur content.",
      steps: [
        "Paste text into the editor, or open a TXT, RTF or DOCX file.",
        "Click an underlined word to see the suggested corrections.",
        "Choose the correct form; if the word was right all along, add it to your personal dictionary.",
        "Copy the corrected text, or download it as TXT, RTF or DOCX.",
      ],
      faq: [
        {
          question: "How many words does Imla know?",
          answer:
            "Imla relies on a Uyghur dictionary of more than 441,000 words; the word list and correction data come from UyghurEdit++. It also tries to accept correctly formed words that are not in the list, such as a known stem with suffixes.",
        },
        {
          question: "I have no Uyghur keyboard. How can I type?",
          answer:
            "Type in Latin letters (ULY) and Imla converts them to Uyghur Arabic script. You can also use the on-screen Uyghur keyboard.",
        },
        {
          question: "Can I use it offline?",
          answer:
            "Yes. Install Imla as an app (PWA) and it can check text offline; in offline mode your text never leaves the browser.",
        },
      ],
    },
    keywords: [
      "ئۇيغۇرچە ئىملا تەكشۈرۈش",
      "ئىملا خاتالىقى",
      "Uyghurche imla",
      "Uyghur spell check",
      "Uyghur spelling checker",
    ],
  },
  86: {
    what: "قۇتادغۇبىلىك — يۈسۈپ خاس ھاجىپنىڭ 11-ئەسىردە يازغان «قۇتادغۇبىلىك» داستانىدىن ئېلىنغان دانالىق سۆزلىرىنى ئوقۇيدىغان ئۆزئارا تەسىرلىشىدىغان ئارخىپ. 23 مۆھۈرلەنگەن خەتنىڭ ھەر بىرى ئېچىلغاندا ئۈچ ئۆلچەملىك ئوراما قەغەزگە ئايلىنىپ، ئۇيغۇرچە بېيىتلارنى كۆرسىتىدۇ.",
    why: "«قۇتادغۇبىلىك» ئۇيغۇر ۋە تۈركىي خەلقلەرنىڭ ئەڭ قەدىمكى ئەدەبىي يادىكارلىقلىرىنىڭ بىرى. بۇ بەت ئۇنىڭ بىلىم، ئىناقلىق ۋە دانالىق ھەققىدىكى ئوي-پىكىرلىرىنى قىسقا ۋە كۆرۈمچان شەكىلدە تونۇشتۇرىدۇ.",
    how: "ئارخىپ تاختىسىدىكى خەتلەردىن بىرنى تاللاڭ. خەتنىڭ مۆھۈرى ئېچىلىپ، ئۇ ئوراما قەغەز بولۇپ يېيىلىدۇ؛ ئۈستىدە شۇ خەت قارىتىلغان داستان پېرسوناژىنىڭ ئىسمى — كۈنتۇغدى، ئايتولدى قاتارلىقلار — ۋە داستاندىن ئېلىنغان بېيىتلار بار.",
    who: "ئۇيغۇر ئەدەبىياتى ۋە تارىخىغا قىزىقىدىغانلار، ئوقۇغۇچىلار ۋە ئوقۇتقۇچىلار.",
    steps: [
      "ئارخىپ تاختىسىدىن بىر مۆھۈرلەنگەن خەتنى تاللاڭ.",
      "خەت ئېچىلىپ ئوراما قەغەزگە ئايلانغۇچە ساقلاڭ.",
      "بېيىتلارنى ئوقۇڭ.",
      "خەتنى يېپىپ، يەنە بىر خەتنى تاللاڭ.",
    ],
    faq: [
      {
        question: "«قۇتادغۇبىلىك» قاچان يېزىلغان؟",
        answer:
          "بالاساغۇنلۇق يۈسۈپ خاس ھاجىپ ئۇنى ھىجرىيە 462-يىلى (مىلادىيە 1069–1070-يىللىرى) يېزىپ تاماملىغان.",
      },
      {
        question: "مەزمۇن قايسى تىلدا؟",
        answer:
          "بېيىتلار ئۇيغۇرچە. بەتتىكى بەزى ماۋزۇ ۋە ئىزاھلار ھازىرچە ئىنگلىزچە.",
      },
    ],
    en: {
      what: "Qutadghu Bilig is an interactive archive of sayings from the 11th-century poem by Yusuf Khass Hajib. Each of its 23 sealed letters opens into a 3D scroll that shows verses in Uyghur.",
      why: "Qutadghu Bilig is one of the oldest literary works of the Uyghur and Turkic peoples. This page introduces its thoughts on knowledge, harmony and wisdom in a short, visual form.",
      how: "Choose a letter on the archive board. Its seal breaks and it unrolls into a scroll, showing the poem's character the letter is addressed to — such as Kün-Toghdi or Ay-Toldi — and verses from the poem.",
      who: "Anyone interested in Uyghur literature and history, students and teachers.",
      steps: [
        "Choose a sealed letter on the archive board.",
        "Wait for it to open into a scroll.",
        "Read the verses.",
        "Close the letter and choose another.",
      ],
      faq: [
        {
          question: "When was Qutadghu Bilig written?",
          answer:
            "Yusuf Khass Hajib of Balasagun completed it in the year 462 of the Hijra (1069–1070 CE).",
        },
        {
          question: "What language is it in?",
          answer:
            "The verses are in Uyghur. Some headings and notes on the page are still in English.",
        },
      ],
    },
    keywords: [
      "قۇتادغۇبىلىك",
      "يۈسۈپ خاس ھاجىپ",
      "Qutadghu Bilig",
      "Kutadgu Bilig verses",
    ],
  },
  87: {
    what: "ئۇيغۇرچە ئىسىملار لۇغىتى — 7132 ئۇيغۇرچە ئىسىمنىڭ مەنىسى، باشقا يېزىلىش شەكىللىرى ۋە كېلىپ چىقىشىنى ئىزدەيدىغان لۇغەت.",
    why: "بالىغا ئىسىم قويۇش — مەنە، تەلەپپۇز ۋە كېلىپ چىقىشنى بىللە ئويلىشىدىغان ئىش. ئىسىملارنىڭ مەنىسى تارقاق مەنبەلەردە بولغاچقا، بىر يەرگە توپلانغان لۇغەت ھەقىقىي ئېھتىياج.",
    how: "ئىسىمنى ئۇيغۇرچە ياكى لاتىن يېزىقىدا (ULY) ئىزدەڭ؛ جىنسى، كېلىپ چىقىشى ۋە باش ھەرپى بويىچە سۈزەلەيسىز. ھەر بىر ئىسىمنىڭ ئايرىم بېتىدە مەنىسى، باشقا يېزىلىش شەكىللىرى ۋە لاتىنچە يېزىلىشى كۆرسىتىلىدۇ.",
    who: "يېڭى ئاتا-ئانىلار، ئىسىم تەتقىقاتىغا قىزىققانلار ۋە ئۇيغۇر مەدەنىيىتىنى ئۆگىنىۋاتقانلار.",
    steps: [
      "ئىزدەش رامكىسىغا ئىسىمنى ئۇيغۇرچە ياكى لاتىن ھەرپلىرى بىلەن يېزىڭ.",
      "نەتىجىنى جىنسى، كېلىپ چىقىشى ياكى باش ھەرپى بويىچە سۈزۈڭ.",
      "ئىسىمنى چېكىپ، ئۇنىڭ مەنىسى، باشقا شەكىللىرى ۋە كېلىپ چىقىشىنى كۆرۈڭ.",
    ],
    faq: [
      {
        question: "ئۇيغۇرچە ئىسىمنىڭ مەنىسىنى قانداق بىلىمەن؟",
        answer:
          "ئىسىمنى لۇغەتتىن ئىزدەڭ — مەنىسى، باشقا يېزىلىش شەكىللىرى ۋە كېلىپ چىقىشى بىللە كۆرسىتىلىدۇ. ئۇيغۇرچە ئىسىملارنىڭ كۆپىنچىسى تۈركىي، پارس ۋە ئەرەب تىللىرىدىن كەلگەن.",
      },
      {
        question: "لۇغەتتە قانچە ئىسىم بار؟",
        answer:
          "7132 ئىسىم بار. ھەر بىرى ئۈچۈن مەنىسى، باشقا شەكىللىرى ۋە كېلىپ چىقىشى خاتىرىلەنگەن.",
      },
      {
        question: "ئىسىمنى لاتىن ھەرپلىرى بىلەن ئىزدىيەلەمدىم؟",
        answer:
          "ئىزدىيەلەيسىز. ھەر بىر ئىسىمنىڭ ئۇيغۇر لاتىن يېزىقى (ULY) دىكى شەكلى بار؛ ULY نىڭ ئالاھىدە بەلگىلىرىنى يازسىڭىزمۇ، يازمىسىڭىزمۇ تاپىدۇ.",
      },
    ],
    en: {
      what: "The Uyghur Names Dictionary lets you search 7,132 Uyghur names for their meanings, alternative spellings and origins.",
      why: "Naming a child means weighing meaning, pronunciation and origin together. Name meanings are scattered across many sources, so one searchable dictionary meets a real need.",
      how: "Search for a name in Uyghur or Latin script (ULY), and filter by gender, origin and first letter. Each name's own page shows its meaning, alternative spellings and Latin spelling.",
      who: "New parents, people interested in names, and anyone learning about Uyghur culture.",
      steps: [
        "Type a name into the search box in Uyghur or Latin letters.",
        "Filter the results by gender, origin or first letter.",
        "Open a name to see its meaning, alternative forms and origin.",
      ],
      faq: [
        {
          question: "How do I find the meaning of a Uyghur name?",
          answer:
            "Search for the name in the dictionary; its meaning, alternative spellings and origin are shown together. Most Uyghur names come from Turkic, Persian and Arabic.",
        },
        {
          question: "How many names does the dictionary contain?",
          answer:
            "It contains 7,132 names, each recorded with its meaning, alternative forms and origin.",
        },
        {
          question: "Can I search for names in Latin letters?",
          answer:
            "Yes. Every name has a Uyghur Latin (ULY) spelling, and search finds it whether or not you type the ULY accent marks.",
        },
      ],
    },
    keywords: [
      "ئۇيغۇرچە ئىسىملار",
      "ئىسىم مەنىسى",
      "بالا ئىسمى",
      "Uyghurche isimlar",
      "Uyghur names meaning",
      "Uyghur baby names",
    ],
  },
  88: {
    what: "ئۇرۇق ئاتلىسى — بۇغداي، شال، قوناق، پۇرچاق، سېرىق پۇرچاق، نۇقۇت، پاختا ۋە ئاپتاپپەرەستىن ئىبارەت سەككىز ئاساسلىق زىرائەتنىڭ ئۇرۇقىنى ئۈچ ئۆلچەملىك ھالەتتە كۆرسىتىدىغان زىرائەت ئىلمى ئاتلىسى. ئۇيغۇرچە ۋە ئىنگلىزچە ئوقۇغىلى بولىدۇ.",
    why: "ئۇرۇقنىڭ ئىچكى قۇرۇلمىسىنى ۋە ئۈنۈپ چىقىشىنى كۆز بىلەن كۆرۈش تەس. ھەر بىر ئۇرۇقنى ئۈچ ئۆلچەملىك ئۈلگىدە ئايلاندۇرۇپ، قۇرۇلمىلىرىنى بەلگە ئارقىلىق ئۆگىنىش بىئولوگىيە ۋە يېزا ئىگىلىك دەرسىنى جانلاندۇرىدۇ.",
    how: "ئۇرۇق كۈتۈپخانىسىدىن بىر ئۇرۇقنى تاللاپ، ئۇنىڭ پۈتۈن، كېسىلگەن ياكى ئۈنۈۋاتقان ھالىتىنى ئېچىڭ. ئۈلگىنى ئايلاندۇرۇپ چوڭايتىڭ، بەلگىلەرنى چېكىپ قۇرۇلمىلارنى ئوقۇڭ؛ ئاندىن دەرس ۋە سىناق ئارقىلىق ئۆگەنگەنلىرىڭىزنى تەكشۈرۈڭ. ئىككى ئۇرۇقنى ھەقىقىي ئۆلچىمىدە يانمۇيان قويۇپ سېلىشتۇرالايسىز.",
    who: "بىئولوگىيە ۋە يېزا ئىگىلىك ئوقۇغۇچىلىرى، ئوقۇتقۇچىلار ۋە ئۆسۈملۈككە قىزىققانلار.",
    steps: [
      "ئۇرۇق كۈتۈپخانىسىدىن بىر ئۇرۇقنى تاللاڭ.",
      "پۈتۈن، كېسىلگەن ياكى ئۈنۈۋاتقان ھالەتنىڭ بىرىنى تاللاڭ.",
      "ئۈلگىنى ئايلاندۇرۇپ چوڭايتىڭ، بەلگىنى چېكىپ قۇرۇلمىنىڭ چۈشەندۈرۈشىنى ئوقۇڭ.",
      "دەرسنى ئوقۇپ، سىناق بىلەن ئۆزىڭىزنى تەكشۈرۈڭ.",
    ],
    faq: [
      {
        question: "ئاتلاستا قايسى زىرائەتلەر بار؟",
        answer:
          "بۇغداي، شال، قوناق، پۇرچاق، سېرىق پۇرچاق، نۇقۇت، پاختا ۋە ئاپتاپپەرەس — جەمئىي سەككىز زىرائەت. ھەر بىرىنىڭ ئۈچ خىل ئۈچ ئۆلچەملىك ئۈلگىسى بار.",
      },
      {
        question: "تورسىز ئىشلىتەلەمدىم؟",
        answer:
          "بولىدۇ. پۈتۈن ئاتلاسنى ئۈسكۈنىڭىزگە ساقلىۋېلىپ، تور يوق ۋاقىتتىمۇ ئىشلىتەلەيسىز.",
      },
    ],
    en: {
      what: "Seed Atlas is a crop-science atlas showing the seeds of eight staple crops in 3D: wheat, rice, maize, bean, soybean, pea, cotton and sunflower. It reads in Uyghur and English.",
      why: "A seed's inner structure and germination are hard to see with the naked eye. Turning each seed around in a 3D model and learning its structures through markers brings biology and agriculture lessons to life.",
      how: "Choose a seed in the seed library and open its whole, sectioned or germinating state. Rotate and zoom the model, click markers to read about each structure, then check what you learned with a lesson and quiz. You can also set two seeds side by side at true scale.",
      who: "Biology and agriculture students, teachers, and anyone interested in plants.",
      steps: [
        "Choose a seed from the seed library.",
        "Pick its whole, sectioned or germinating state.",
        "Rotate and zoom the model, and click a marker to read about a structure.",
        "Read the lesson, then test yourself with the quiz.",
      ],
      faq: [
        {
          question: "Which crops are in the atlas?",
          answer:
            "Eight: wheat, rice, maize, bean, soybean, pea, cotton and sunflower. Each has three 3D models.",
        },
        {
          question: "Can I use it offline?",
          answer:
            "Yes. You can save the whole atlas to your device and use it without an internet connection.",
        },
      ],
    },
    keywords: [
      "ئۇرۇق ئاتلىسى",
      "زىرائەت ئىلمى",
      "Seed Atlas",
      "3D seed anatomy",
      "crop science Uyghur",
    ],
  },
  89: {
    what: "ماشىنا مۇسابىقىسى (بوستان بەيگىچىلىرى) — ئۇيغۇرچە ئارايۈزلۈك، ھەقسىز 3D كارت مۇسابىقە ئويۇنى. «قەشقەر بوستانلىقى» ۋە «تەكلىماكان كېچە بەيگىسى» دېگەن ئىككى يولدا يەتتە رەقىب بىلەن مۇسابىقىلىشىسىز.",
    why: "ئۇيغۇرچە ئويۇنلار ئاز. بۇ ئويۇندا كونا شەھەر كوچىلىرى، بازار، ئانار باغلىرى ۋە قۇملۇق قاتارلىق تونۇش مەنزىرىلەر ئارىسىدا ئۆز تىلىڭىزدا ئوينايسىز؛ قوغۇن كۈچى، نان قالقىنى، چاي كۈچى ۋە داپ دولقۇنى دېگەندەك نەرسىلەرمۇ ئۇيغۇر تۇرمۇشىدىن ئېلىنغان.",
    how: "مۇسابىقە، يالغۇز ۋاقىت سىنىقى ياكى ئۆزىڭىز تەڭشىگەن مۇسابىقىنى تاللاڭ. W ياكى ↑ تېزلىتىدۇ، S ياكى ↓ توختىتىدۇ، A/D ياكى ←/→ بۇرايدۇ؛ Space نى بېسىپ سىيرىلىپ، قويۇۋەتسىڭىز تېزلىك ئالىسىز. تېلېفون ۋە پلانشېتتا ئېكران كونترولى چىقىدۇ.",
    who: "ئۇيغۇرچە ئويۇن ئىزدەۋاتقان بالىلار، ياشلار ۋە ئائىلىلەر.",
    steps: [
      "ئويۇن تۈرىنى تاللاڭ — مۇسابىقە، ۋاقىت سىنىقى ياكى ئۆزىڭىز تەڭشەيدىغان مۇسابىقە.",
      "يولنى تاللاڭ — قەشقەر بوستانلىقى ياكى تەكلىماكان كېچە بەيگىسى.",
      "ئۆزىڭىز تەڭشەيدىغان مۇسابىقىدە 1، 3 ياكى 5 ئايلانما ۋە 4 ياكى 8 مۇسابىقىچى تاللاڭ.",
      "يولدا ئالغان نەرسىلەرنى E بىلەن ئىشلىتىڭ؛ يولدىن چىقىپ كەتسىڭىز R نى بېسىڭ.",
    ],
    faq: [
      {
        question: "تېلېفوندا ئوينىغىلى بولامدۇ؟",
        answer:
          "بولىدۇ. ئېكرانغا تېگىپ ئىشلىتىلىدىغان ئۈسكۈنىلەردە ئېكران كونترولى ئۆزلۈكىدىن چىقىدۇ. كومپيۇتېردا ئىنگلىزچە ياكى ئۇيغۇرچە كۇنۇپكا تاختىسى بىلەن ئوينىسىڭىز بولىدۇ.",
      },
      {
        question: "ئىككى يولنىڭ پەرقى نېمە؟",
        answer:
          "قەشقەر بوستانلىقى — كونا شەھەر كوچىلىرى، بازار ۋە ئانار باغلىرىدىن ئۆتىدىغان 779 مېتىرلىق يول. تەكلىماكان كېچە بەيگىسى — ئاي ئاستىدىكى 1,830 مېتىرلىق قۇملۇق يولى؛ بۇ يەردە «ئاي دولقۇنى» (Q) بىلەن قۇم ئۈستىدە تېز سىيرىلالايسىز.",
      },
    ],
    en: {
      what: "Car Race (Oasis Racers) is a free 3D kart racing game with a Uyghur interface. Race seven opponents on two courses: Kashgar Oasis and the Taklamakan Night Run.",
      why: "There are few games in Uyghur. Here you race through familiar scenes — old-city streets, bazaars, pomegranate gardens and desert — in your own language, and the power-ups, such as melon power, the nan shield, tea boost and the dap wave, come from Uyghur daily life.",
      how: "Choose a race, a solo time trial or a custom race. W or ↑ accelerates, S or ↓ brakes, A/D or ←/→ steers; hold Space to drift and release it for a boost. On phones and tablets, touch controls appear.",
      who: "Children, young people and families looking for a game in Uyghur.",
      steps: [
        "Choose a mode — race, time trial or custom race.",
        "Choose a course — Kashgar Oasis or the Taklamakan Night Run.",
        "In a custom race, pick 1, 3 or 5 laps and 4 or 8 racers.",
        "Use collected items with E, and press R if you leave the road.",
      ],
      faq: [
        {
          question: "Can I play on a phone?",
          answer:
            "Yes. Touch controls appear automatically on touch devices. On a computer, both English and Uyghur keyboard layouts work.",
        },
        {
          question: "How do the two courses differ?",
          answer:
            "Kashgar Oasis is a 779-metre circuit through old-city streets, bazaars and pomegranate gardens. The Taklamakan Night Run is a 1,830-metre desert circuit under the moon, where Moonwake (Q) lets you surf fast across the sand.",
        },
      ],
    },
    keywords: [
      "ئۇيغۇرچە ماشىنا ئويۇنى",
      "بوستان بەيگىچىلىرى",
      "Uyghurche oyun",
      "Uyghur racing game",
    ],
  },
  90: {
    what: "بالىلار كىتابلىرى (ئاي نۇرى) — بالىلار ئۈچۈن ئۇخلاش ئالدىدا ئوقۇيدىغان ئۇيغۇرچە رەسىملىك ھېكايىلەر كىتابخانىسى. 17 كىتاب بار؛ ھېكايىلەرنى ئۇيغۇرچە، ئىنگلىزچە ياكى ياپونچە ئوقۇغىلى بولىدۇ، بەتلەردىكى رەسىملەر ئۈچ ئۆلچەملىك ئورنىدىن تۇرىدۇ.",
    why: "ئۇيغۇرچە بالىلار كىتابى ئاز، بولۇپمۇ چەتئەلدە. ئانا تىلدىكى رەسىملىك ھېكايىلەر بالىلارنىڭ تىلى ۋە مەدەنىيىتىنى ساقلاشقا ياردەم بېرىدۇ؛ ئىنگلىزچە ۋە ياپونچە تەرجىمىسى ئائىلىدىكى ھەممەيلەننىڭ بىللە ئوقۇشىغا ئىمكان بېرىدۇ.",
    how: "كىتاب جازىسىدىن بىر كىتابنى تاللاڭ؛ كىتاب ئۈستەلدە ئېچىلىپ، بەتتىكى رەسىملەر ئورنىدىن تۇرىدۇ. ھېكايىنى ئۆزىڭىز ئوقۇيالايسىز ياكى ئۈسكۈنىنىڭ ئاۋازى بىلەن ئوقۇتالايسىز؛ ئوقۇلۇۋاتقان سۆز گەۋدىلىنىدۇ. «چىن تۆمۈر باتۇر» ۋە «سادىر پالۋان» قاتارلىق كىتابلارنىڭ ئاخىرىدا كىچىك سوئال بار.",
    who: "بالىلار، ئاتا-ئانىلار ۋە ئوقۇتقۇچىلار — بولۇپمۇ ئۇخلاش ئالدىدا بالىسى بىلەن بىللە ھېكايە ئوقۇيدىغان ئائىلىلەر. يۇقىرى جازىدىكى «نۇزۇگۇم» چوڭراق بالىلار ئۈچۈن.",
    steps: [
      "كىتاب جازىسىدىن بىر كىتابنى تاللاڭ.",
      "تەڭشەكتىن ئوقۇش تىلىنى تاللاڭ — ئۇيغۇرچە، ئىنگلىزچە ياكى ياپونچە.",
      "بەتلەرنى ۋاراقلاڭ، خالىسىڭىز ئاۋازلىق ئوقۇتۇڭ.",
      "كەچتە ئوقۇش ئۈچۈن باشتىكى ئاسمان كۇنۇپكىسى بىلەن كېچە ھالىتىگە ئۆتۈڭ.",
    ],
    faq: [
      {
        question: "ھېكايىلەرنى ئاۋازلىق ئاڭلىغىلى بولامدۇ؟",
        answer:
          "بولىدۇ. ئۈسكۈنىڭىزنىڭ ئاۋازلىق ئوقۇش ئىقتىدارى ھېكايىنى ئوقۇپ، ئوقۇلۇۋاتقان سۆزنى گەۋدىلەندۈرىدۇ؛ ئالتە كىتابنىڭ ئىنگلىزچە ۋە ياپونچە ئاۋازى ئالدىن ئۈنگە ئېلىنغان. ئۇيغۇرچە ئوقۇش ئۈچۈن ئۈسكۈنىڭىزدە ئۇيغۇرچە ئاۋاز بولۇشى كېرەك.",
      },
      {
        question: "ئوقۇش ئىلگىرىلىشى ساقلىنامدۇ؟",
        answer:
          "ساقلىنىدۇ. بەت نومۇرى ۋە تەڭشەكلەر پەقەت ئۈسكۈنىڭىزدە ساقلىنىدۇ؛ شەخسىي ئۇچۇر يىغىلمايدۇ، ھېچنېمە سىرتقا يوللانمايدۇ.",
      },
    ],
    en: {
      what: "Kidsbook (Aynuri) is a library of illustrated Uyghur bedtime stories for children. There are 17 books, each readable in Uyghur, English or Japanese, and the pictures rise off the page in 3D.",
      why: "Uyghur children's books are scarce, especially abroad. Illustrated stories in their mother tongue help children keep their language and culture, and the English and Japanese translations let the whole family read together.",
      how: "Choose a book from the shelf; it opens on the desk and its pictures stand up off the page. Read the story yourself or have the device read it aloud, with each word highlighted as it is read. Books such as Chin Tömür Batur and Sadir Palwan end with a short quiz.",
      who: "Children, parents and teachers — above all families who read a story together before bed. Nuzugum, on the upper shelf, is for older children.",
      steps: [
        "Choose a book from the shelf.",
        "Pick the reading language in Settings — Uyghur, English or Japanese.",
        "Turn the pages, and have them read aloud if you like.",
        "For bedtime reading, switch to night mode with the sky button at the top.",
      ],
      faq: [
        {
          question: "Can the stories be read aloud?",
          answer:
            "Yes. Your device's speech reads the story and highlights each word; six books also have recorded English and Japanese narration. Uyghur read-aloud needs a Uyghur voice on your device.",
        },
        {
          question: "Is reading progress saved?",
          answer:
            "Yes. Page numbers and settings are saved only on your device; nothing personal is collected and nothing leaves the device.",
        },
      ],
    },
    keywords: [
      "ئۇيغۇرچە بالىلار كىتابى",
      "ئۇيغۇرچە رەسىملىك ھېكايە",
      "Uyghurche balilar kitabi",
      "Uyghur children's books",
      "ئۇخلاش ئالدىدىكى ھېكايە",
      "Uyghur bedtime stories",
    ],
  },
  91: {
    what: "كىلاسسىك قويغۇچ — ئۇيغۇر مۇزىكىسى ئۈچۈن ياسالغان ئۈچ ئۆلچەملىك پىلاستىنكا قويغۇچ. توققۇز ئۇيغۇرچە ناخشا ۋە كۈي ئىچىگە قاچىلانغان؛ ھەر بىر پىلاستىنكىنىڭ مۇقاۋىسى ئۇيغۇر نەقىشلىرى بىلەن سىزىلغان.",
    why: "ئۇيغۇر مۇزىكىسىنى زامانىۋى ۋە گۈزەل شەكىلدە ئاڭلاش ئىمكانىيىتى بېرىدۇ؛ ئەتلەس، سەككىز بۇلۇڭلۇق يۇلتۇز، دۇتار، راۋاپ ۋە داپقا ئوخشاش مەدەنىيەت بەلگىلىرى مۇقاۋىلاردا جانلىنىدۇ.",
    how: "مۇندەرىجىدىن بىر ناخشىنى تاللىسىڭىز، پىلاستىنكا قويغۇچقا قويۇلۇپ ئايلىنىشقا باشلايدۇ. ئاۋاز، ئاۋاز تونى ۋە قويۇش سۈرئىتىنى تەڭشىيەلەيسىز، ناخشىنىڭ خالىغان يېرىگە ئاتلىيالايسىز. چاڭ يېپىنچىسىنى چېكىپ ئاچقىلى، كۇنۇپكا، مائۇس چاقى ياكى ئىككى بارماق بىلەن يېقىنلاشتۇرغىلى بولىدۇ. «مەركەزلىشىش» ھالىتى بەتنى پەقەت قويغۇچقىلا قىسقارتىدۇ.",
    who: "ئۇيغۇر مۇزىكىسىنى ياخشى كۆرىدىغانلار، ئۇيغۇر نەقىشلىرىگە قىزىقىدىغان لايىھەلىگۈچىلەر ۋە مۇزىكا ئاڭلاشنى ياقتۇرىدىغان ھەممە ئادەم.",
    steps: [
      "مۇندەرىجىنى ئېچىپ بىر ناخشىنى تاللاڭ.",
      "پىلاستىنكا ئايلانغاندا ئاۋاز ۋە ئاۋاز تونىنى تەڭشەڭ.",
      "ئىلگىرىلەش سىزىقى بىلەن ناخشىنىڭ خالىغان يېرىگە ئاتلاڭ.",
      "خالىسىڭىز «مەركەزلىشىش» ھالىتىگە ئۆتۈپ، پەقەت قويغۇچنى كۆرۈڭ.",
    ],
    faq: [
      {
        question: "قانداق ناخشىلار بار؟",
        answer:
          "توققۇز ناخشا ۋە كۈي بار، جۈملىدىن دۇتتار، تەمبۇر ۋە ۋادىرىخا (تەڭكەش مۇزىكا). قويغۇچتا پەقەت ناخشا ناملىرى كۆرسىتىلىدۇ.",
      },
      {
        question: "تېلېفوندا ئىشلەمدۇ؟",
        answer:
          "ئىشلەيدۇ. بەت كىچىك تېلېفوندىن چوڭ ئېكرانغىچە ماسلىشىدۇ، قاراڭغۇ ۋە يورۇق ھالەتلىرى بار.",
      },
    ],
    en: {
      what: "Classic Player is a 3D vinyl record player made for Uyghur music. Nine Uyghur songs and instrumentals are built in, and every record sleeve is drawn with Uyghur ornament.",
      why: "It offers a modern, beautiful way to listen to Uyghur music, with cultural motifs — atlas silk, the eight-pointed star, the dutar, rawap and dap — brought to life on the sleeves.",
      how: "Pick a song from the catalogue and the record drops onto the turntable and starts spinning. Adjust the volume, tone and playback speed, and jump to any point in the song. Click the dust cover to open it, and zoom with the buttons, the mouse wheel or a pinch. Focus mode shrinks the page down to just the player.",
      who: "Lovers of Uyghur music, designers interested in Uyghur ornament, and anyone who enjoys listening to music.",
      steps: [
        "Open the catalogue and choose a song.",
        "Adjust the volume and tone while the record spins.",
        "Use the progress bar to jump to any point in the song.",
        "Switch to focus mode if you want to see only the player.",
      ],
      faq: [
        {
          question: "Which songs are there?",
          answer:
            "There are nine songs and instrumentals, including Duttar, Tembur and Wadirikha (instrumental). The player shows song titles only.",
        },
        {
          question: "Does it work on a phone?",
          answer:
            "Yes. The page fits everything from a small phone to a large screen, with dark and light modes.",
        },
      ],
    },
    keywords: [
      "ئۇيغۇر مۇزىكىسى",
      "پىلاستىنكا قويغۇچ",
      "Uyghur music player",
      "3D vinyl player Uyghur",
    ],
  },
  92: {
    what: "12 مۇقام — ئۇيغۇر ئون ئىككى مۇقامىنى رەسىم، چالغۇ ۋە تارىخ ئارقىلىق تونۇشتۇرىدىغان سەنئەت تور بېتى. ئۇيغۇرچە، ئىنگلىزچە ۋە ياپونچە ئوقۇغىلى بولىدۇ.",
    why: "مۇقام ئۇيغۇرلارنىڭ مەدەنىي تۇرمۇشىدا ناخشا، ساز، شېئىر ۋە ئۇسسۇلنى بىرلەشتۈرگەن سەنئەت بولۇپ، UNESCO تەرىپىدىن غەيرىي ماددىي مەدەنىيەت مىراسى دەپ ئېتىراپ قىلىنغان. بۇ بەت ئون ئىككى مۇقامنى رەسىمدىكى سازەندىلەر ۋە چالغۇلار ئارقىلىق چۈشىنىشلىك تونۇشتۇرىدۇ.",
    how: "ساتار، دۇتار، راۋاپ، داپ، قالۇن ۋە چاڭ كارتىلىرىنى ئېچىپ، ھەر بىر چالغۇنىڭ تونۇشتۇرۇشىنى ئوقۇڭ. ئون ئىككى مۇقام بۆلىكىدىن بىر مۇقامنى تاللىسىڭىز، ئۇنىڭ ئۇيغۇرچە نامى ۋە مەنىسى كۆرسىتىلىدۇ. ئاۋاز كۇنۇپكىسىنى باسسىڭىز، مۇقامدىن ئىلھاملانغان ئەسلى چالغۇ مۇزىكىسى قويۇلىدۇ.",
    who: "ئۇيغۇر مۇزىكىسى ۋە مەدەنىيىتىگە قىزىققانلار، ئوقۇغۇچىلار، ئوقۇتقۇچىلار ۋە مۇقامنى بالىلىرىغا تونۇشتۇرماقچى بولغان ئائىلىلەر.",
    steps: [
      "بەتنىڭ ئۈستىدىكى تىل تاللىغۇچتىن ئۇيغۇرچە، ئىنگلىزچە ياكى ياپونچىنى تاللاڭ.",
      "ئالتە چالغۇنىڭ كارتىسىنى ئېچىپ، ھەر بىرىنىڭ تونۇشتۇرۇشىنى ئوقۇڭ.",
      "مىراس بۆلىكىدىكى رەسىمنى ئېچىپ، نومۇرلانغان سەككىز تەپسىلاتنى چوڭايتىپ كۆرۈڭ.",
      "ئون ئىككى مۇقام بۆلىكىدىن بىر مۇقامنى تاللاپ، ئۇنىڭ نامى ۋە مەنىسى بىلەن تونۇشۇڭ.",
    ],
    faq: [
      {
        question: "ئون ئىككى مۇقام دېگەن نېمە؟",
        answer:
          "ئون ئىككى مۇقام — ئون ئىككى چوڭ يۈرۈشلۈك ئەسەردىن تەركىب تاپقان ئۇيغۇر مۇقاملىرى توپلىمى. ھەر بىر مۇقام ئادەتتە چوڭ نەغمە، داستان ۋە مەشرەپتىن ئىبارەت ئۈچ چوڭ بۆلەكتىن تۈزۈلىدۇ. ئۇ دولان، تۇرپان ۋە قۇمۇل مۇقاملىرى بىلەن بىرگە ئۇيغۇر مۇقام ئەنئەنىسىنىڭ بىر قىسمى.",
      },
      {
        question: "بەتتە قايسى چالغۇلار تونۇشتۇرۇلغان؟",
        answer:
          "ساتار، دۇتار، راۋاپ، داپ، قالۇن ۋە چاڭ — جەمئىي ئالتە چالغۇ. ھەر بىرىنىڭ كارتىسىدا تونۇشتۇرۇشى ۋە ئۇنى رەسىمدىن تونۇش ئۇسۇلى بار.",
      },
      {
        question: "بەتتىكى مۇزىكا ئون ئىككى مۇقامنىڭ ئۈن خاتىرىسىمۇ؟",
        answer:
          "ياق. ئاۋاز كۇنۇپكىسىنى باسقاندىلا ئاڭلىنىدىغان بۇ مۇزىكا ساتار، دۇتار، راۋاپ، داپ، قالۇن ۋە چاڭ ئاۋازىنى كومپيۇتېردا ياساپ چىقارغان، مۇقامدىن ئىلھاملانغان ئەسلى ئەسەر. ئۇ ئون ئىككى مۇقامنىڭ ئۈن خاتىرىسى ياكى نوتىسى ئەمەس.",
      },
      {
        question: "ئاماننىساخان كىم؟",
        answer:
          "ئاماننىساخان (تەخمىنەن 1526–1560) — 16-ئەسىردىكى يەكەن خانلىقىدا ياشىغان شائىرە ۋە مۇزىكانت. ئۇ ئون ئىككى مۇقامنى توپلاش، رەتلەش ۋە ساقلاپ قېلىشقا تۆھپە قوشقان شەخس دەپ قارىلىدۇ.",
      },
    ],
    en: {
      what: "12 Muqam is an art website that introduces the Uyghur Twelve Muqam through painting, instruments and history. It can be read in Uyghur, English and Japanese.",
      why: "Muqam combines song, instrumental music, poetry and dance in Uyghur cultural life, and UNESCO recognizes it as intangible cultural heritage. The site introduces the Twelve Muqam through the musicians and instruments in an ensemble painting.",
      how: "Open the cards for the satar, dutar, rawap, dap, qalun and chang to read about each instrument. Choose a suite in the Twelve Muqam section to see its Uyghur name and meaning. Press the sound button to play an original, Muqam-inspired instrumental score.",
      who: "Anyone interested in Uyghur music and culture, students, teachers, and families who want to introduce Muqam to their children.",
      steps: [
        "Choose Uyghur, English or Japanese from the language selector at the top of the page.",
        "Open the cards for the six instruments and read about each one.",
        "Open the painting in the heritage section and zoom into its eight numbered details.",
        "Choose a suite in the Twelve Muqam section to learn its name and meaning.",
      ],
      faq: [
        {
          question: "What is the Twelve Muqam?",
          answer:
            "The Twelve Muqam is a collection of twelve extended Uyghur suites. Each suite is usually described in three broad sections: Chong Naghma, Dastan and Meshrep. Alongside the Dolan, Turpan and Hami muqams, it is part of the Uyghur muqam tradition.",
        },
        {
          question: "Which instruments does the site introduce?",
          answer:
            "Six: the satar, dutar, rawap, dap, qalun and chang. Each card describes the instrument and how to recognize it in the painting.",
        },
        {
          question: "Is the music a recording of the Twelve Muqam?",
          answer:
            "No. The music, which plays only after you press the sound button, is an original Muqam-inspired piece synthesized from satar, dutar, rawap, dap, qalun and chang sounds. It is not a recording or transcription of the Twelve Muqam.",
        },
        {
          question: "Who was Amannisa Khan?",
          answer:
            "Amannisa Khan (c. 1526–1560) was a poet and musician of sixteenth-century Yarkand. She is traditionally credited with helping collect, organize and preserve the Twelve Muqam.",
        },
      ],
    },
    keywords: [
      "ئون ئىككى مۇقام",
      "ئۇيغۇر مۇقامى",
      "مۇقام",
      "On ikki muqam",
      "Twelve Muqam",
      "Uyghur Muqam",
      "Uyghur music instruments",
    ],
  },
  94: {
    what: "بىخەتەر قايتىش ھەرىكىتى (مەرگەن) — قەغەز ۋە سىياھ ئۇسلۇبىدىكى بىرىنچى شەخس نۇقتىسىدىن ئوينىلىدىغان قۇتقۇزۇش ئويۇنى. ھەربىي بازىغا يوشۇرۇن كىرىپ، گۆرۈگە ئېلىنغان كىشىنى تېپىپ، بىللە قېچىپ چىقىسىز. ئويۇن پۈتۈنلەي ئۇيغۇرچە.",
    why: "ئۇيغۇرچە كۆرۈنمە يۈزلۈك ئۈچ ئۆلچەملىك ئويۇنلار ئاز. بۇ ئويۇندا تىزىملىك، خەرىتە ۋە قاراۋۇللارنىڭ سۆزلىرى ئۇيغۇرچە خەت بىلەن كۆرسىتىلىدۇ.",
    how: "بازا ئىچىدە ماڭىڭ، شوتا ۋە ئىشىكلەردىن ئۆتۈڭ، سىم ئارغامچا بىلەن سىيرىلىڭ. قاراۋۇل، كۆزىتىش كامېراسى ۋە ئاگاھلاندۇرۇش سىگنالىدىن ئېھتىيات قىلىڭ؛ گۆرۈگە ئېلىنغان كىشىنى تاپقاندىن كېيىن جىپ بىلەن قېچىپ چىقىڭ. كونترول ئۇچۇرلىرى ئويۇن تىزىملىكىدە.",
    who: "بىرىنچى شەخس ھەرىكەت ۋە ستراتېگىيە ئويۇنلىرىنى ياخشى كۆرىدىغانلار.",
    steps: [
      "«ۋەزىپىنى باشلاش» نى تاللاڭ؛ كونترول كۇنۇپكىلىرى ئويۇن تىزىملىكىدە كۆرسىتىلگەن.",
      "بازا خەرىتىسىدىن يول تېپىپ، قاراۋۇل ۋە كامېرالاردىن ئېھتىيات قىلىڭ.",
      "گۆرۈگە ئېلىنغان كىشىنى تېپىپ، ئۇنى بىللە ئېلىپ مېڭىڭ.",
      "جىپ بىلەن بازىدىن قېچىپ ۋەزىپىنى تاماملاڭ.",
    ],
    faq: [
      {
        question: "ئويۇندىكى سۆزلەر ئۇيغۇرچىمۇ؟",
        answer:
          "ھەئە. تىزىملىك، خەرىتە ۋە قاراۋۇللارنىڭ سۆزلىرى ئۇيغۇرچە خەت بىلەن كۆرسىتىلىدۇ؛ ئاۋاز ئۈنۈملىرى ساقلانغان.",
      },
      {
        question: "ئەركىن ئايلىنىش ھالىتى بارمۇ؟",
        answer:
          "بار. بازىنى ۋەزىپىسىز ئەركىن ئايلىنىپ كۆرۈش ھالىتى بار.",
      },
    ],
    en: {
      what: "Operation Safe Return (Mergen) is a first-person rescue game with a paper-and-ink look. Infiltrate a military base, find the hostage and escape together. The game is entirely in Uyghur.",
      why: "There are few 3D games with a Uyghur interface. Here the menus, map and guards' lines are all shown in Uyghur script.",
      how: "Move through the base, climb ladders, pass through doors and ride a zipline. Watch out for guards, security cameras and alarms; once you find the hostage, escape by jeep. The controls are listed in the game menu.",
      who: "Players who enjoy first-person action and strategy games.",
      steps: [
        "Select Begin mission; the controls are shown in the game menu.",
        "Find your way using the base map and avoid guards and cameras.",
        "Find the hostage and lead them out with you.",
        "Escape the base by jeep to complete the mission.",
      ],
      faq: [
        {
          question: "Is the game text in Uyghur?",
          answer:
            "Yes. The menus, map and guards' lines are shown in Uyghur script; sound effects remain.",
        },
        {
          question: "Is there a free-exploration mode?",
          answer:
            "Yes. You can explore the base freely without a mission.",
        },
      ],
    },
    keywords: [
      "مەرگەن",
      "بىخەتەر قايتىش ھەرىكىتى",
      "Operation Safe Return",
      "Uyghur first-person game",
    ],
  },
  95: {
    what: "سىياھ — زېمىن توپىلىڭى تۆتكە تۆت گۇرۇپپا زېمىن تالىشىدىغان رەڭلىك ئويۇن. مەيداننى گۇرۇپپىڭىزنىڭ سىياھ رەڭگىگە بويايسىز؛ مۇسابىقە ئاخىرىدا كۆپرەك زېمىنغا ئىگە بولغان گۇرۇپپا ئۇتىدۇ.",
    why: "بۇ ئويۇندا يول ئېچىش، زېمىننى ساقلاش ۋە سىياھنى تولۇقلاش بىرلىكتە مۇھىم. ئۆز سىياھىڭىزدا ئۈزۈش سىزنى تېزلىتىدۇ، رەقىبنىڭ سىياھى بولسا ئاستىلىتىدۇ ۋە زىيان سالىدۇ.",
    how: "كومپيۇتېردا WASD بىلەن ھەرىكەت قىلىڭ، مائۇس بىلەن نىشانلاڭ ۋە ئېتىڭ. Shift نى بېسىپ تۇرۇپ ئۆز سىياھىڭىزدا ئۈزۈڭ؛ Space سەكرەش، Tab خەرىتە، Esc ۋاقىتلىق توختىتىش ئۈچۈن.",
    who: "زېمىن تالىشىش، رەڭلىك ھەرىكەت ئويۇنلىرى ۋە ئۇيغۇرچە ئويۇن كۆرۈنمە يۈزىگە قىزىقىدىغانلار.",
    steps: ["باشلاش ئېكرانىنى چېكىپ باش تىزىملىككە كىرىڭ، «ئويناش ئۇسۇلى» دىن قائىدىلەرنى كۆرۈڭ.", "«ئويناش» نى تاللاپ، مەيدان ۋە ۋاقىت كۆرۈنۈشىنى تاللاڭ.", "ئالدىڭىزدىكى زېمىننى بوياڭ، ئاندىن ئۆز سىياھىڭىزدا ئۈزۈپ سىياھنى تولۇقلاڭ."],
    example: "بازىدىن يول ئېچىش ئۈچۈن ئالدىڭىزنى بوياڭ، Shift نى بېسىپ سىياھ ئىچىدە ئىلگىرىلەڭ. تامغا چىقماقچى بولسىڭىز، ئالدى بىلەن تامنى ئۆز رەڭگىڭىزگە بوياڭ.",
    faq: [
      { question: "غەلىبە قانداق بەلگىلىنىدۇ؟", answer: "مۇسابىقە ئاخىرىدا مەيداننىڭ كۆپرەك قىسمىنى ئۆز رەڭگىگە بويىغان گۇرۇپپا ئۇتىدۇ. شۇڭا زېمىن بوياشنى داۋاملاشتۇرۇش مۇھىم." },
      { question: "سىياھنى قانداق تولۇقلايمەن؟", answer: "ئۆز گۇرۇپپىڭىزنىڭ سىياھىغا كىرىپ Shift نى بېسىپ تۇرۇڭ. ئۈزۈش جەريانىدا سىياھ تولۇقلىنىدۇ؛ رەقىب سىياھىدا بۇ ئۈنۈم بولمايدۇ." },
    ],
    en: {
      what: "Seyah is a colorful 4-on-4 turf battle. Paint the arena in your team's ink; the team covering more ground at the end wins.",
      why: "Opening routes, keeping territory and refilling ink all matter. Swimming through your own ink speeds you up, while enemy ink slows you down and causes damage.",
      how: "On a computer, move with WASD and use the mouse to aim and shoot. Hold Shift to swim in your ink. Space jumps, Tab opens the map and Esc pauses the game.",
      who: "Players who enjoy territory-based action and want a game interface in Uyghur.",
      steps: ["Click through the start screen and open the how-to-play menu to read the rules.", "Choose Play, then select a stage and time-of-day setting.", "Paint a route ahead, then swim through your ink to move and refill."],
      example: "Paint a path out of your base, then hold Shift to swim along it. To climb a wall, paint it in your team's color first.",
      faq: [
        { question: "How is the winner decided?", answer: "The team whose ink covers more of the arena at the end wins. Keep painting territory throughout the match." },
        { question: "How do I refill ink?", answer: "Move into your team's ink and hold Shift. Swimming in your own ink refills it; enemy ink does not provide this benefit." },
      ],
    },
    keywords: ["سىياھ", "زېمىن توپىلىڭى", "Seyah", "Uyghur turf battle"],
  },
  96: {
    what: "سىياھ دولقۇنى — مەيدان، قورال-جابدۇق ۋە جەڭ قائىدىسىنى تاللىغىلى بولىدىغان سىياھ جېڭى. ھازىرقى باشلاش ئېكرانىدا زېمىن جېڭى ئالتەگە ئالتە گۇرۇپپا شەكلىدە كۆرسىتىلىدۇ.",
    why: "زېمىن جېڭىدە ئۈچ مىنۇت ئىچىدە كۆپرەك يەرنى بوياش كېرەك. «مەركەزنى ئىگىلەش» ۋە «ئاخىرقى ئەترەت» قائىدىلىرىدە غەلىبە شەرتى باشقىچە بولغاچقا، باشلاشتىن بۇرۇن قائىدىنى كۆرۈڭ.",
    how: "WASD ياكى يۆنىلىش كونۇپكىلىرى بىلەن مېڭىڭ، مائۇس بىلەن نىشانلاپ سول چېكىش بىلەن ئېتىڭ. Shift ئۆز سىياھىڭىزدا ئۈزۈش ۋە تولۇقلاش، Space سەكرەش، Tab نەتىجە تاختىسىنى كۆرۈش ئۈچۈن.",
    who: "ئوخشىمىغان قورال ۋە جەڭ قائىدىلىرىنى سىناشنى ياقتۇرىدىغان، ئۇيغۇرچە رەڭلىك ھەرىكەت ئويۇنى ئىزدەۋاتقانلار.",
    steps: ["«مەيدان تاللاش» ۋە «قورال-جابدۇق» ئارقىلىق تەييارلىق قىلىڭ.", "«قائىدە» دىن جەڭ ئۇسۇلىنى تەكشۈرۈڭ، ئاندىن «باشلاش» نى بېسىڭ.", "زېمىننى بوياپ ئالاھىدە ماھارەت ئۆلچىگۈچىنى تولدۇرۇڭ؛ تولغاندا F نى بېسىڭ."],
    example: "زېمىن جېڭىدە ئوچۇق رايوننى بوياپ، ئۆز سىياھىڭىزدا ئۈزۈپ تولۇقلاڭ. Tab نى بېسىپ تۇرۇپ ئويۇنچىلارنىڭ بوياش نومۇرىنى كۆرۈڭ.",
    faq: [
      { question: "سىياھ دولقۇنىدا گۇرۇپپىدا قانچە ئويۇنچى بار؟", answer: "ھازىرقى باشلاش ئېكرانىدا زېمىن جېڭى 6 گە 6 دەپ كۆرسىتىلىدۇ. بۇ ئايرىم «سىياھ — زېمىن توپىلىڭى» ئويۇنىنىڭ 4 گە 4 شەكلىدىن پەرقلىنىدۇ." },
      { question: "زېمىن جېڭى بىلەن مەركەزنى ئىگىلەشنىڭ پەرقى نېمە؟", answer: "زېمىن جېڭىدە ئۈچ مىنۇت ئاخىرىدا كۆپرەك يەرنى بويىغان گۇرۇپپا ئۇتىدۇ. مەركەزنى ئىگىلەشتە ئوتتۇرىدىكى بەلگىلەنگەن رايوننىڭ يېرىمىدىن كۆپىنى بوياپ نومۇر يىغىسىز؛ 100 نومۇرغا بىرىنچى يەتكەن گۇرۇپپا ئۇتىدۇ." },
    ],
    en: {
      what: "Ink Wave, or Seyah Purkush, is an ink battle with a choice of arena, loadout and rules. Its current start screen lists Turf War as a 6-on-6 match.",
      why: "In Turf War, cover more ground within three minutes. The zone-control and last-squad modes have different win conditions, so check the selected rules before starting.",
      how: "Move with WASD or the arrow keys, aim with the mouse and left-click to fire. Hold Shift to swim and refill in your own ink. Space jumps; hold Tab to see the scoreboard.",
      who: "Players looking for colorful action in Uyghur who enjoy trying different weapons and match rules.",
      steps: ["Use the arena and loadout menus to prepare.", "Check the rules card for your match mode, then select Start.", "Paint territory to fill the special meter. Press F when the meter is full."],
      example: "In Turf War, paint an open area and swim through your ink to refill. Hold Tab to compare players' painting scores.",
      faq: [
        { question: "How many players are on each team?", answer: "The current start screen lists Turf War as 6 versus 6. This differs from the separate Seyah — Turf Battle game's 4-on-4 format." },
        { question: "How does Turf War differ from zone control?", answer: "Turf War rewards the team covering more ground after three minutes. In zone control, paint more than half of the marked central area to earn points; the first team to reach 100 wins." },
      ],
    },
    keywords: ["سىياھ دولقۇنى", "Ink Wave", "Seyah Purkush", "Uyghur ink game"],
  },
  97: {
    what: "ۋەتەنگە ساياھەت — قەدىمىي شەھەر بازىرى، مۇقام ھويلىسى، بېكەت ۋە ئۈزۈمزارلارنى سەيلە قىلىدىغان ئۈچ ئۆلچەملىك مۇھىت. پىيادە ۋە ھاۋادىن سەيلە قىلىش ئىمكانىيىتى بار.",
    why: "جايلار تىزىملىكى ئارقىلىق مەنزىرىلەر ئارىسىدا تېز يۆتكىلىپ، كوچا ۋە ھويلىلارنى ئوخشىمىغان نۇقتىدىن كۆرەلەيسىز. كۆرۈنۈش سۈپىتىنى قۇرۇلمىڭىزغا ماسلاشتۇرغىلى بولىدۇ.",
    how: "WASD بىلەن مېڭىڭ، مائۇس بىلەن قاراڭ، Shift بىلەن يۈگۈرۈڭ، Space بىلەن سەكرەڭ. F ھاۋادىن سەيلە قىلىشنى ئالماشتۇرىدۇ، 1–9 كونۇپكىلىرى جايلارغا يۆتكەيدۇ.",
    who: "ئۇيغۇرچە مەدەنىيەت مۇھىتىنى سەيلە قىلىشنى، بىناكارلىق ۋە مەنزىرىلەرنى تاماشا قىلىشنى ياقتۇرىدىغانلار.",
    steps: ["مەنزىرە تەييار بولغاندا «ساياھەتنى باشلاش» نى بېسىڭ.", "بارىدىغان جاينى تىزىملىكتىن تاللاڭ ياكى 1–9 كونۇپكىلىرىنى ئىشلىتىڭ.", "F بىلەن ھاۋادىن كۆرۈپ بېقىڭ. ھەرىكەت ئاستا بولسا، كۆرۈنۈش سۈپىتىنى ئوتتۇرا ياكى تۆۋەنگە چۈشۈرۈڭ."],
    example: "2 نى بېسىپ مۇقام ھويلىسىغا بېرىڭ، ئاندىن 5 بىلەن ئۈزۈمزار ۋە تۇرپان مۇنارىنى كۆرۈڭ. M بىلەن مۇزىكىنى ئېچىپ-تاقىغىلى بولىدۇ.",
    faq: [
      { question: "جايلار ئارىسىدا قانداق تېز يۆتكىلىمەن؟", answer: "بارىدىغان جاينى تاللاش تىزىملىكىنى ياكى 1–9 كونۇپكىلىرىنى ئىشلىتىڭ. تىزىملىكتە بازار، مۇقام ھويلىسى، بېكەت، ئۈزۈمزار ۋە باشقا جايلار بار." },
      { question: "ئويۇن ئاستا ئىشلىسە نېمە قىلىمەن؟", answer: "«كۆرۈنۈش سۈپىتى» تىزىملىكىدىن ئوتتۇرا ياكى تۆۋەن سۈپەتنى تاللاڭ. بۇ تاللاشلار مەنزىرىنى سىزىش يۈكىنى ئازايتىش ئۈچۈن تەمىنلەنگەن." },
    ],
    en: {
      what: "Ziyaret, Journey to the Homeland, is a 3D environment with an old-town bazaar, a Muqam courtyard, a station and vineyards. Explore on foot or from the air.",
      why: "The destination menu lets you move between landmarks and view streets and courtyards from different angles. Graphics quality can be adjusted for your device.",
      how: "Use WASD to walk, the mouse to look, Shift to run and Space to jump. Press F to toggle the aerial tour, or use keys 1–9 to move between destinations.",
      who: "Visitors interested in Uyghur cultural settings, architecture and relaxed virtual exploration.",
      steps: ["Wait for the scene to be ready, then select the start-tour button.", "Choose a destination from the menu or use keys 1–9.", "Try the aerial view with F. If movement is slow, select medium or low graphics quality."],
      example: "Press 2 to visit the Muqam courtyard, then 5 to see the vineyards and Turpan tower. Use M to toggle the music.",
      faq: [
        { question: "How do I move quickly between landmarks?", answer: "Use the destination menu or keys 1–9. The menu includes the bazaar, Muqam courtyard, station, vineyards and other locations." },
        { question: "What can I try if the scene runs slowly?", answer: "Choose medium or low in the graphics-quality menu. These options are provided to reduce the work needed to draw the scene." },
      ],
    },
    keywords: ["ۋەتەنگە ساياھەت", "Ziyaret", "Journey to the Homeland", "Uyghur virtual tour"],
  },
  98: {
    what: "ئىمان نۇرى — قۇرئاننى ئوقۇش، ئاڭلاش ۋە تەپەككۇر قىلىش ئۈچۈن ياسالغان رەقەملىك مۇسھەپ. ئۇيغۇرچە تەرجىمە، قىرائەت، تەپسىر ۋە ئوقۇش قوراللىرى بار؛ كۆرۈنمە يۈزى ئۇيغۇرچە.",
    why: "ئۇيغۇرچە ئوقۇيدىغانلار ئۈچۈن ئىشەنچلىك قۇرئان تېكىستى، ئۇيغۇرچە تەرجىمە ۋە توغرا ئەرەب يېزىقى بىر يەردە بولۇشى مۇھىم. ئىمان نۇرى قۇرئان تېكىستى، تەرجىمە ۋە قىرائەتنى Quran Foundation (Quran.com) دىن ئالىدۇ؛ ئۆزى ھېچقانداق تېكىست ھاسىل قىلمايدۇ.",
    how: "سۈرە، پارە، بەت ياكى ئايەت بويىچە ئىزدەڭ. ئايەتنى چېكىپ تەرجىمىسى، تەپسىرى ۋە قىرائىتىنى ئېچىڭ؛ قارىنى تاللاپ ئاڭلىسىڭىز، ئوقۇلۇۋاتقان ئايەت گەۋدىلەندۈرۈلىدۇ. ئۇيغۇرچە تەرجىمىنى ئەرەب، لاتىن (ULY) ياكى كىرىل يېزىقىدا ئوقۇيالايسىز.",
    who: "قۇرئاننى ئۇيغۇرچە تەرجىمىسى بىلەن ئوقۇماقچى بولغانلار، كۈندىلىك ئوقۇش نىشانى قويماقچى بولغانلار ۋە قىرائەت ئاڭلاپ ئۆگىنىدىغانلار.",
    steps: [
      "سۈرە، پارە ياكى بەت تاللاپ ئوقۇشنى باشلاڭ.",
      "ئايەتنى چېكىپ، ئۇيغۇرچە تەرجىمىسى ۋە تەپسىرىنى كۆرۈڭ.",
      "قارىنى تاللاپ قىرائەتنى ئاڭلاڭ؛ ئوقۇلۇۋاتقان ئايەت گەۋدىلەنگەن ھالدا كۆرۈنىدۇ.",
      "خەتكۈچ قويۇڭ ياكى كۈندىلىك نىشان بەلگىلەڭ، ئوقۇشنى كېيىن داۋاملاشتۇرالايسىز.",
    ],
    faq: [
      {
        question: "قۇرئان تېكىستى ۋە تەرجىمىسى قەيەردىن ئېلىنغان؟",
        answer:
          "قۇرئان تېكىستى، تەرجىمىلەر ۋە قىرائەت ۋاقتى Quran Foundation (Quran.com) دىن ئېلىنىدۇ. ئىمان نۇرى ھېچقانداق قۇرئان تېكىستى ياكى تەرجىمە ھاسىل قىلمايدۇ.",
      },
      {
        question: "ئۇيغۇرچە تەرجىمىنى لاتىن يېزىقىدا ئوقۇيالامدىم؟",
        answer:
          "ئوقۇيالايسىز. ئۇيغۇرچە تەرجىمىنى ئەرەب، لاتىن (ULY) ياكى كىرىل يېزىقىدا كۆرسىتىشكە بولىدۇ. بۇ ئالماشتۇرۇش پەقەت ئۇيغۇرچە تەرجىمىگە قوللىنىلىدۇ، قۇرئان تېكىستىگە تەگمەيدۇ.",
      },
      {
        question: "تورسىز ئوقۇيالامدىم؟",
        answer:
          "بولىدۇ. پۈتۈن قۇرئاننى ساقلاش ئىقتىدارى ئارقىلىق 30 پارىنىڭ ھەممىسىنى ئۈسكۈنىڭىزگە ساقلىۋالالايسىز.",
      },
    ],
    en: {
      what: "Iman Noor is a digital Mushaf for reading, listening to and reflecting on the Quran. It has a Uyghur translation, recitation, tafsir and reading tools, with a Uyghur interface.",
      why: "Uyghur readers need reliable Quran text, a Uyghur translation and correct Arabic script in one place. Iman Noor takes the Quran text, translations and recitation from the Quran Foundation (Quran.com) and generates no text of its own.",
      how: "Navigate by surah, juz, page or ayah. Tap an ayah to open its translation, tafsir and recitation; choose a reciter and the ayah being recited is highlighted. You can read the Uyghur translation in Arabic, Latin (ULY) or Cyrillic script.",
      who: "Readers who want the Quran with a Uyghur translation, people setting a daily reading goal, and those who learn by listening to recitation.",
      steps: [
        "Choose a surah, juz or page to start reading.",
        "Tap an ayah to see its Uyghur translation and tafsir.",
        "Choose a reciter and listen; the ayah being recited is highlighted.",
        "Add a bookmark or set a daily goal, and continue reading later.",
      ],
      faq: [
        {
          question: "Where do the Quran text and translations come from?",
          answer:
            "The Quran text, translations and recitation timings come from the Quran Foundation (Quran.com). Iman Noor does not generate any Quran text or translation.",
        },
        {
          question: "Can I read the Uyghur translation in Latin script?",
          answer:
            "Yes. The Uyghur translation can be shown in Arabic, Latin (ULY) or Cyrillic script. The conversion applies only to the Uyghur translation, never to the Quran text.",
        },
        {
          question: "Can I read offline?",
          answer:
            "Yes. Save the whole Quran to store all 30 juz on your device.",
        },
      ],
    },
    keywords: [
      "قۇرئان ئۇيغۇرچە",
      "ئۇيغۇرچە قۇرئان تەرجىمىسى",
      "ئىمان نۇرى",
      "Uyghur Quran",
      "Quran Uyghur translation",
      "Iman Noor",
    ],
  },
  99: {
    what: "راكېتا · ئاسېنت — راكېتىنىڭ قانداق ياسىلىدىغانلىقى، قانداق ئۇچىدىغانلىقى ۋە موتورىنىڭ قانداق ئىشلەيدىغانلىقىنى ئۈچ ئۆلچەملىك كۆرۈنۈشتە چۈشەندۈرىدىغان ئۇيغۇرچە ئۆگىنىش بېتى. بەتنى پەسكە سىيرىغانسېرى راكېتا قويۇپ بېرىلىپ، ئوربىتىغا چىقىدۇ.",
    why: "ئالەم تېخنىكىسى ھەققىدە ئۇيغۇرچە ماتېرىيال ناھايىتى ئاز. بۇ بەت بالىلار ۋە ئوقۇغۇچىلارغا راكېتا قۇرۇلمىسى، يېقىلغۇ ۋە باسقۇچ ئايرىلىشى قاتارلىق مۇرەككەپ ئۇقۇملارنى ئانا تىلىدا، كۆرۈپ تۇرۇپ چۈشىنىش ئىمكانىيىتى بېرىدۇ.",
    how: "باش بەتنى پەسكە سىيرىسىڭىز، راكېتا قويۇپ بېرىلىشتىن تارتىپ بىرىنچى باسقۇچنىڭ ئايرىلىشى، يۈك قاپقىقىنىڭ ئېچىلىشى ۋە يۈكنىڭ ئوربىتىغا چىقىشىغىچە بولغان پۈتۈن سەپەر كۆرسىتىلىدۇ. ئاندىن راكېتا قايتا قۇراشتۇرۇلۇپ، زاپچاسلىرى ئايرىپ كۆرسىتىلىدۇ؛ ھەر بىر زاپچاسنى چېكىپ ۋەزىپىسى، ماتېرىيالى ۋە قاچان ئايرىلىدىغانلىقىنى ئوقۇيالايسىز. ئاساسىي موتورلارنىڭ بىرى پارچىلىنىپ، يېقىلغۇ ۋە ئوكسىدلىغۇچىنىڭ ئېقىشى ۋە نيۇتوننىڭ ئۈچىنچى قانۇنى كۆرسىتىلىدۇ. «قوللانمىنى ئوقۇش» بېتىدە قۇرۇلما، ئۇچۇش، موتور ۋە باسقۇچ ھەققىدە تەپسىلىي چۈشەندۈرۈش بار.",
    who: "ئالەم ۋە تېخنىكىغا قىزىقىدىغان بالىلار، ئوقۇغۇچىلار، ئوقۇتقۇچىلار ۋە ئاتا-ئانىلار.",
    steps: [
      "باش بەتنى ئاستا پەسكە سىيرىپ، راكېتا قويۇپ بېرىلىشىنى كۆرۈڭ.",
      "سەپەر ئاخىرلاشقاندا، زاپچاسلارنى بىر-بىرلەپ چېكىپ تەكشۈرۈڭ.",
      "موتورنىڭ ئىچى ۋە نيۇتوننىڭ ئۈچىنچى قانۇنى بۆلىكىنى كۆرۈڭ.",
      "«قوللانمىنى ئوقۇش» نى بېسىپ، قۇرۇلما، ئۇچۇش، موتور ۋە باسقۇچ بۆلەكلىرىنى ئوقۇڭ.",
    ],
    faq: [
      {
        question: "ئاۋاز بارمۇ؟",
        answer:
          "بار، ئەمما سۈكۈتتىكى ھالەتتە تاقاق. «ئاۋاز» كۇنۇپكىسى بىلەن ئاچسىڭىز، موتور گۈلدۈرلىشى راكېتىنىڭ كۈچى بىلەن ئۆزگىرىدۇ؛ ئالەمدە بولسا جىمجىت.",
      },
      {
        question: "بۇ SpaceX نىڭ رەسمىي بېتىمۇ؟",
        answer:
          "ياق. بەتتىكى راكېتا Falcon تىپىدىكى راكېتىغا ئوخشىتىپ سىزىلغان ئۆگىنىش مودېلى، SpaceX بىلەن مۇناسىۋىتى يوق. قوللانمىدىكى سانلار ئومۇمىي ئېلان قىلىنغان سانلارنىڭ يېقىن قىممىتى.",
      },
    ],
    en: {
      what: "Rocket — Ascent is a Uyghur-language learning page that shows in 3D how a rocket is built, how it flies and how its engines work. As you scroll, the rocket launches and climbs to orbit.",
      why: "There is very little about space technology written in Uyghur. This page lets children and students see complex ideas — rocket structure, propellant and staging — and understand them in their mother tongue.",
      how: "Scroll the home page to follow the whole mission, from launch through first-stage separation and the fairing opening to the payload reaching orbit. The rocket then reassembles and spreads into an exploded view; click any part to read its purpose, material and when it separates. One main engine is taken apart to show fuel and oxidizer flowing through it, and Newton's third law. The guide page covers anatomy, flight, engines and staging in more depth.",
      who: "Children, students, teachers and parents who are curious about space and technology.",
      steps: [
        "Scroll slowly down the home page to watch the launch.",
        "When the mission ends, click the parts one by one to inspect them.",
        "Watch the engine cutaway and the section on Newton's third law.",
        "Open the guide to read the anatomy, flight, engines and staging sections.",
      ],
      faq: [
        {
          question: "Is there sound?",
          answer:
            "Yes, but it is off by default. Turn it on with the Sound button: the engine rumble follows the rocket's thrust, and space is silent.",
        },
        {
          question: "Is this an official SpaceX site?",
          answer:
            "No. The rocket is a Falcon-class teaching model and the site is not affiliated with SpaceX. Figures in the guide are rounded public numbers.",
        },
      ],
    },
    keywords: [
      "راكېتا قانداق ئۇچىدۇ",
      "ئۇيغۇرچە ئالەم بىلىملىرى",
      "how rockets work Uyghur",
      "Uyghur rocket science for kids",
    ],
  },
  100: {
    what: "لۇغەت — ئۇيغۇرچە ۋە چاغاتايچە سۆزلەرنى ئىزدەيدىغان كۆپ تىللىق لۇغەت. سۆزلەرنىڭ ئىنگلىزچە، خەنزۇچە ۋە تۈركچە مەنىلىرىنى كۆرۈپ، ساقلاپ، كارتا ۋە سىناق ئارقىلىق يادلىيالايسىز.",
    why: "ئۇيغۇرچە سۆزلەرنى ھەم ھازىرقى، ھەم چاغاتاي يېزىقىدا، بىر قانچە تىلدا بىر يەردىن ئىزدەش ئوقۇغۇچى، تەرجىمان ۋە تىل ئۆگەنگۈچىلەرگە ۋاقىت تېجەيدۇ. ھېساب ئېچىش كېرەك ئەمەس.",
    how: "ئىزدەش رامكىسىغا ئۇيغۇرچە، چاغاتايچە، ئىنگلىزچە، خەنزۇچە ياكى تۈركچە سۆز يېزىڭ؛ نەتىجىلەرنى تىل ۋە ماس كېلىش ئۇسۇلى بويىچە سۈزگىلى بولىدۇ. ئۇيغۇر ئېلىپبەسىنىڭ 32 ھەرپى بويىچە سۆزلەرنى كۆرۈپ چىقالايسىز. خەنزۇچە-ئۇيغۇرچە لۇغەتتە 714 مىڭدىن ئارتۇق، ئىنگلىزچە-ئۇيغۇرچە لۇغەتتە 8 مىڭدىن ئارتۇق سۆز بار. ھەر كۈنى «بۈگۈنكى سۆز» يېڭىلىنىدۇ؛ سۆزنى رەسىم كارتىسى قىلىپ ئىجتىمائىي تاراتقۇدا ھەمبەھىرلەيسىز.",
    who: "ئوقۇغۇچىلار، تەرجىمانلار، يازغۇچىلار ۋە ئۇيغۇر تىلى ياكى چاغاتاي تىلىنى ئۆگىنىۋاتقانلار.",
    steps: [
      "ئىزدەش رامكىسىغا سۆز يېزىڭ ياكى ئۇيغۇر ئېلىپبەسى بويىچە كۆرۈپ چىقىڭ.",
      "سۆزنى ئېچىپ، ئۇنىڭ ھەر قايسى تىللاردىكى مەنىسىنى ئوقۇڭ.",
      "يادلىماقچى بولغان سۆزلەرنى ساقلاڭ.",
      "كارتا، سىناق ياكى كۈنلۈك سىناق ئارقىلىق مەشىق قىلىڭ.",
    ],
    faq: [
      {
        question: "ساقلىغان سۆزلىرىم قەيەردە تۇرىدۇ؟",
        answer:
          "ساقلانغان سۆزلەر ۋە ئۆگىنىش ئىلگىرىلىشى پەقەت ئۈسكۈنىڭىزدە ساقلىنىدۇ، ھېساب كېرەك ئەمەس. ئۇلارنى JSON ھۆججىتى قىلىپ چىقىرىپ، باشقا ئۈسكۈنىگە ئەكىرەلەيسىز.",
      },
      {
        question: "سۆزلەرنىڭ تەلەپپۇزىنى ئاڭلىغىلى بولامدۇ؟",
        answer:
          "ئۈسكۈنىڭىزدە ماس تىلنىڭ ئاۋازى بولسا بولىدۇ. ئاۋاز يوق تىللارنىڭ كۇنۇپكىسى ئېنىق چەكلەنگەن.",
      },
    ],
    en: {
      what: "Lughet is a multilingual dictionary for Uyghur and Chagatai words. See their English, Chinese and Turkish meanings, save words, and learn them with flashcards and quizzes.",
      why: "Looking up Uyghur words in both modern and Chagatai script, across several languages, in one place saves time for students, translators and learners. No account is needed.",
      how: "Type a word in Uyghur, Chagatai, English, Chinese or Turkish into the search box, and filter the results by language or match type. You can browse words by the 32 letters of the Uyghur alphabet. The Chinese–Uyghur dictionary has over 714,000 entries and the English–Uyghur one over 8,000. A new Word of the Day appears daily, and any word can be shared as an image card for social media.",
      who: "Students, translators, writers and anyone learning Uyghur or Chagatai.",
      steps: [
        "Type a word into the search box, or browse by the Uyghur alphabet.",
        "Open a word to read its meanings in each language.",
        "Save the words you want to learn.",
        "Practise with flashcards, quizzes or the daily challenge.",
      ],
      faq: [
        {
          question: "Where are my saved words kept?",
          answer:
            "Saved words and learning progress stay on your device; no account is needed. You can export them as a JSON file and import them on another device.",
        },
        {
          question: "Can I hear how words are pronounced?",
          answer:
            "Yes, if your device has a voice for that language. Languages without a voice have their button clearly disabled.",
        },
      ],
    },
    keywords: [
      "ئۇيغۇرچە لۇغەت",
      "چاغاتايچە لۇغەت",
      "Uyghur dictionary online",
      "Uyghur Chagatai dictionary",
    ],
  },
  101: {
    what: "پۈتۈك — ئۇيغۇرچە يېزىش، پىلانلاش ۋە بىللە ئىشلەش ئۈچۈن ياسالغان ھەقسىز خىزمەت بوشلۇقى. خاتىرە، ھۆججەت، ۋەزىپە ۋە ساندان بىر يەردە. «پۈتۈك» سۆزى يېزىق، خاتىرە، ھۆججەت ياكى قوليازما دېگەن مەنىدە.",
    why: "ئۇيغۇرچە خاتىرە ۋە ھۆججەتنى ئوڭدىن سولغا توغرا كۆرسىتىدىغان، كۆرۈنمە يۈزى ئۇيغۇرچە خىزمەت بوشلۇقى ئاز. پۈتۈك شەخسىي خاتىرە، ئائىلە پىلانى، دەرس ۋە ئەترەت خىزمىتىنى ئانا تىلدا رەتلەشكە ياردەم بېرىدۇ.",
    how: "بىر تېما ياكى تۈر ئۈچۈن بەت قۇرۇپ، ئۇنىڭغا تارماق بەت قوشۇڭ. تەھرىرلىگۈچتە / نى كىرگۈزۈپ، ماۋزۇ، تەكشۈرۈش تىزىملىكى، جەدۋەل ياكى رەسىم قاتارلىق بۆلەكلەرنى تاللاڭ. ۋەزىپىلەرنى تاختا كۆرۈنۈشىدە سۆرەپ يۆتكەڭ؛ ساندان جەدۋەل، تاختا، كالېندار، رەسىمخانا ۋە ۋاقىت سىزىقى كۆرۈنۈشلىرىدە ئېچىلىدۇ. يىغىن خاتىرىسى، تۈر پىلانى ۋە كۈندىلىك قېلىپلىرى بار. ئەزا تەكلىپ قىلىپ بىللە ئىشلىيەلەيسىز، تېكىستنى ئەرەب، لاتىن ۋە كىرىل يېزىقى ئارىسىدا ئايلاندۇرالايسىز.",
    who: "ئۇيغۇرچە خاتىرە، كۈندىلىك ياكى ھۆججەت يازىدىغانلار، ئوقۇغۇچى ۋە ئوقۇتقۇچىلار، بىللە ئىشلەيدىغان ئەترەت ۋە جەمئىيەتلەر.",
    steps: [
      "پۈتۈكنى ئېچىپ، ھەقسىز تىزىملىتىڭ.",
      "بىرىنچى بېتىڭىزنى قۇرۇڭ ياكى بىر قېلىپ تاللاڭ.",
      "/ نى كىرگۈزۈپ ماۋزۇ، تىزىملىك، جەدۋەل ياكى رەسىم قوشۇڭ.",
      "ئەزالارنى تەكلىپ قىلىپ، بەتنى بىللە تەھرىرلەڭ.",
    ],
    faq: [
      {
        question: "پۈتۈك ھەقسىزمۇ؟",
        answer: "ھەئە، پۈتۈك ھەقسىز. تور كۆرگۈ، تېلېفون ۋە كومپيۇتېردا ئىشلەيدۇ.",
      },
      {
        question: "«پۈتۈك» دېگەن نېمە مەنىدە؟",
        answer:
          "«پۈتۈك» يېزىق، خاتىرە، ھۆججەت ياكى قوليازما دېگەن مەنىنى بىلدۈرىدىغان ئۇيغۇرچە سۆز. لاتىن يېزىقىدا Pütük، كىرىل يېزىقىدا Пүтүк دەپ يېزىلىدۇ.",
      },
      {
        question: "لاتىن ياكى كىرىل يېزىقىدا ئىشلىتەلەمدىم؟",
        answer:
          "ھەئە. پۈتۈك ئۇيغۇرچە تېكىستنى ئەرەب ھەرپلىك ئۇيغۇر يېزىقى، لاتىن يېزىقى ۋە كىرىل يېزىقى ئارىسىدا ئايلاندۇرالايدۇ.",
      },
    ],
    en: {
      what: "Pütük is a free workspace made for writing, planning and working together in Uyghur: notes, documents, tasks and databases in one place. The word «pütük» means writing, note, document or manuscript.",
      why: "Few workspaces show Uyghur notes and documents correctly right to left, with a Uyghur interface. Pütük helps you organise personal notes, family plans, lessons and team work in your mother tongue.",
      how: "Create a page for a topic or project and add sub-pages to it. Type / in the editor to add blocks such as headings, checklists, tables or images. Drag tasks across a board; databases open as table, board, calendar, gallery and timeline views. Templates for meeting notes, project plans and a journal are included. Invite members to work together, and switch text between Arabic, Latin and Cyrillic Uyghur script.",
      who: "Anyone who writes notes, a journal or documents in Uyghur, students and teachers, and teams and community groups working together.",
      steps: [
        "Open Pütük and sign up for free.",
        "Create your first page or choose a template.",
        "Type / to add headings, lists, tables or images.",
        "Invite members and edit the page together.",
      ],
      faq: [
        {
          question: "Is Pütük free?",
          answer: "Yes, Pütük is free. It works in the browser, on phones and on computers.",
        },
        {
          question: "What does «pütük» mean?",
          answer:
            "«Pütük» is a Uyghur word meaning writing, note, document or manuscript. It is written Pütük in Latin script and Пүтүк in Cyrillic.",
        },
        {
          question: "Can I use it in Latin or Cyrillic script?",
          answer:
            "Yes. Pütük converts Uyghur text between Arabic-script Uyghur, Latin script and Cyrillic script.",
        },
      ],
    },
    keywords: [
      "پۈتۈك",
      "پۈتۈك ئەپ",
      "ئۇيغۇرچە خاتىرە",
      "ئۇيغۇرچە خاتىرە ئەپى",
      "ئۇيغۇرچە ھۆججەت يېزىش",
      "ئۇيغۇرچە ۋەزىپە باشقۇرۇش",
      "Putuk",
      "Pütük",
      "Пүтүк",
      "Uyghur notes app",
      "Uyghur workspace",
    ],
  },
  102: {
    what: "تەكلىماكان — تەكلىماكان چۆلىدىكى ھاياتنى ھېكايە قىلىدىغان ئۆزئارا تەسىرلىك تور بېكەت. توغراق، دەريا، بوستانلىقلار، قۇم، سۆزلەر ۋە توغراقلىق بۆلەكلىرى بار؛ كۆرۈنمە يۈزى ئۇيغۇرچە، ئىنگلىزچە ۋە ئۇيغۇرچە لاتىن (ULY) يېزىقىدا.",
    why: "توغراقنىڭ يەر ئاستى سۈيىگە قانداق تايىنىدىغانلىقى، شامالنىڭ قۇمنى قانداق يۆتكەيدىغانلىقى ۋە دەريالارنىڭ بوستانلىقلارنى قانداق ئوزۇقلاندۇرىدىغانلىقىنى ئانا تىلدا، سىزما ۋە تەتقىقات مەنبەلىرى بىلەن چۈشەندۈرىدۇ. ئۇيغۇر ماقال-تەمسىللىرىمۇ چۆل ھېكايىسىگە توقۇلغان.",
    how: "بەتنى تۆۋەنگە سىيرىپ، توغراقنىڭ ئۇرۇقتىن توغراقلىققىچە بولغان ھايات يولىغا، قۇم ئاستىدىكى يەر ئاستى سۈيىگە ۋە خوتەن دەرياسىنىڭ كۇئېنلۇندىن تارىمغىچە بولغان ئېقىنىغا ئەگىشىڭ. «تەكلىماكان، ھازىر» بۆلىكى خوتەن ئاسمىنىدىكى قۇياش، ئاي ۋە پەسىلنى ھازىرقى پەيت ئۈچۈن ھېسابلايدۇ. توغراقلىق بۆلىكىدە بىر نەچچە ئېغىز سۆز قالدۇرۇپ مەۋھۇم بىر تۈپ توغراق تىكەلەيسىز؛ «چۆلدىن سوراڭ» يولباشچىسى قۇم، سۇ ۋە توغراق ھەققىدىكى سوئاللارغا بېكەت ئارخىپىدىن، مەنبەلىرى بىلەن جاۋاب بېرىدۇ.",
    who: "تەكلىماكان، تارىم ئويمانلىقى ۋە ئۇيغۇر يۇرتىنىڭ تەبىئىتىگە قىزىقىدىغان ئوقۇغۇچىلار، ئائىلىلەر ۋە ئوقۇرمەنلەر.",
    steps: [
      "«چۆلنى كېزىپ بېقىڭ» تىزىملىكىدىن توغراق، دەريا، بوستانلىقلار، قۇم، سۆزلەر ياكى توغراقلىق بۆلىكىنى تاللاڭ.",
      "بەتنى تۆۋەنگە سىيرىپ، توغراقنىڭ ئۆسۈش يولى ۋە دەريانىڭ ئېقىنىغا ئەگىشىڭ.",
      "توغراقلىق بۆلىكىدە بىر نەچچە ئېغىز سۆز يېزىپ، مەۋھۇم بىر تۈپ توغراق تىكىڭ.",
      "«چۆلدىن سوراڭ» نى ئېچىپ، چۆل ھەققىدە سوئال سوراڭ.",
    ],
    faq: [
      {
        question: "توغراق تىكسەم ھەقىقىي دەرەخ تىكىلەمدۇ؟",
        answer:
          "ياق. بۇ مەۋھۇم توغراقلىق: زىيارەتچىلەر مۇشۇ بەتتە تىككەن دەرەخلەر، ھەقىقىي كۆچەت تىكىش ئەمەس.",
      },
      {
        question: "بېكەت قايسى تىللاردا بار؟",
        answer:
          "ئۇيغۇرچە، ئىنگلىزچە ۋە ئۇيغۇرچە لاتىن (ULY) يېزىقىدا.",
      },
    ],
    en: {
      what: "Teklimakan is an interactive story of life in the Taklamakan Desert. It has sections on the poplar, the river, the oases, the sand, desert words and a community grove, in Uyghur, English and Latin-script Uyghur (ULY).",
      why: "It explains, in the reader's own language and with diagrams and research sources, how the Euphrates poplar lives on groundwater, how wind moves sand and how rivers feed the oases. Uyghur proverbs are woven into the desert story.",
      how: "Scroll to follow the poplar from seed to grove, the groundwater beneath the sand, and the Hotan River from the Kunlun to the Tarim. The Teklimakan, now panel calculates the sun, moon and season over Hotan for the present moment. In the grove you can leave a few words and plant a virtual poplar, and the Ask the desert guide answers questions about sand, water and the poplar from the site's archive, with sources.",
      who: "Students, families and readers curious about the Taklamakan, the Tarim Basin and the nature of the Uyghur homeland.",
      steps: [
        "Choose a section from Explore the desert: the poplar, the river, the oases, the sand, words or the grove.",
        "Scroll to follow the poplar's growth and the river's flow.",
        "In the grove, write a few words and plant a virtual poplar.",
        "Open Ask the desert and ask a question about the desert.",
      ],
      faq: [
        {
          question: "Does planting a poplar plant a real tree?",
          answer:
            "No. It is a virtual grove: trees planted by visitors on this page, not real plantings.",
        },
        {
          question: "Which languages is the site in?",
          answer:
            "Uyghur, English and Latin-script Uyghur (ULY).",
        },
      ],
    },
    keywords: [
      "تەكلىماكان",
      "توغراق",
      "Taklamakan Desert",
      "Teklimakan",
      "Euphrates poplar",
    ],
  },
  103: {
    what: "كىتابخانا — ئۇيغۇرچە ئەدەبىي ئەسەرلەر، خەلق چۆچەكلىرى ۋە بالىلار ھېكايىلىرىنى توردا ئوقۇيدىغان رەقەملىك كىتابخانا.",
    why: "ئوقۇش ئىلگىرىلىشىڭىز ساقلىنىدۇ، شۇڭا كېيىن قالغان بېتىڭىزدىن داۋاملاشتۇرالايسىز.",
    how: "كىتابلارنى تۈر بويىچە كۆرۈڭ ياكى ئىسمى بىلەن ئىزدەڭ. كىتابنى ئېچىپ، ئوقۇش تەڭشىكىدىن ئەرەب، لاتىن (ULY) ياكى كىرىل يېزىقىنى تاللاڭ.",
    who: "بالىلار، ئائىلىلەر ۋە ئۇيغۇرچە كىتاب ئوقۇشقا قىزىقىدىغانلار.",
    en: {
      what: "Reading Room is a digital library for Uyghur literature, folk tales, and illustrated children’s stories.",
      why: "It saves your reading progress so you can return to the page where you left off.",
      how: "Browse the shelves by category or search by title. Open a book and use the reader settings to choose Arabic, Latin (ULY), or Cyrillic script.",
      who: "Children, families, and anyone who wants to read in Uyghur.",
    },
    keywords: ["ئۇيغۇرچە كىتاب", "ئۇيغۇر كىتابخانىسى", "Kitabxana", "Uyghur books", "Uyghur Reading Room"],
  },
  104: {
    what: "يېزام — بازار، ناۋايخانا، سۇغىرىش ئۆستىڭى ۋە تۆت سەيلە يولى بار ئۈچ ئۆلچەملىك ئۇيغۇر كەنتى.",
    why: "كەنت تۇرمۇشىنى بايقاڭ، بازار بۇيۇملىرىنىڭ ئۇيغۇرچە تەلەپپۇزىنى ئاڭلاڭ ۋە كۈن ۋاقتى بىلەن پەسىل ئۆزگەرگەندە كەنتنىڭ قانداق ئۆزگىرىدىغانلىقىنى كۆرۈڭ.",
    how: "كەنتنى ئايلاندۇرۇپ كۆرۈش ئۈچۈن كۆرۈنۈشنى سۆرەڭ. قۇياش ۋاقتىنى تەڭشەڭ ياكى كەنت يېتەكچىسىدىن بازار، ئۆستەڭ، سەيلە يوللىرى ۋە ئاسمان خاتىرىسىنى ئېچىڭ.",
    who: "ئۇيغۇر كەنت تۇرمۇشى، بىناكارلىق ۋە تەبىئەتكە قىزىقىدىغانلار.",
    en: {
      what: "Yezam is an interactive 3D Uyghur village with a bazaar, a bakery, an irrigation canal, and four walking trails.",
      why: "Explore village life, hear how everyday objects are named in Uyghur, and see how the landscape changes with the time of day and season.",
      how: "Drag to rotate the village and adjust the solar time to move from day to night. Open Village guide to visit shops, route water to the fields, walk the trails, or record a sky time-lapse.",
      who: "Anyone interested in Uyghur village life, architecture, and landscapes.",
    },
    keywords: ["يېزام", "ئۇيغۇر كەنتى", "ئۇيغۇر يېزىسى", "Yezam", "Uyghur Village", "Uyghur village simulator"],
  },
});
