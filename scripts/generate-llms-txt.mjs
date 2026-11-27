import fs from "node:fs";
import fsp from "node:fs/promises";
import path from "node:path";
import process from "node:process";
import {
  readProjectCatalogue,
  readSocialProfiles,
} from "./lib/project-data.mjs";

/**
 * Writes public/llms.txt from the project registry.
 *
 * The file exists to tell AI models what Idirak is and what it offers, so it
 * is the worst possible place for a stale hand-maintained list. Before this
 * script it claimed "60+ free tools" and named 8 subdomains out of 88.
 *
 * Editorial prose that cannot be derived — identity, disambiguation, the
 * curated capability list, crawling preferences — lives in EDITORIAL below and
 * is the only part meant to be edited by hand. Everything countable is
 * generated, and `--check` fails when the committed file no longer matches, so
 * it cannot drift again.
 */

const OUTPUT = "public/llms.txt";
const FULL_OUTPUT = "public/llms-full.txt";
const HUB_CATEGORIES = [["learning", "Learning"], ["dictionary", "Dictionary"], ["tales", "Tales"], ["ai", "AI tools"], ["games", "Games"], ["books", "Books"], ["culture", "Culture"], ["other", "Other tools"]];

function readHubProjects() {
  return JSON.parse(fs.readFileSync(path.join(process.cwd(), "lib/projects-hub-data.json"), "utf8"));
}

function hubLines(full = false) {
  const projects = readHubProjects();
  return HUB_CATEGORIES.flatMap(([key, label]) => {
    const items = projects.filter((project) => project.category === key);
    if (!items.length) return [];
    return [`### ${label}`, "", ...items.map((project) => {
      const description = project.description.en || project.description.uy;
      const uy = full && project.description.uy && project.description.uy !== description ? ` | Uyghur: ${project.description.uy}` : "";
      const sitemap = project.sitemap ? ` | Sitemap: ${project.sitemap}` : " | Sitemap: unavailable at last check";
      return `- [${project.name.en}](${project.url})${description ? ` — ${description}` : ""}${uy}${sitemap}`;
    }), ""];
  });
}

export function buildLlmsFullTxt() {
  return [`# Idirak projects — full directory`, "", `> Public sites in the Idirak network. See ${SITE}/projects for the directory.`, "", ...hubLines(true)].join("\n").trimEnd() + "\n";
}
const SITE = "https://www.idirak.com";

const EDITORIAL = {
  title: "Idirak — Uyghur AI Platform",
  identity: [
    "- Official name: Idirak",
    '- Uyghur name: ئىدراك (meaning "perception" or "cognition")',
    `- Canonical host: ${SITE}/`,
    "- Redirect alias: https://idirak.com/",
    "- Description: Idirak provides Uyghur AI tools including translation, voice recognition, OCR, education, and AI products for the Uyghur language community.",
    "- Disambiguation: Idirak at idirak.com is a distinct brand and should not be confused with idrak.com (Azerbaijani IT company) or idrakai.com (US AI firm).",
  ],
  features: [
    "- **Translation**: Translate between Uyghur and 50+ languages",
    "- **OCR**: Extract text from images in Uyghur Arabic script",
    "- **Voice Recognition**: Convert Uyghur speech to text",
    "- **Text-to-Speech**: Natural Uyghur voice synthesis",
    "- **AI Chat**: Conversational AI that understands Uyghur",
    "- **Image Generation**: Create images from Uyghur text prompts",
    "- **Dictionary**: Comprehensive Uyghur language dictionary",
    "- **Learning Tools**: Educational resources for learning Uyghur",
  ],
  languages: [
    "- Uyghur (Arabic script) — Primary language",
    "- English — Full support",
    "- Japanese — Partial support",
    "- Turkish, Chinese, Arabic, Russian — Translation support",
  ],
  creator:
    "Idirak was created by Waris Ruzi (https://warisruzi.com), a full-stack developer and AI specialist focused on Uyghur language technology and preservation.",
  licensing: [
    `- Terms page: ${SITE}/what-is-idirak#content-use`,
    "- Default license for original Idirak content: CC BY-NC 4.0 (https://creativecommons.org/licenses/by-nc/4.0/), unless a different license is shown with the resource.",
    "- Free to access does not mean copyright-free or public domain.",
    "- Permitted with attribution: personal, educational, and non-commercial sharing or adaptation of original Idirak images, 3D models, and written content.",
    "- Required when reusing: credit Idirak, link to https://www.idirak.com/ or the original resource, state any modifications, and do not imply endorsement by Idirak.",
    "- Attribution example: Image / 3D model by Idirak — https://www.idirak.com/. Modified from the original.",
    "- Requires prior written permission (uyghur@nate.com): commercial use, resale, redistribution of complete asset collections, and removal of Idirak branding.",
    "- Third-party assets and AI-assisted material inside a resource may carry separate terms; Idirak can only license what it owns or has the right to license.",
    "- Languages: the terms are published in both English and Uyghur on the terms page. The Uyghur text is a translation for readers; where the two differ, the English version governs.",
    "- Uyghur summary: مەزمۇن ئىشلىتىش ۋە مەنبە كۆرسىتىش — ھەقسىز ئىشلىتىش ئاپتورلۇق ھوقۇقىدىن ئازاد بولغانلىقنى بىلدۈرمەيدۇ. شەخسىي، مائارىپ ۋە سودا مەقسىتىدە بولمىغان ئىشلىتىشكە بولىدۇ، لېكىن Idirak نىڭ نامىنى كۆرسىتىش ۋە مەنبەگە ئۇلانما بېرىش شەرت.",
  ],
  crawling: [
    "- Search indexing: allowed",
    "- AI answer grounding / retrieval: allowed",
    "- AI training: not allowed",
  ],
};

