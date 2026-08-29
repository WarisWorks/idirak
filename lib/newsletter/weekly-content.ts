import { SITE_URL } from "../seo";

type NewsletterLink = {
  href: string;
  titleEn: string;
  titleUy: string;
  descriptionEn: string;
  descriptionUy: string;
};

type NewsletterEdition = {
  subjectEn: string;
  subjectUy: string;
  introEn: string;
  introUy: string;
  links: NewsletterLink[];
};

const editions: NewsletterEdition[] = [
  {
    subjectEn: "Search, chat, and translate in Uyghur",
    subjectUy: "ئۇيغۇرچە ئىزدەش، پاراڭ ۋە تەرجىمە",
    introEn:
      "Meet three Idirak tools that help you find answers, work with AI, and move between languages.",
    introUy:
      "جاۋاب تېپىش، AI بىلەن پاراڭلىشىش ۋە تىللار ئارا تەرجىمە قىلىشقا ياردەم بېرىدىغان ئۈچ ئىدراك قورالى بىلەن تونۇشۇڭ.",
    links: [
      {
        href: "https://search.idirak.com/",
        titleEn: "Idirak Search",
        titleUy: "ئىدراك ئىزدەش",
        descriptionEn: "Ask questions and find useful answers quickly.",
        descriptionUy: "سوئال سوراپ، پايدىلىق جاۋابلارنى تېز تېپىڭ.",
      },
      {
        href: "https://chat.idirak.com/",
        titleEn: "Uyghur AI Chat",
        titleUy: "ئۇيغۇرچە AI پاراڭ",
        descriptionEn: "Chat with an AI assistant built for Uyghur.",
        descriptionUy: "ئۇيغۇر تىلى ئۈچۈن ياسالغان AI ياردەمچى بىلەن پاراڭلىشىڭ.",
      },
      {
        href: "https://terjime.idirak.com/",
        titleEn: "Idirak Translate",
        titleUy: "ئىدراك تەرجىمە",
        descriptionEn: "Translate text with a focused, simple workspace.",
        descriptionUy: "ئاددىي خىزمەت رايونىدا تېكىستنى تەرجىمە قىلىڭ.",
      },
    ],
  },
  {
    subjectEn: "Turn images and speech into useful text",
    subjectUy: "رەسىم ۋە ئاۋازنى تېكىستكە ئايلاندۇرۇڭ",
    introEn:
      "This week, try Idirak's practical tools for scanning, dictation, and natural Uyghur speech.",
    introUy:
      "بۇ ھەپتە رەسىم تونۇش، ئاۋازدىن يېزىش ۋە ئۇيغۇرچە ئوقۇش ئۈچۈن ئىدراكنىڭ ئەمەلىي قوراللىرىنى سىناپ بېقىڭ.",
    links: [
      {
        href: "https://ocr.idirak.com/",
        titleEn: "AI OCR",
        titleUy: "AI رەسىم تونۇش",
        descriptionEn: "Extract Uyghur, Arabic, and English text from images.",
        descriptionUy: "رەسىمدىن ئۇيغۇرچە، ئەرەبچە ۋە ئىنگلىزچە تېكىستنى ئېلىڭ.",
      },
      {
        href: "https://voice.idirak.com/",
        titleEn: "Speech to Text",
        titleUy: "ئاۋازنى تېكىستكە",
        descriptionEn: "Speak in Uyghur and turn your voice into editable text.",
        descriptionUy: "ئۇيغۇرچە سۆزلەپ، ئاۋازىڭىزنى تەھرىرلىگىلى بولىدىغان تېكىستكە ئايلاندۇرۇڭ.",
      },
      {
        href: "https://tts.idirak.com/",
        titleEn: "Text to Speech",
        titleUy: "تېكىستنى ئاۋازغا",
        descriptionEn: "Listen to written Uyghur with clear generated speech.",
        descriptionUy: "يېزىلغان ئۇيغۇرچە تېكىستنى ئېنىق ئاۋازدا ئاڭلاڭ.",
      },
    ],
  },
  {
    subjectEn: "Learn Uyghur, English, and programming",
    subjectUy: "ئۇيغۇرچە، ئىنگلىزچە ۋە پروگرامما ئۆگىنىڭ",
    introEn:
      "Explore learning spaces for language practice, technical skills, and steady progress.",
    introUy:
      "تىل مەشىقى، تېخنىكىلىق ماھارەت ۋە ئىزچىل ئىلگىرىلەش ئۈچۈن ئۆگىنىش سۇپىلىرىنى كۆرۈپ بېقىڭ.",
    links: [
      {
        href: "https://ogen.idirak.com/",
        titleEn: "Learn Uyghur",
        titleUy: "ئۇيغۇرچە ئۆگىنىش",
        descriptionEn: "Practice Uyghur through lessons in four languages.",
        descriptionUy: "تۆت خىل تىلدىكى دەرسلەر ئارقىلىق ئۇيغۇرچە مەشىق قىلىڭ.",
      },
      {
        href: "https://english.idirak.com/",
        titleEn: "Learn English",
        titleUy: "ئىنگلىزچە ئۆگىنىش",
        descriptionEn: "Build English skills in an accessible learning space.",
        descriptionUy: "قولايلىق ئۆگىنىش رايونىدا ئىنگلىزچە ماھارىتىڭىزنى ئۆستۈرۈڭ.",
      },
      {
        href: "https://programmer.idirak.com/",
        titleEn: "Programming",
        titleUy: "پروگرامما ئۆگىنىش",
        descriptionEn: "Learn programming languages and practical AI concepts.",
        descriptionUy: "پروگرامما تىللىرى ۋە ئەمەلىي AI بىلىملىرىنى ئۆگىنىڭ.",
      },
    ],
  },
  {
    subjectEn: "A calmer workspace for notes and ideas",
    subjectUy: "خاتىرە ۋە ئىدىيە ئۈچۈن قولايلىق خىزمەت رايونى",
    introEn:
      "Keep your work moving with Idirak's directory, note, and visual design tools.",
    introUy:
      "ئىدراكنىڭ قورال مۇندەرىجىسى، خاتىرە ۋە لايىھەلەش قوراللىرى بىلەن خىزمىتىڭىزنى تەرتىپلىك داۋاملاشتۇرۇڭ.",
    links: [
      {
        href: `${SITE_URL}/workspace`,
        titleEn: "Idirak Workspace",
        titleUy: "ئىدراك خىزمەت رايونى",
        descriptionEn: "Browse the full collection and open the right tool quickly.",
        descriptionUy: "بارلىق قوراللارنى كۆرۈپ، لازىملىقىنى تېز ئېچىڭ.",
      },
      {
        href: "https://note.idirak.com/",
        titleEn: "Uyghur Notes",
        titleUy: "ئۇيغۇرچە خاتىرە",
        descriptionEn: "Capture and organize ideas in a clean writing space.",
        descriptionUy: "پاكىز يېزىش رايونىدا ئىدىيەلىرىڭىزنى خاتىرىلەپ رەتلەڭ.",
      },
      {
        href: "https://design.idirak.com/",
        titleEn: "Idirak Design",
        titleUy: "ئىدراك لايىھە",
        descriptionEn: "Create useful visual work with Uyghur-friendly tools.",
        descriptionUy: "ئۇيغۇرچىغا ماس قوراللار بىلەن كۆرۈنۈشلۈك ئەسەر ياساڭ.",
      },
    ],
  },
  {
    subjectEn: "Play and discover Uyghur stories",
    subjectUy: "ئويۇن ئويناپ، ئۇيغۇرچە ھېكايىلەرنى بايقاڭ",
    introEn:
      "Take a break with story-rich games and playful experiences from the Idirak collection.",
    introUy:
      "ئىدراك توپلىمىدىكى ھېكايىلىك ئويۇنلار ۋە قىزىقارلىق تەجرىبىلەر بىلەن ئارام ئېلىڭ.",
    links: [
      {
        href: "https://bulbulbagh.idirak.com/",
        titleEn: "Bulbulbagh",
        titleUy: "بۇلبۇلباغ",
        descriptionEn: "Enter a colorful Uyghur story and exploration experience.",
        descriptionUy: "رەڭدار ئۇيغۇرچە ھېكايە ۋە ئىزدىنىش دۇنياسىغا كىرىڭ.",
      },
      {
        href: "https://batur.idirak.com/",
        titleEn: "Chin Tömür Batur",
        titleUy: "چىن تۆمۈر باتۇر",
        descriptionEn: "Discover an interactive experience inspired by a Uyghur hero.",
        descriptionUy: "ئۇيغۇر قەھرىمانىدىن ئىلھاملانغان ئۆزئارا تەسىرلىك تەجرىبىنى بايقاڭ.",
      },
      {
        href: "https://meydan.idirak.com/",
        titleEn: "Meydan Battle",
        titleUy: "مەيدان سوقۇش",
        descriptionEn: "Jump into a fast, character-driven battle game.",
        descriptionUy: "تېز سۈرئەتلىك پىرسوناژلىق سوقۇش ئويۇنىغا قوشۇلۇڭ.",
      },
    ],
  },
  {
    subjectEn: "Ideas and updates from Idirak",
    subjectUy: "ئىدراكتىن يېڭى ئىدىيە ۋە خەۋەرلەر",
    introEn:
      "Read practical articles, revisit the platform, and see what is being built for Uyghur technology.",
    introUy:
      "ئەمەلىي ماقالىلەرنى ئوقۇپ، سۇپىنى قايتا كۆرۈپ، ئۇيغۇر تېخنىكىسى ئۈچۈن نېمىلەر ياسىلىۋاتقانلىقىنى بىلىڭ.",
    links: [
      {
        href: `${SITE_URL}/articles`,
        titleEn: "Idirak Articles",
        titleUy: "ئىدراك ماقالىلىرى",
        descriptionEn: "Read explainers and guides about AI and technology.",
        descriptionUy: "AI ۋە تېخنىكا ھەققىدىكى چۈشەندۈرۈش ۋە قوللانمىلارنى ئوقۇڭ.",
      },
      {
        href: `${SITE_URL}/what-is-idirak`,
        titleEn: "What is Idirak?",
        titleUy: "ئىدراك دېگەن نېمە؟",
        descriptionEn: "Learn about the platform, its purpose, and its Uyghur roots.",
        descriptionUy: "سۇپىنىڭ مەقسىتى ۋە ئۇيغۇرچە ئاساسى بىلەن تونۇشۇڭ.",
      },
      {
        href: `${SITE_URL}/ug`,
        titleEn: "Visit Idirak",
        titleUy: "ئىدراكنى زىيارەت قىلىڭ",
        descriptionEn: "See the latest tools and updates on the main site.",
        descriptionUy: "باش بەتتىكى ئەڭ يېڭى قورال ۋە خەۋەرلەرنى كۆرۈڭ.",
      },
    ],
  },
];

