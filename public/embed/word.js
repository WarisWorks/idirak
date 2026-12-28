/*
 * Idirak — Uyghur tech word of the day widget.
 *
 *   <div data-idirak-word></div>
 *   <script src="https://www.idirak.com/embed/word.js" async></script>
 *
 * Options on the div: data-lang="ug" (default) or "en" for the labels;
 * data-theme="light", "dark" or "auto" (default, follows the reader).
 * Data comes from /api/v1/word-of-the-day; see https://www.idirak.com/developers.
 * Everything is built with text nodes, and drawn in a shadow root so the
 * host page's styles cannot reach it.
 */
(function () {
  "use strict";
  var script = document.currentScript;
  var origin = script && script.src ? new URL(script.src).origin : "https://www.idirak.com";
  var FONT = "Idirak Noto Naskh Arabic";

  var LABELS = {
    ug: { tag: "بۈگۈنكى ئاتالغۇ", more: "ئىدراك لۇغىتىدە كۆرۈش", error: "ئاتالغۇنى يۈكلىگىلى بولمىدى." },
    en: { tag: "Uyghur tech word of the day", more: "See it on Idirak", error: "Couldn't load today's word." },
  };

  function loadFont() {
    if (document.querySelector("style[data-idirak-font]")) return;
    var style = document.createElement("style");
    style.setAttribute("data-idirak-font", "");
    style.textContent =
      "@font-face{font-family:'" + FONT + "';src:url('" + origin +
      "/fonts/noto-naskh-arabic-uyghur-400.woff2') format('woff2');font-display:swap;" +
      "unicode-range:U+0600-06FF,U+200C-200F,U+FB50-FDFF,U+FE70-FEFF;}";
    document.head.appendChild(style);
  }

  function el(tag, className, text) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (text) node.textContent = text;
    return node;
  }

  var CSS =
    ":host{all:initial;display:block}" +
    ".card{box-sizing:border-box;max-width:28rem;padding:18px 20px;border-radius:16px;border:1px solid var(--line);background:var(--bg);color:var(--ink);font-family:'" + FONT + "',system-ui,-apple-system,'Segoe UI',sans-serif;line-height:1.6}" +
    ".tag{font-size:12px;font-weight:700;color:var(--accent)}" +
    ".uy{margin:8px 0 0;font-size:28px;font-weight:700;line-height:1.4}" +
    ".en{font-size:15px;font-weight:600;color:var(--accent);direction:ltr;text-align:left}" +
    ".card[dir=rtl] .en{text-align:right}" +
    ".def{margin:8px 0 0;font-size:15px;color:var(--muted)}" +
    ".more{display:inline-block;margin-top:12px;font-size:13px;font-weight:700;color:var(--accent);text-decoration:underline}" +
    ".light{--bg:#ffffff;--ink:#111827;--muted:#4b5563;--line:#e5e7eb;--accent:#5b3fd6}" +
    ".dark{--bg:#111621;--ink:#f7f8fb;--muted:#a3acbd;--line:#262c3a;--accent:#a99cff}";

  function render(host) {
    var lang = host.getAttribute("data-lang") === "en" ? "en" : "ug";
    var theme = host.getAttribute("data-theme");
    if (theme !== "light" && theme !== "dark") {
      theme = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
    }
    var labels = LABELS[lang];
    var root = host.attachShadow ? host.attachShadow({ mode: "open" }) : host;
    var style = el("style");
    style.textContent = CSS;
    var card = el("div", "card " + theme);
    card.setAttribute("dir", lang === "ug" ? "rtl" : "ltr");
    card.setAttribute("lang", lang);
    root.appendChild(style);
    root.appendChild(card);

    fetch(origin + "/api/v1/word-of-the-day")
      .then(function (response) {
        if (!response.ok) throw new Error(String(response.status));
        return response.json();
      })
      .then(function (data) {
        var word = data.word;
        card.appendChild(el("div", "tag", labels.tag));
        var uy = el("p", "uy", word.uy);
        uy.setAttribute("lang", "ug");
        uy.setAttribute("dir", "rtl");
        card.appendChild(uy);
        var en = el("div", "en", word.en);
        en.setAttribute("lang", "en");
        card.appendChild(en);
        var def = el("p", "def", word.definition);
        def.setAttribute("lang", "ug");
        def.setAttribute("dir", "rtl");
        card.appendChild(def);
        var more = el("a", "more", labels.more);
        more.href = word.shareUrl;
        more.target = "_blank";
        more.rel = "noopener";
        card.appendChild(more);
      })
      .catch(function () {
        card.appendChild(el("div", "def", labels.error));
      });
  }

  function start() {
    loadFont();
    var hosts = document.querySelectorAll("[data-idirak-word]");
    for (var i = 0; i < hosts.length; i += 1) {
      if (!hosts[i].hasAttribute("data-idirak-ready")) {
        hosts[i].setAttribute("data-idirak-ready", "");
        render(hosts[i]);
      }
    }
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start);
  else start();
})();