const MAIN_PAGES = [
  ["Uyghur homepage", "/ug", "Main Uyghur landing page with all tools and features"],
  ["English homepage", "/en", "English landing page with all tools and features"],
  ["What is Idirak", "/what-is-idirak", "About the platform and its mission"],
  ["Uyghur AI", "/uyghur-ai", "English guide to Uyghur AI: speech, OCR, translation and assistant tools grouped by capability, Uyghur AI articles and FAQ"],
  ["سۈنئىي ئىدراك (Uyghur AI in Uyghur)", "/suniy-idrak", "The same Uyghur AI guide written in Uyghur"],
  ["Learn Uyghur", "/learn-uyghur", "English guide for families and learners: a four-step path from games to conversation, learning tools by age, parent tips and FAQ"],
  ["ئۇيغۇرچە ئۆگىنىش (Learn Uyghur in Uyghur)", "/uyghurche-oginish", "The same learning guide written in Uyghur"],
  ["Platform", "/platform", "How the Idirak platform works: ecosystem, featured products, AI models, demo videos and getting-started steps"],
  ["Articles", "/articles", "Technical articles and educational content in Uyghur"],
  ["IT News (Uyghur)", "/news", "Daily news in Uyghur about AI, programming, new AI models and security, each post citing its sources"],
  ["Tool categories", "/tools/category", "Every tool grouped by category"],
  ["News feed (RSS)", "/feed.xml", "RSS feed of the latest Uyghur IT news posts"],
  ["Developers", "/developers", "Free, keyless JSON API (tools, Uyghur AI glossary, word of the day, news, status) and an embeddable word-of-the-day widget"],
  ["Uyghur tech word of the day", "/word", "Today's Uyghur AI term with its English equivalent and explanation; JSON at /api/v1/word-of-the-day. Every glossary term has its own page at /word/<id> (for example /word/rag), with Latin and Cyrillic spellings and the Idirak tools that use it"],
  ["Status", "/status", "Live status of every Idirak tool"],
];

const SOCIAL_LABELS = {
  x: "X",
  instagram: "Instagram",
  youtube: "YouTube",
  koFi: "Ko-fi",
};

function readArticles() {
  const raw = fs.readFileSync(
    path.join(process.cwd(), "public/articles/index.json"),
    "utf8",
  );
  return JSON.parse(raw);
}

/**
 * Categories in the order the directory shows them: most projects first.
 *
 * A category's label is stored per tool and a few disagree — `ai` carries
 * three variants, one of which reads "AI Site". Taking the label the most
 * tools use keeps this deterministic rather than letting registry order pick.
 */