function getIsoWeek(date: Date) {
  const target = new Date(
    Date.UTC(date.getUTCFullYear(), date.getUTCMonth(), date.getUTCDate())
  );
  const day = target.getUTCDay() || 7;
  target.setUTCDate(target.getUTCDate() + 4 - day);

  const weekYear = target.getUTCFullYear();
  const yearStart = new Date(Date.UTC(weekYear, 0, 1));
  const week = Math.ceil(
    ((target.getTime() - yearStart.getTime()) / 86_400_000 + 1) / 7
  );

  return { week, weekYear };
}

function renderLink(link: NewsletterLink) {
  return `
    <tr>
      <td style="padding:0 0 12px;">
        <a href="${link.href}" style="display:block;padding:18px 20px;border:1px solid #2b2f42;border-radius:8px;background:#151824;text-decoration:none;color:#f7f7fb;">
          <span dir="rtl" style="display:block;font-size:17px;line-height:1.6;font-weight:700;color:#ffffff;">${link.titleUy}</span>
          <span style="display:block;margin-top:2px;font-size:15px;line-height:1.5;font-weight:700;color:#7ee0d6;">${link.titleEn}</span>
          <span dir="rtl" style="display:block;margin-top:8px;font-size:14px;line-height:1.8;color:#c8cad4;">${link.descriptionUy}</span>
          <span style="display:block;margin-top:3px;font-size:14px;line-height:1.6;color:#9fa3b5;">${link.descriptionEn}</span>
        </a>
      </td>
    </tr>`;
}

