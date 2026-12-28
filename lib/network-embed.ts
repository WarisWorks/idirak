/**
 * The Idirak network bar: one line that any Idirak app adds to its pages,
 *
 *   <script src="https://www.idirak.com/embed/network.js" defer></script>
 *
 * and that draws a thin bar at the end of the page linking to the app's own
 * page on idirak.com, to three related apps, and to the full catalogue.
 *
 * Why: most apps live on their own subdomain and, until now, did not link to
 * idirak.com or to each other. Search engines judge a site partly by who
 * links to it, so a hundred small sites that link to one another and to their
 * hub are stronger than a hundred that stand alone. The bar's links are plain
 * <a href> elements in the page itself (not a shadow root or an iframe), so a
 * crawler that renders the page follows them.
 *
 * The script is served by app/embed/network.js/route.ts with the catalogue
 * inlined, so a page makes one request and never waits on an API. The app is
 * found by its hostname; a page can name itself with data-tool="101" instead.
 * Other options on the script tag: data-lang="ug" | "en" (default: the page's
 * own <html lang>), data-follow-lang (update when <html lang> changes unless
 * data-lang is set), data-theme="auto" | "light" | "dark". To place the bar
 * somewhere other than the end of <body>, add <div data-idirak-network></div>
 * (a <section> or <footer> with the attribute works too).
 *
 * This file has no imports, so tests can load it; the functions below are
 * also serialized into the served script, so they use only plain JavaScript.
 */

/** One app, in the compact form the served script carries. */
export interface NetworkEntry {
  /** Tool id (lib/constants.ts). */
  i: number;
  /** Uyghur name. */
  n: string;
  /** English name. */
  e: string;
  /** The app's own address. */
  u: string;
  /** Category key, for picking related apps. */
  c: string;
  /** Its page on idirak.com, Uyghur address. */
  p: string;
  /** Its page on idirak.com, English address. */
  q: string;
}

export const NETWORK_SCRIPT_PATH = "/embed/network.js";

/** How many related apps the bar links to. */
export const NETWORK_RELATED_COUNT = 3;

/** The app a page belongs to: by id when given, else by hostname (ignoring "www."). */
export function findNetworkTool(
  entries: readonly NetworkEntry[],
  hostname: string,
  toolId?: number | null,
): NetworkEntry | null {
  if (toolId) {
    for (let index = 0; index < entries.length; index += 1) {
      if (entries[index].i === toolId) return entries[index];
    }
  }
  const host = hostname.toLowerCase().replace(/^www\./, "");
  for (let index = 0; index < entries.length; index += 1) {
    let entryHost = "";
    try {
      entryHost = new URL(entries[index].u).hostname.toLowerCase().replace(/^www\./, "");
    } catch {
      continue;
    }
    if (entryHost === host) return entries[index];
  }
  return null;
}

/**
 * Up to `count` other apps for the bar: first from the same category, in
 * catalogue order starting just after this app (so each app in a category
 * links to different neighbours, and every app gets linked to), then from
 * the rest of the catalogue the same way.
 */
export function relatedNetworkTools(
  entries: readonly NetworkEntry[],
  tool: NetworkEntry | null,
  count: number,
): NetworkEntry[] {
  const start = tool ? entries.indexOf(tool) : -1;
  const ordered: NetworkEntry[] = [];
  for (let step = 1; step <= entries.length; step += 1) {
    const entry = entries[(start + step + entries.length) % entries.length];
    if (entry !== tool) ordered.push(entry);
  }
  const picked: NetworkEntry[] = [];
  const passes = tool ? [true, false] : [false];
  for (let pass = 0; pass < passes.length && picked.length < count; pass += 1) {
    const sameCategory = passes[pass];
    for (let index = 0; index < ordered.length && picked.length < count; index += 1) {
      const entry = ordered[index];
      if (picked.indexOf(entry) >= 0) continue;
      if (sameCategory && tool && entry.c !== tool.c) continue;
      picked.push(entry);
    }
  }
  return picked;
}

