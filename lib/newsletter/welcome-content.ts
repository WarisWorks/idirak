import { projectRegistry } from "../project-registry";
import { SITE_URL } from "../seo";

export function getNewsletterWelcomeEmail(date = new Date()) {
  const projectCount = projectRegistry.length;

  return {
    subject:
      "ئىدراك ھەپتىلىك خەۋىرىگە خۇش كەلدىڭىز | Welcome to Idirak Weekly",
    html: `<!doctype html>
<html lang="ug">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>Welcome to Idirak Weekly</title>
  </head>
  <body style="margin:0;padding:0;background:#090b12;color:#f7f7fb;font-family:Arial,'Helvetica Neue',sans-serif;">
    <div style="display:none;max-height:0;overflow:hidden;opacity:0;">You're subscribed. Your first weekly email arrives on Monday.</div>
    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="background:#090b12;">
      <tr>
        <td align="center" style="padding:32px 16px;">
          <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="max-width:620px;">
            <tr>
              <td style="padding:0 0 20px;border-bottom:1px solid #282b3a;">
                <a href="${SITE_URL}/ug" style="text-decoration:none;color:#ffffff;font-size:24px;font-weight:800;">IDIRAK <span style="color:#f2b84b;">ئىدراك</span></a>
                <div style="margin-top:6px;font-size:12px;line-height:1.5;color:#85899b;">WEEKLY PROJECT · ھەپتىلىك تۈر تونۇشتۇرۇش</div>
              </td>
            </tr>
            <tr>
              <td style="padding:32px 0 12px;">
                <h1 dir="rtl" style="margin:0;font-size:27px;line-height:1.6;color:#ffffff;">مۇشتەرى بولدىڭىز</h1>
                <h2 style="margin:5px 0 0;font-size:22px;line-height:1.4;color:#f2b84b;">You're subscribed</h2>
                <p dir="rtl" style="margin:22px 0 0;font-size:17px;line-height:1.9;color:#e2e3e9;">مۇشتەرى بولدىڭىز. تۇنجى ھەپتىلىك خەۋەر دۈشەنبە كۈنى كېلىدۇ.</p>
                <p style="margin:8px 0 0;font-size:16px;line-height:1.7;color:#b7bac8;">Your first weekly email arrives on Monday.</p>
              </td>
            </tr>
            <tr>
              <td style="padding:18px 20px;border:1px solid #2b2f42;border-radius:8px;background:#151824;">
                <p dir="rtl" style="margin:0;font-size:16px;line-height:1.9;color:#ffffff;">ھەر دۈشەنبە كۈنى ئىدراكتىكى ${projectCount} تۈرنىڭ بىرىنى تونۇشتۇرىمىز.</p>
                <p style="margin:7px 0 0;font-size:15px;line-height:1.7;color:#b7bac8;">Every Monday, we'll introduce one of Idirak's ${projectCount} projects.</p>
              </td>
            </tr>
            <tr>
              <td style="padding:26px 0 4px;text-align:center;">
                <a href="${SITE_URL}/workspace" style="display:inline-block;padding:13px 22px;border-radius:7px;background:#6c5ce7;color:#ffffff;text-decoration:none;font-size:15px;font-weight:700;">بارلىق تۈرلەر · Explore all projects</a>
              </td>
            </tr>
            <tr>
              <td style="padding:30px 0 0;text-align:center;font-size:12px;line-height:1.8;color:#74788a;">
                <p dir="rtl" style="margin:0;">ھەر قانداق ھەپتىلىك خەتتىن مۇشتەرىلىكتىن چىقالايسىز.</p>
                <p style="margin:4px 0 0;">You can unsubscribe from any weekly email.</p>
                <p style="margin:12px 0 0;">© ${date.getUTCFullYear()} Idirak</p>
              </td>
            </tr>
          </table>
        </td>
      </tr>
    </table>
  </body>
</html>`,
    text: `IDIRAK ئىدراك WEEKLY PROJECT

مۇشتەرى بولدىڭىز
You're subscribed

مۇشتەرى بولدىڭىز. تۇنجى ھەپتىلىك خەۋەر دۈشەنبە كۈنى كېلىدۇ.
Your first weekly email arrives on Monday.

ھەر دۈشەنبە كۈنى ئىدراكتىكى ${projectCount} تۈرنىڭ بىرىنى تونۇشتۇرىمىز.
Every Monday, we'll introduce one of Idirak's ${projectCount} projects.

بارلىق تۈرلەر | Explore all projects
${SITE_URL}/workspace

ھەر قانداق ھەپتىلىك خەتتىن مۇشتەرىلىكتىن چىقالايسىز.
You can unsubscribe from any weekly email.`,
  };
}