function renderHtml(edition: NewsletterEdition, year: number) {
  const links = edition.links.map(renderLink).join("");

  return `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>${edition.subjectEn}</title>
  </head>
  <body style="margin:0;padding:0;background:#090b12;color:#f7f7fb;font-family:Arial,'Helvetica Neue',sans-serif;">
    <div style="display:none;max-height:0;overflow:hidden;opacity:0;">${edition.introEn}</div>
    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="background:#090b12;">
      <tr>
        <td align="center" style="padding:32px 16px;">
          <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="max-width:620px;">
            <tr>
              <td style="padding:0 0 20px;border-bottom:1px solid #282b3a;">
                <a href="${SITE_URL}/ug" style="text-decoration:none;color:#ffffff;font-size:24px;font-weight:800;">IDIRAK <span style="color:#f2b84b;">ئىدراك</span></a>
                <div style="margin-top:6px;font-size:12px;line-height:1.5;color:#85899b;">WEEKLY · ھەپتىلىك خەۋەر</div>
              </td>
            </tr>
            <tr>
              <td style="padding:28px 0 16px;">
                <h1 dir="rtl" style="margin:0;font-size:25px;line-height:1.6;color:#ffffff;">${edition.subjectUy}</h1>
                <h2 style="margin:8px 0 0;font-size:21px;line-height:1.35;color:#f2b84b;">${edition.subjectEn}</h2>
                <p dir="rtl" style="margin:20px 0 0;font-size:16px;line-height:1.9;color:#d9dae2;">${edition.introUy}</p>
                <p style="margin:8px 0 0;font-size:16px;line-height:1.7;color:#b7bac8;">${edition.introEn}</p>
              </td>
            </tr>
            ${links}
            <tr>
              <td style="padding:18px 0 0;text-align:center;">
                <a href="${SITE_URL}/workspace" style="display:inline-block;padding:12px 20px;border-radius:7px;background:#6c5ce7;color:#ffffff;text-decoration:none;font-size:14px;font-weight:700;">Explore all Idirak tools · بارلىق قوراللار</a>
              </td>
            </tr>
            <tr>
              <td style="padding:30px 0 0;text-align:center;font-size:12px;line-height:1.8;color:#74788a;">
                <p dir="rtl" style="margin:0;">سىز idirak.com دا مۇشتەرى بولغانلىقىڭىز ئۈچۈن بۇ خەتنى تاپشۇرۇۋالدىڭىز. ھەر دۈشەنبە كۈنى بىر خەت.</p>
                <p style="margin:4px 0 0;">You received this because you subscribed at idirak.com. One email every Monday.</p>
                <p style="margin:12px 0 0;"><a href="{{{RESEND_UNSUBSCRIBE_URL}}}" style="color:#9fa3b5;text-decoration:underline;">Unsubscribe · مۇشتەرىلىكتىن چىقىش</a></p>
                <p style="margin:12px 0 0;">© ${year} Idirak</p>
              </td>
            </tr>
          </table>
        </td>
      </tr>
    </table>
  </body>
</html>`;
}

