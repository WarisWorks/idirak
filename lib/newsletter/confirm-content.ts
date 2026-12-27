import { SITE_URL } from "../seo";

export function getNewsletterConfirmEmail(token: string) {
  const url = `${SITE_URL}/api/newsletter/confirm?token=${encodeURIComponent(token)}`;

  return {
    subject: "مۇشتەرىلىكنى جەزملەڭ | Confirm your Idirak Weekly subscription",
    html: `<!doctype html>
<html lang="ug">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>Confirm your subscription</title>
  </head>
  <body style="margin:0;padding:0;background:#090b12;color:#f7f7fb;font-family:Arial,'Helvetica Neue',sans-serif;">
    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="background:#090b12;">
      <tr>
        <td align="center" style="padding:32px 16px;">
          <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="max-width:620px;">
            <tr>
              <td style="padding:0 0 20px;border-bottom:1px solid #282b3a;color:#ffffff;font-size:24px;font-weight:800;">IDIRAK <span style="color:#f2b84b;">ئىدراك</span></td>
            </tr>
            <tr>
              <td style="padding:32px 0 12px;">
                <p dir="rtl" style="margin:0;font-size:17px;line-height:1.9;color:#ffffff;">ئىدراك ھەپتىلىك خەۋىرىگە مۇشتەرى بولۇش ئۈچۈن تۆۋەندىكى كۇنۇپكىنى بېسىڭ.</p>
                <p style="margin:8px 0 0;font-size:16px;line-height:1.7;color:#b7bac8;">Press the button below to subscribe to Idirak Weekly.</p>
              </td>
            </tr>
            <tr>
              <td style="padding:18px 0;text-align:center;">
                <a href="${url}" style="display:inline-block;padding:13px 22px;border-radius:7px;background:#6c5ce7;color:#ffffff;text-decoration:none;font-size:15px;font-weight:700;">جەزملەش · Confirm</a>
              </td>
            </tr>
            <tr>
              <td style="padding:18px 0 0;font-size:13px;line-height:1.8;color:#85899b;">
                <p dir="rtl" style="margin:0;">بۇنى سىز تەلەپ قىلمىغان بولسىڭىز، بۇ خەتكە پەرۋا قىلماڭ. سىز مۇشتەرى قىلىنمايسىز.</p>
                <p style="margin:4px 0 0;">If you didn't ask for this, ignore this email. You won't be subscribed.</p>
              </td>
            </tr>
          </table>
        </td>
      </tr>
    </table>
  </body>
</html>`,
    text: `ئىدراك ھەپتىلىك خەۋىرىگە مۇشتەرى بولۇش ئۈچۈن تۆۋەندىكى ئۇلانمىنى ئېچىڭ.
Open this link to subscribe to Idirak Weekly:
${url}

بۇنى سىز تەلەپ قىلمىغان بولسىڭىز، بۇ خەتكە پەرۋا قىلماڭ. سىز مۇشتەرى قىلىنمايسىز.
If you didn't ask for this, ignore this email. You won't be subscribed.`,
  };
}

const PAGE_COPY = {
  ask: {
    uy: "ئىدراك ھەپتىلىك خەۋىرىگە مۇشتەرى بولامسىز؟",
    en: "Subscribe to Idirak Weekly?",
  },
  done: {
    uy: "مۇشتەرى بولدىڭىز. تۇنجى ھەپتىلىك خەۋەر دۈشەنبە كۈنى كېلىدۇ.",
    en: "You're subscribed. Your first weekly update arrives on Monday.",
  },
  invalid: {
    uy: "بۇ ئۇلانما ئىناۋەتسىز ياكى ۋاقتى ئۆتكەن. تور بېكەتتە قايتا مۇشتەرى بولۇڭ.",
    en: "This link is invalid or has expired. Please subscribe again on the site.",
  },
  error: {
    uy: "ھازىر مۇشتەرى قىلغىلى بولمىدى. سەل تۇرۇپ قايتا سىناڭ.",
    en: "We couldn't subscribe you right now. Please try again shortly.",
  },
} as const;

/**
 * The page a confirmation link opens. `token` must already be verified: it is
 * placed in the form unescaped, and a valid one holds only base64url and dots.
 */
export function getNewsletterConfirmPage(
  state: keyof typeof PAGE_COPY,
  token?: string,
) {
  const copy = PAGE_COPY[state];
  const action = token
    ? `<form method="post" action="/api/newsletter/confirm"><input type="hidden" name="token" value="${token}"><button type="submit">جەزملەش · Confirm</button></form>`
    : `<a href="${SITE_URL}/ug">idirak.com</a>`;

  return `<!doctype html>
<html lang="ug">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <meta name="robots" content="noindex">
    <title>Idirak Weekly</title>
    <style>
      body{margin:0;min-height:100vh;display:grid;place-items:center;background:#090b12;color:#f7f7fb;font-family:Arial,sans-serif;text-align:center}
      main{max-width:32rem;padding:2rem}
      p{line-height:1.8;font-size:1.1rem;margin:0 0 .5rem}
      p+p{color:#b7bac8;font-size:1rem}
      button,a{display:inline-block;margin-top:1.5rem;padding:.9rem 1.6rem;border:0;border-radius:.5rem;background:#6c5ce7;color:#fff;font:700 1rem Arial,sans-serif;text-decoration:none;cursor:pointer}
    </style>
  </head>
  <body><main><p dir="rtl">${copy.uy}</p><p lang="en">${copy.en}</p>${action}</main></body>
</html>`;
}
