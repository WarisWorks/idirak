import { getProjectShot } from "../project-health";
import {
  projectRegistry,
  type ProjectRecord,
} from "../project-registry";
import { SITE_URL } from "../seo";
import {
  getIsoWeekKey,
  getWeeklyProjectIndex,
} from "./rotation.mjs";

function escapeHtml(value: string) {
  return value.replace(
    /[&<>"']/g,
    (character) =>
      ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;",
      })[character] ?? character,
  );
}

function renderProjectImage(project: ProjectRecord) {
  const shot = getProjectShot(project.slug);
  if (!shot) return "";

  const imageUrl = new URL(shot, SITE_URL).toString();
  const alt = escapeHtml(`${project.name.uy} - ${project.name.en}`);

  return `
    <tr>
      <td style="padding:4px 0 22px;">
        <a href="${escapeHtml(project.canonicalUrl)}" style="text-decoration:none;">
          <img src="${escapeHtml(imageUrl)}" width="620" alt="${alt}" style="display:block;width:100%;height:auto;border:0;border-radius:8px;background:#151824;">
        </a>
      </td>
    </tr>`;
}

function renderHtml(
  project: ProjectRecord,
  position: number,
  total: number,
  year: number,
) {
  const projectUrl = escapeHtml(project.canonicalUrl);
  const projectNameUy = escapeHtml(project.name.uy);
  const projectNameEn = escapeHtml(project.name.en);
  const descriptionUy = escapeHtml(project.description.uy);
  const descriptionEn = escapeHtml(project.description.en);
  const categoryUy = escapeHtml(project.category.label.uy);
  const categoryEn = escapeHtml(project.category.label.en);

  return `<!doctype html>
<html lang="ug">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>${projectNameUy} | ${projectNameEn}</title>
  </head>
  <body style="margin:0;padding:0;background:#090b12;color:#f7f7fb;font-family:Arial,'Helvetica Neue',sans-serif;">
    <div style="display:none;max-height:0;overflow:hidden;opacity:0;">Every Monday, discover one of Idirak's ${total} projects.</div>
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
              <td style="padding:28px 0 18px;">
                <div dir="rtl" style="font-size:12px;line-height:1.6;font-weight:700;color:#7ee0d6;">${total} تۈرنىڭ ${position}-سى · ${categoryUy}</div>
                <div style="margin-top:4px;font-size:12px;line-height:1.6;font-weight:700;color:#9fa3b5;">PROJECT ${position} OF ${total} · ${categoryEn}</div>
                <h1 dir="rtl" style="margin:16px 0 0;font-size:28px;line-height:1.5;color:#ffffff;">${projectNameUy}</h1>
                <h2 style="margin:5px 0 0;font-size:22px;line-height:1.35;color:#f2b84b;">${projectNameEn}</h2>
              </td>
            </tr>
            ${renderProjectImage(project)}
            <tr>
              <td style="padding:0 0 8px;">
                <p dir="rtl" style="margin:0;font-size:17px;line-height:1.9;color:#e2e3e9;">${descriptionUy}</p>
                <p style="margin:10px 0 0;font-size:16px;line-height:1.7;color:#b7bac8;">${descriptionEn}</p>
              </td>
            </tr>
            <tr>
              <td style="padding:22px 0 6px;text-align:center;">
                <a href="${projectUrl}" style="display:inline-block;padding:13px 22px;border-radius:7px;background:#6c5ce7;color:#ffffff;text-decoration:none;font-size:15px;font-weight:700;">تۈرنى ئېچىڭ · Open project</a>
              </td>
            </tr>
            <tr>
              <td style="padding:24px 0 0;border-top:1px solid #282b3a;text-align:center;">
                <p dir="rtl" style="margin:0;font-size:14px;line-height:1.8;color:#9fa3b5;">كېلەر دۈشەنبە كۈنى يەنە بىر ئىدراك تۈرىنى تونۇشتۇرىمىز.</p>
                <p style="margin:4px 0 0;font-size:14px;line-height:1.6;color:#85899b;">Next Monday, we'll introduce another Idirak project.</p>
                <p style="margin:16px 0 0;"><a href="${SITE_URL}/workspace" style="color:#7ee0d6;text-decoration:underline;">بارلىق ${total} تۈرنى كۆرۈڭ · Explore all ${total} projects</a></p>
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

function renderText(
  project: ProjectRecord,
  position: number,
  total: number,
) {
  return `IDIRAK ئىدراك WEEKLY PROJECT

${total} تۈرنىڭ ${position}-سى | PROJECT ${position} OF ${total}
${project.category.label.uy} | ${project.category.label.en}

${project.name.uy}
${project.name.en}

${project.description.uy}
${project.description.en}

تۈرنى ئېچىڭ | Open project
${project.canonicalUrl}

كېلەر دۈشەنبە كۈنى يەنە بىر ئىدراك تۈرىنى تونۇشتۇرىمىز.
Next Monday, we'll introduce another Idirak project.

بارلىق ${total} تۈرنى كۆرۈڭ | Explore all ${total} projects
${SITE_URL}/workspace

سىز idirak.com دا مۇشتەرى بولغانلىقىڭىز ئۈچۈن بۇ خەتنى تاپشۇرۇۋالدىڭىز. ھەر دۈشەنبە كۈنى بىر خەت.
You received this because you subscribed at idirak.com. One email every Monday.

Unsubscribe · مۇشتەرىلىكتىن چىقىش
{{{RESEND_UNSUBSCRIBE_URL}}}`;
}

export function getWeeklyNewsletter(date = new Date()) {
  const total = projectRegistry.length;
  const projectIndex = getWeeklyProjectIndex(date, total);
  const project = projectRegistry[projectIndex];
  const weekKey = getIsoWeekKey(date);
  const position = projectIndex + 1;

  return {
    name: `idirak-weekly-${weekKey}`,
    subject: `${project.name.uy} بىلەن تونۇشۇڭ | Meet ${project.name.en}`,
    previewText: `Project ${position} of ${total}: ${project.description.en}`,
    html: renderHtml(project, position, total, date.getUTCFullYear()),
    text: renderText(project, position, total),
    projectId: project.id,
    projectSlug: project.slug,
    projectPosition: position,
    projectTotal: total,
  };
}