function renderText(edition: NewsletterEdition) {
  const links = edition.links
    .map(
      (link) =>
        `${link.titleUy} | ${link.titleEn}\n${link.descriptionUy}\n${link.descriptionEn}\n${link.href}`
    )
    .join("\n\n");

  return `IDIRAK ئىدراك WEEKLY

${edition.subjectUy}
${edition.subjectEn}

${edition.introUy}
${edition.introEn}

${links}

Explore all Idirak tools · بارلىق قوراللار
${SITE_URL}/workspace

سىز idirak.com دا مۇشتەرى بولغانلىقىڭىز ئۈچۈن بۇ خەتنى تاپشۇرۇۋالدىڭىز. ھەر دۈشەنبە كۈنى بىر خەت.
You received this because you subscribed at idirak.com. One email every Monday.

Unsubscribe · مۇشتەرىلىكتىن چىقىش
{{{RESEND_UNSUBSCRIBE_URL}}}`;
}

export function getWeeklyNewsletter(date = new Date()) {
  const { week, weekYear } = getIsoWeek(date);
  const edition = editions[(week - 1) % editions.length];
  const weekKey = `${weekYear}-W${String(week).padStart(2, "0")}`;

  return {
    name: `idirak-weekly-${weekKey}`,
    subject: `${edition.subjectUy} | ${edition.subjectEn}`,
    previewText: edition.introEn,
    html: renderHtml(edition, weekYear),
    text: renderText(edition),
  };
}