/** Draws the bar. Runs in the visitor's browser, inside the served script. */
export function mountNetworkBar(
  entries: readonly NetworkEntry[],
  origin: string,
  script: HTMLScriptElement | null,
  find: typeof findNetworkTool,
  related: typeof relatedNetworkTools,
  relatedCount: number,
) {
  const flag = window as unknown as { __idirakNetwork?: boolean };
  if (flag.__idirakNetwork) return;
  flag.__idirakNetwork = true;

  const data = (script && script.dataset) || ({} as DOMStringMap);
  const explicitLang = data.lang === "en" || data.lang === "ug" ? data.lang : null;
  const theme = data.theme === "light" || data.theme === "dark" ? data.theme : "auto";
  const tool = find(entries, location.hostname, data.tool ? Number(data.tool) : null);
  const others = related(entries, tool, relatedCount);
  const font = "Idirak Noto Naskh Arabic";

  const css =
    `@font-face{font-family:'${font}';src:url('${origin}/fonts/noto-naskh-arabic-uyghur-400.woff2') format('woff2');font-display:swap;unicode-range:U+0600-06FF,U+200C-200F,U+FB50-FDFF,U+FE70-FEFF;}` +
    ".idk-net{--idk-bg:#f7f8fb;--idk-fg:#3b4252;--idk-muted:#6b7280;--idk-link:#3b5bdb;--idk-line:#e3e6ee;" +
    "display:block;box-sizing:border-box;width:100%;margin:0;padding:10px 16px;border-top:1px solid var(--idk-line);" +
    `background:var(--idk-bg);color:var(--idk-fg);font:13px/1.9 '${font}',system-ui,-apple-system,'Segoe UI',sans-serif;text-align:center;}` +
    ".idk-net[data-theme=dark]{--idk-bg:#111827;--idk-fg:#d1d5db;--idk-muted:#9ca3af;--idk-link:#a5b4fc;--idk-line:#1f2937;}" +
    "@media (prefers-color-scheme:dark){.idk-net[data-theme=auto]{--idk-bg:#111827;--idk-fg:#d1d5db;--idk-muted:#9ca3af;--idk-link:#a5b4fc;--idk-line:#1f2937;}}" +
    ".idk-net *{box-sizing:border-box;}" +
    ".idk-net .idk-row{display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:2px 12px;margin:0;padding:0;}" +
    ".idk-net a{color:var(--idk-link);text-decoration:underline;text-underline-offset:3px;text-decoration-thickness:1px;font:inherit;}" +
    ".idk-net a:hover{text-decoration-thickness:2px;}" +
    ".idk-net a:focus-visible{outline:2px solid var(--idk-link);outline-offset:2px;border-radius:2px;}" +
    ".idk-net .idk-brand{font-weight:700;text-decoration:none;}" +
    ".idk-net .idk-muted{color:var(--idk-muted);}";

  function el(tag: string, className: string, text?: string) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text) node.textContent = text;
    return node;
  }
  function link(href: string, text: string, className?: string) {
    const anchor = el("a", className || "", text) as HTMLAnchorElement;
    anchor.href = href;
    return anchor;
  }

  let bar: HTMLElement | null = null;
  let renderedLang: "en" | "ug" | null = null;

  function draw() {
    const pageLang = (document.documentElement.getAttribute("lang") || "").toLowerCase();
    const lang = explicitLang ?? (pageLang.startsWith("en") ? "en" : "ug");
    if (lang === renderedLang) return;
    const isEn = lang === "en";
    const labels = isEn
      ? {
          aria: "Idirak family of Uyghur apps",
          brand: "Idirak",
          member: tool ? `${tool.e} is part of Idirak` : "Part of Idirak",
          about: "About this app",
          related: "More from Idirak:",
          all: `All ${entries.length} apps`,
          projects: "Projects",
        }
      : {
          aria: "ئىدراك ئائىلىسىدىكى ئۇيغۇرچە ئەپلەر",
          brand: "ئىدراك",
          member: tool ? `«${tool.n}» ئىدراك ئائىلىسىنىڭ بىر ئەزاسى` : "ئىدراك ئائىلىسىنىڭ بىر ئەزاسى",
          about: "بۇ ئەپ ھەققىدە",
          related: "باشقا ئەپلەر:",
          all: `بارلىق ${entries.length} ئەپ`,
          projects: "بارلىق تۈرلەرنى كۆرۈش",
        };
    if (!document.querySelector("style[data-idirak-network-style]")) {
      const style = document.createElement("style");
      // Not "data-idirak-network": that attribute marks the page's own slot.
      style.setAttribute("data-idirak-network-style", "");
      style.textContent = css;
      document.head.appendChild(style);
    }
    const firstDraw = bar === null;
    bar ??= el("aside", "idk-net");
    bar.setAttribute("aria-label", labels.aria);
    bar.setAttribute("dir", isEn ? "ltr" : "rtl");
    bar.setAttribute("lang", lang);
    bar.setAttribute("data-theme", theme);

    const row = el("p", "idk-row");
    const home = isEn ? `${origin}/en` : `${origin}/`;
    row.appendChild(link(home, labels.brand, "idk-brand"));
    row.appendChild(el("span", "", labels.member));
    if (tool) row.appendChild(link(origin + (isEn ? tool.q : tool.p), labels.about));
    if (others.length) {
      row.appendChild(el("span", "idk-muted", labels.related));
      for (let index = 0; index < others.length; index += 1) {
        const other = others[index];
        row.appendChild(link(other.u, isEn ? other.e : other.n));
      }
    }
    row.appendChild(link(`${origin}/tools`, labels.all));
    row.appendChild(link(`${origin}${isEn ? "/en/projects" : "/projects"}`, labels.projects));
    bar.replaceChildren(row);
    renderedLang = lang;

    if (firstDraw) {
      const slot = document.querySelector("div[data-idirak-network], section[data-idirak-network], footer[data-idirak-network]");
      (slot ?? document.body).appendChild(bar);
    }
  }

  if (document.body) draw();
  else document.addEventListener("DOMContentLoaded", draw);
  if (!explicitLang && data.followLang !== undefined) {
    new MutationObserver(() => {
      if (document.body) draw();
    }).observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });
  }
}

/** The served script: the helpers above and the catalogue, in one self-running file. */
export function networkScriptSource(entries: readonly NetworkEntry[], origin: string): string {
  const json = JSON.stringify(entries).replace(/</g, "\\u003c");
  return [
    "/* Idirak network bar — https://www.idirak.com/developers#network */",
    "(function () {",
    '"use strict";',
    "var script = document.currentScript;",
    `var findNetworkTool = ${findNetworkTool.toString()};`,
    `var relatedNetworkTools = ${relatedNetworkTools.toString()};`,
    `(${mountNetworkBar.toString()})(${json}, ${JSON.stringify(origin)}, script, findNetworkTool, relatedNetworkTools, ${NETWORK_RELATED_COUNT});`,
    "})();",
    "",
  ].join("\n");
}