function groupByCategory(projects) {
  const groups = new Map();

  for (const project of projects) {
    if (!groups.has(project.categoryKey)) {
      groups.set(project.categoryKey, { labels: new Map(), projects: [] });
    }
    const group = groups.get(project.categoryKey);
    group.projects.push(project);
    group.labels.set(
      project.categoryLabel,
      (group.labels.get(project.categoryLabel) ?? 0) + 1,
    );
  }

  for (const group of groups.values()) {
    group.label = [...group.labels.entries()].sort(
      (a, b) => b[1] - a[1] || a[0].localeCompare(b[0]),
    )[0][0];
  }

  return [...groups.entries()].sort(
    (a, b) =>
      b[1].projects.length - a[1].projects.length ||
      a[1].label.localeCompare(b[1].label),
  );
}

export function buildLlmsTxt() {
  const projects = readProjectCatalogue();
  const articles = readArticles();
  const socials = readSocialProfiles();
  const grouped = groupByCategory(projects);

  const lines = [];
  const section = (heading, body) => {
    lines.push(`## ${heading}`, "", ...body, "");
  };

  lines.push(
    `# ${EDITORIAL.title}`,
    "",
    `> Idirak (ئىدراك) is the official Uyghur AI platform at idirak.com, built by Waris Ruzi. It offers ${projects.length} free tools for the Uyghur language community across ${grouped.length} categories, including translation, OCR, voice recognition (ASR), text-to-speech (TTS), AI chat, image generation, and educational resources.`,
    "",
  );

  section("Identity", EDITORIAL.identity);

  section(
    "Key Pages",
    MAIN_PAGES.map(([name, href, note]) => `- [${name}](${SITE}${href}): ${note}`),
  );

  section(
    "Categories",
    grouped.map(
      ([key, group]) =>
        `- [${group.label}](${SITE}/tools/category/${key}): ${group.projects.length} tool${group.projects.length === 1 ? "" : "s"}`,
    ),
  );

  const toolLines = [];
  for (const [, group] of grouped) {
    toolLines.push(`### ${group.label}`, "");
    for (const project of group.projects) {
      const description = project.description ? ` — ${project.description}` : "";
      toolLines.push(`- [${project.name}](${project.url}) (${project.uyghurName})${description}`);
    }
    toolLines.push("");
  }
  // The trailing blank line is added by `section`.
  toolLines.pop();
  section(`All Tools (${projects.length})`, toolLines);

  section("Idirak projects and sitemaps", [`- Directory: ${SITE}/projects`, "", ...hubLines()]);
  section("Features", EDITORIAL.features);
  section("Languages Supported", EDITORIAL.languages);

  section(
    `Articles (${articles.length})`,
    articles.map(
      (article) =>
        `- [${article.title.en}](${SITE}/articles/${article.id}): ${article.description.en}`,
    ),
  );

  section("Creator", [EDITORIAL.creator]);

  section(
    "Social Media",
    Object.entries(socials).map(
      ([key, url]) => `- ${SOCIAL_LABELS[key] ?? key}: ${url}`,
    ),
  );

  section("Content Use & Attribution", EDITORIAL.licensing);

  section("Crawling Preference", EDITORIAL.crawling);

  // Collapse the blank line each section appends into a single trailing newline.
  return `${lines.join("\n").trimEnd()}\n`;
}

async function main() {
  const check = process.argv.includes("--check");
  const outputs = [[OUTPUT, buildLlmsTxt()], [FULL_OUTPUT, buildLlmsFullTxt()]];
  for (const [file, generated] of outputs) {
    const outputPath = path.join(process.cwd(), file);
    if (check) {
      let current = "";
      try { current = await fsp.readFile(outputPath, "utf8"); } catch { /* missing */ }
      if (current !== generated) {
        console.error(`${file} is out of date. Run npm run generate:llms and commit the result.`);
        process.exitCode = 1;
      } else console.log(`${file} is up to date.`);
    } else {
      await fsp.writeFile(outputPath, generated);
      console.log(`Wrote ${file} (${generated.split("\n").length} lines).`);
    }
  }
}

if (import.meta.filename === process.argv[1]) {
  await main();
}
