(function () {
  const PUBLISH_DOMAIN = "https://www.idirak.com";
  const STORAGE_KEYS = {
    theme: "idirak-article-theme",
    fontScale: "idirak-article-font-scale",
  };

  const headingSelector = [
    ".section-title",
    ".chapter-title",
    ".chap-title",
    ".category-title-wrap > h2",
    ".cat-info > h2",
  ].join(",");

  const revealSelector = [
    ".section-title",
    ".chapter-title",
    ".chap-title",
    ".chap-hdr",
    ".category-title-wrap > h2",
    ".cat-info > h2",
    ".info-card",
    ".model-card",
    ".safety-card",
    ".compare-card",
    ".cmp-card",
    ".pipe-card",
    ".wide-card",
    ".concept-card",
    ".tl-card",
    ".timeline-item",
    ".timeline-event",
    ".highlight",
    ".category-section",
    ".cat-section",
    ".compare-section",
    ".chapter",
    ".sep",
    ".chap-sep",
    ".divider",
    ".cat-separator",
  ].join(",");

  function init() {
    console.log("[article-enhance] init() called");

    if (document.body.dataset.articleEnhanced === "true") {
      console.log("[article-enhance] Already enhanced, skipping");
      return;
    }

    const hero = document.querySelector(".hero");
    if (!hero) {
      console.log("[article-enhance] No .hero element found, skipping");
      return;
    }

    console.log("[article-enhance] Found .hero, starting enhancement");
    document.body.dataset.articleEnhanced = "true";
    document.body.classList.add("article-enhanced");

    markHeaderMotionTargets();
    markHeroMotionTargets(hero);
    insertProgressBar();
    insertAmbientLayers();
    insertHeroOrbs(hero);
    ensureToast();

    const shell = buildShell(hero);
    if (!shell) {
      return;
    }

    const controlsCard = buildControlsCard();
    shell.aside.append(controlsCard);
    console.log("[article-enhance] Controls card added to sidebar");

    const tables = wrapTables(shell.main);
    const headings = collectHeadings(shell.main);
    const overview = buildOverview(shell.main, headings, tables);
    shell.main.prepend(overview);
    insertArticleArt(overview);

    setupReaderPreferences();
    setupShareActions();

    const sidebar = buildSidebar(headings);
    if (sidebar) {
      shell.aside.append(sidebar.card);
      observeActiveHeadings(headings, sidebar.links);
      bindProgress(sidebar.progress);
    } else {
      bindProgress(null);
    }

    shell.aside.append(buildBackCard());
    markRevealTargets(shell.main);
    observeRevealTargets();
    enablePointerGlow(shell.main);

    console.log("[article-enhance] Initialization complete! Dark/Light toggle and Share buttons should now be visible.");
  }

  function markHeaderMotionTargets() {
    const header = document.querySelector(".site-header");
    if (!header) {
      return;
    }

    header.setAttribute("data-header-motion", "");

    const items = [
      header.querySelector(".site-header-logo"),
      header.querySelector(".site-header-back"),
    ].filter(Boolean);

    items.forEach((item, index) => {
      item.setAttribute("data-header-motion-item", "");
      item.style.setProperty(
        "--article-header-delay",
        `${120 + index * 100}ms`
      );
    });
  }

  function markHeroMotionTargets(hero) {
    const sequence = [
      ".terminal-top",
      ".hero-icon, .oai-logo, .anthropic-logo, .ms-logo",
      ".hero-badge",
      "h1",
      "h2",
      ".hero-desc, .hero-sub",
      ".pills",
    ];

    let step = 0;
    sequence.forEach((selector) => {
      const target = hero.querySelector(selector);
      if (!target) {
        return;
      }

      target.setAttribute("data-hero-motion", "");
      target.style.setProperty(
        "--article-hero-delay",
        `${120 + step * 95}ms`
      );
      step += 1;
    });

    hero.querySelectorAll(".pill").forEach((pill, index) => {
      pill.setAttribute("data-hero-pill", "");
      pill.style.setProperty(
        "--article-hero-delay",
        `${520 + Math.min(index * 60, 540)}ms`
      );
    });
  }

  function insertProgressBar() {
    const progress = document.createElement("div");
    progress.className = "article-progress";

    const bar = document.createElement("div");
    bar.className = "article-progress__bar";
    progress.appendChild(bar);

    document.body.prepend(progress);
  }

  function insertAmbientLayers() {
    ["a", "b"].forEach((variant) => {
      const ambient = document.createElement("div");
      ambient.className = `article-ambient article-ambient--${variant}`;
      document.body.appendChild(ambient);
    });
  }

  function insertHeroOrbs(hero) {
    ["a", "b"].forEach((variant) => {
      const orb = document.createElement("span");
      orb.className = `article-hero-orb article-hero-orb--${variant}`;
      hero.appendChild(orb);
    });
  }

  function ensureToast() {
    if (document.querySelector(".article-toast")) {
      return;
    }

    const toast = document.createElement("div");
    toast.className = "article-toast";
    toast.setAttribute("aria-live", "polite");
    document.body.appendChild(toast);
  }

  function buildShell(hero) {
    const footer = document.querySelector(".footer");
    const shell = document.createElement("div");
    shell.className = "article-shell";

    const grid = document.createElement("div");
    grid.className = "article-shell__grid";

    const main = document.createElement("main");
    main.className = "article-shell__main";

    const aside = document.createElement("aside");
    aside.className = "article-shell__aside";

    grid.appendChild(main);
    grid.appendChild(aside);
    shell.appendChild(grid);

    // IMPORTANT: Collect nodes BEFORE inserting shell to avoid circular reference
    const nodes = [];
    let current = hero.nextSibling;

    while (current && current !== footer) {
      const next = current.nextSibling;
      const isWhitespace =
        current.nodeType === Node.TEXT_NODE && !current.textContent.trim();
      const isScript = current.nodeType === Node.ELEMENT_NODE && current.nodeName === "SCRIPT";

      if (!isWhitespace && !isScript) {
        nodes.push(current);
      }

      current = next;
    }

    // Now insert the shell after collecting nodes
    if (footer && footer.parentNode) {
      footer.parentNode.insertBefore(shell, footer);
    } else {
      document.body.appendChild(shell);
    }

    // Move collected nodes into main
    nodes.forEach((node) => {
      main.appendChild(node);
    });

    return { main, aside };
  }

  function wrapTables(root) {
    const tables = Array.from(root.querySelectorAll("table"));

    tables.forEach((table) => {
      if (table.parentElement && table.parentElement.classList.contains("article-table-wrap")) {
        return;
      }

      const wrap = document.createElement("div");
      wrap.className = "article-table-wrap";
      table.parentNode.insertBefore(wrap, table);
      wrap.appendChild(table);
    });

    return tables.length;
  }

  function collectHeadings(root) {
    return Array.from(root.querySelectorAll(headingSelector))
      .filter((heading) => heading.textContent.trim())
      .map((heading, index) => {
        if (!heading.id) {
          heading.id = `article-section-${index + 1}`;
        }

        return heading;
      });
  }

  function buildOverview(root, headings, tableCount) {
    const articleTitle =
      document.querySelector(".hero h1")?.textContent.trim() || document.title;
    const articleLead =
      document.querySelector(".hero-sub, .hero-desc")?.textContent.trim() ||
      "مەزمۇننى تېز كۆرۈپ، ئاندىن لازىم بۆلەكلەرگە بىۋاسىتە چۆمۈڭ.";
    const wordCount = getWordCount(root.textContent || "");
    const minutes = Math.max(4, Math.round(wordCount / 210));

    const overview = document.createElement("section");
    overview.className = "article-overview";
    overview.dataset.reveal = "";

    const statItems = [
      { value: `${minutes} مىنۇت`, label: "ئوقۇش ۋاقتى" },
      { value: `${headings.length}`, label: "بۆلەك" },
      { value: `${tableCount}`, label: "جەدۋەل" },
    ]
      .map(
        (item) => `
          <div class="article-overview__stat">
            <span class="article-overview__value">${item.value}</span>
            <span class="article-overview__label">${item.label}</span>
          </div>
        `
      )
      .join("");

    overview.innerHTML = `
      <div>
        <span class="article-overview__eyebrow">ئوقۇش يولى</span>
        <h2 class="article-overview__title">${escapeHtml(articleTitle)}</h2>
        <p class="article-overview__lead">${escapeHtml(articleLead)}</p>
      </div>
      <div class="article-overview__stats">${statItems}</div>
    `;

    return overview;
  }

  async function insertArticleArt(overview) {
    try {
      const response = await fetch("/articles/index.json", {
        cache: "force-cache",
      });

      if (!response.ok) {
        return;
      }

      const articles = await response.json();
      const article = getCurrentArticleEntry(articles);

      if (!article || !article.image) {
        return;
      }

      const alt =
        article.title?.uy ||
        article.title?.en ||
        document.querySelector(".hero h1")?.textContent.trim() ||
        document.title;
      const figure = document.createElement("figure");
      figure.className = "article-overview__art";
      figure.innerHTML = `
        <img
          src="${escapeHtml(article.image)}"
          alt="${escapeHtml(alt)}"
          loading="lazy"
          decoding="async"
        >
      `;

      overview.classList.add("article-overview--with-art");
      overview.prepend(figure);
    } catch {
      // Article art is progressive enhancement; keep the reader shell usable.
    }
  }

  function getCurrentArticleEntry(articles) {
    if (!Array.isArray(articles)) {
      return null;
    }

    const pathname = window.location.pathname.replace(/\/+$/, "");
    const current = decodeURIComponent(pathname.split("/").pop() || "");

    return articles.find((article) => {
      if (!article) {
        return false;
      }

      return (
        article.file === current ||
        article.id === current ||
        article.file === `${current}.html`
      );
    });
  }

  function buildSidebar(headings) {
    if (headings.length < 2) {
      return null;
    }

    const card = document.createElement("section");
    card.className = "article-sidebar-card";
    card.dataset.reveal = "";

    const eyebrow = document.createElement("span");
    eyebrow.className = "article-sidebar-card__eyebrow";
    eyebrow.textContent = "بۇ بەتتە";

    const title = document.createElement("h2");
    title.textContent = "مەزمۇن يولباشچى";

    const progress = document.createElement("p");
    progress.className = "article-sidebar-card__progress";
    progress.textContent = "0% ئوقۇلدى";

    const nav = document.createElement("nav");
    nav.className = "article-toc";
    nav.setAttribute("aria-label", "Article sections");

    const links = headings.map((heading) => {
      const link = document.createElement("a");
      link.href = `#${heading.id}`;
      link.textContent = heading.textContent.trim();
      nav.appendChild(link);
      return link;
    });

    card.appendChild(eyebrow);
    card.appendChild(title);
    card.appendChild(progress);
    card.appendChild(nav);

    return { card, links, progress };
  }

  function buildControlsCard() {
    const card = document.createElement("section");
    card.className = "article-reader-card";
    card.dataset.reveal = "";

    card.innerHTML = `
      <span class="article-sidebar-card__eyebrow">ئوقۇش قوراللىرى</span>
      <h2>كەڭ كۆرۈش ۋە ھەمبەھىرلەش</h2>
      <p class="article-reader-meta">كېڭەيتىلگەن مەزمۇن، رەڭ ھالىتى ۋە تېكىست چوڭلۇقىنى بۇ يەردىن كونترول قىلىڭ.</p>

      <div class="article-reader-group">
        <div class="article-reader-label">
          <span>رەڭ ھالىتى</span>
        </div>
        <div class="article-reader-buttons">
          <button type="button" class="article-reader-button" data-reader-theme-btn="light">Light</button>
          <button type="button" class="article-reader-button" data-reader-theme-btn="dark">Dark</button>
        </div>
      </div>

      <div class="article-reader-group">
        <div class="article-reader-label">
          <span>تېكىست چوڭلۇقى</span>
          <span class="article-reader-size-value" data-reader-size-value>110%</span>
        </div>
        <div class="article-reader-buttons">
          <button type="button" class="article-reader-button" data-font-action="decrease">A-</button>
          <button type="button" class="article-reader-button" data-font-action="increase">A+</button>
        </div>
      </div>

      <div class="article-reader-group">
        <div class="article-reader-label">
          <span>ھەمبەھىرلەش</span>
        </div>
        <div class="article-reader-buttons">
          <button type="button" class="article-reader-button article-reader-button--wide" data-share-mode="selection">بۆلەك ھەمبەھىرلەش</button>
          <button type="button" class="article-reader-button article-reader-button--wide" data-share-mode="article">پۈتۈن ماقالىنى ھەمبەھىرلەش</button>
        </div>
        <p class="article-reader-share-note">تاللانغان تېكىست ياكى ھازىرقى بۆلەك ھەمبەھىرلىنىدۇ. ھەر قېتىم ئاخىرىدا <strong>www.idirak.com</strong> قوشۇلىدۇ.</p>
      </div>
    `;

    return card;
  }

  function buildBackCard() {
    const card = document.createElement("section");
    card.className = "article-back-card";
    card.dataset.reveal = "";

    card.innerHTML = `
      <a class="article-back-card__link" href="/articles">
        <span>بارلىق ماقالىلەرگە قايتىش</span>
      </a>
      <p class="article-back-card__hint">قالغان 5 ماقالىنىمۇ تېز كۆرسىڭىز بولىدۇ.</p>
    `;

    return card;
  }

  function markRevealTargets(root) {
    const targets = Array.from(root.querySelectorAll(revealSelector));

    targets.forEach((target, index) => {
      if (target.hasAttribute("data-reveal")) {
        return;
      }

      target.dataset.reveal = "";
      target.style.setProperty(
        "--article-reveal-delay",
        `${Math.min(index * 26, 280)}ms`
      );
    });
  }

  function observeRevealTargets() {
    const targets = Array.from(document.querySelectorAll("[data-reveal]"));
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) {
            return;
          }

          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        });
      },
      {
        threshold: 0.12,
        rootMargin: "0px 0px -6% 0px",
      }
    );

    targets.forEach((target) => observer.observe(target));
  }

  function observeActiveHeadings(headings, links) {
    const linkMap = new Map();
    links.forEach((link) => {
      linkMap.set(link.getAttribute("href"), link);
    });

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const link = linkMap.get(`#${entry.target.id}`);
          if (!link) {
            return;
          }

          if (entry.isIntersecting) {
            links.forEach((item) => item.classList.remove("is-active"));
            link.classList.add("is-active");
          }
        });
      },
      {
        rootMargin: "-28% 0px -58% 0px",
        threshold: 0,
      }
    );

    headings.forEach((heading) => observer.observe(heading));
  }

  function bindProgress(progressNode) {
    const update = () => {
      const doc = document.documentElement;
      const total = doc.scrollHeight - window.innerHeight;
      const value = total > 0 ? window.scrollY / total : 0;
      doc.style.setProperty("--article-scroll-progress", String(value));

      if (progressNode) {
        progressNode.textContent = `${Math.round(value * 100)}% ئوقۇلدى`;
      }
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
  }

  function setupReaderPreferences() {
    const themeButtons = Array.from(
      document.querySelectorAll("[data-reader-theme-btn]")
    );
    const sizeValues = Array.from(
      document.querySelectorAll("[data-reader-size-value]")
    );
    const fontButtons = Array.from(
      document.querySelectorAll("[data-font-action]")
    );

    const initialTheme = getStoredValue(STORAGE_KEYS.theme) || detectInitialTheme();
    const initialScale = clampFontScale(
      Number.parseFloat(getStoredValue(STORAGE_KEYS.fontScale) || "") || 1.1
    );

    applyTheme(initialTheme, themeButtons);
    applyFontScale(initialScale, sizeValues);

    themeButtons.forEach((button) => {
      button.addEventListener("click", () => {
        const theme = button.getAttribute("data-reader-theme-btn");
        if (!theme) {
          return;
        }

        applyTheme(theme, themeButtons);
        setStoredValue(STORAGE_KEYS.theme, theme);
        showToast(theme === "dark" ? "Dark mode ئېچىلدى" : "Light mode ئېچىلدى");
      });
    });

    fontButtons.forEach((button) => {
      button.addEventListener("click", () => {
        const direction =
          button.getAttribute("data-font-action") === "increase" ? 0.08 : -0.08;
        const nextScale = clampFontScale(getCurrentFontScale() + direction);

        applyFontScale(nextScale, sizeValues);
        setStoredValue(STORAGE_KEYS.fontScale, String(nextScale));
        showToast(
          direction > 0 ? "تېكىست چوڭايتىلدى" : "تېكىست كىچىكلىتىلدى"
        );
      });
    });
  }

  function setupShareActions() {
    const shareButtons = Array.from(document.querySelectorAll("[data-share-mode]"));

    shareButtons.forEach((button) => {
      button.addEventListener("click", async () => {
        const mode = button.getAttribute("data-share-mode");

        if (mode === "article") {
          await sharePayload(buildFullSharePayload(), "ماقالە ھەمبەھىرلەندى");
          return;
        }

        await sharePayload(buildPartialSharePayload(), "بۆلەك ھەمبەھىرلەندى");
      });
    });
  }

  function enablePointerGlow(root) {
    if (!window.matchMedia("(pointer: fine)").matches) {
      return;
    }

    const cards = root.querySelectorAll(
      [
        ".info-card",
        ".model-card",
        ".safety-card",
        ".compare-card",
        ".cmp-card",
        ".pipe-card",
        ".wide-card",
        ".concept-card",
        ".tl-card",
        ".timeline-item",
        ".timeline-event",
        ".highlight",
      ].join(",")
    );

    cards.forEach((card) => {
      card.addEventListener("pointermove", (event) => {
        const rect = card.getBoundingClientRect();
        const x = `${event.clientX - rect.left}px`;
        const y = `${event.clientY - rect.top}px`;
        card.style.setProperty("--article-pointer-x", x);
        card.style.setProperty("--article-pointer-y", y);
      });
    });
  }

  function detectInitialTheme() {
    const backgroundColor = getComputedStyle(document.body).backgroundColor;
    const matches = backgroundColor.match(/\d+/g);

    if (!matches || matches.length < 3) {
      return "light";
    }

    const [red, green, blue] = matches.slice(0, 3).map(Number);
    const brightness = (red * 299 + green * 587 + blue * 114) / 1000;

    return brightness < 140 ? "dark" : "light";
  }

  function applyTheme(theme, buttons) {
    document.body.dataset.readerTheme = theme;

    buttons.forEach((button) => {
      button.classList.toggle(
        "is-active",
        button.getAttribute("data-reader-theme-btn") === theme
      );
    });
  }

  function applyFontScale(scale, sizeValues) {
    document.body.style.setProperty("--reader-font-scale", String(scale));

    sizeValues.forEach((sizeValue) => {
      sizeValue.textContent = `${Math.round(scale * 100)}%`;
    });
  }

  function getCurrentFontScale() {
    const value = Number.parseFloat(
      getComputedStyle(document.body).getPropertyValue("--reader-font-scale")
    );

    return Number.isFinite(value) ? value : 1.1;
  }

  function clampFontScale(scale) {
    return Math.min(1.34, Math.max(0.92, Number(scale.toFixed(2))));
  }

  function buildFullSharePayload() {
    return `${getArticleTitle()}\n${buildShareUrl()}\n\nwww.idirak.com`;
  }

  function buildPartialSharePayload() {
    const selectedText = window.getSelection()?.toString().trim();
    const activeLink = document.querySelector(".article-toc a.is-active");
    const activeHash = activeLink?.getAttribute("href") || "";

    if (selectedText) {
      return `${selectedText}\n${buildShareUrl(activeHash)}\n\nwww.idirak.com`;
    }

    if (activeLink?.textContent?.trim()) {
      return `${activeLink.textContent.trim()}\n${buildShareUrl(activeHash)}\n\nwww.idirak.com`;
    }

    return buildFullSharePayload();
  }

  function buildShareUrl(hash) {
    const cleanHash = hash || "";
    return `${PUBLISH_DOMAIN}${location.pathname}${cleanHash}`;
  }

  function getArticleTitle() {
    return (
      document.querySelector(".hero h1")?.textContent?.trim() ||
      document.title.replace(/\s*\|.*$/, "").trim()
    );
  }

  async function sharePayload(payload, successMessage) {
    const shareData = { text: payload };

    if (navigator.share) {
      try {
        await navigator.share(shareData);
        showToast(successMessage);
        return;
      } catch (error) {
        if (error && error.name === "AbortError") {
          return;
        }
      }
    }

    await copyText(payload);
    showToast("مەزمۇن كۆچۈرۈلدى");
  }

  async function copyText(value) {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(value);
      return;
    }

    const textarea = document.createElement("textarea");
    textarea.value = value;
    textarea.setAttribute("readonly", "true");
    textarea.style.position = "fixed";
    textarea.style.opacity = "0";
    document.body.appendChild(textarea);
    textarea.select();
    document.execCommand("copy");
    textarea.remove();
  }

  function showToast(message) {
    const toast = document.querySelector(".article-toast");
    if (!toast) {
      return;
    }

    toast.textContent = message;
    toast.classList.add("is-visible");
    window.clearTimeout(showToast.timeoutId);
    showToast.timeoutId = window.setTimeout(() => {
      toast.classList.remove("is-visible");
    }, 2200);
  }

  function getStoredValue(key) {
    try {
      return window.localStorage.getItem(key);
    } catch {
      return null;
    }
  }

  function setStoredValue(key, value) {
    try {
      window.localStorage.setItem(key, value);
    } catch {}
  }

  showToast.timeoutId = 0;

  function getWordCount(text) {
    return text
      .replace(/\s+/g, " ")
      .trim()
      .split(" ")
      .filter(Boolean).length;
  }

  function escapeHtml(value) {
    return value.replace(/[&<>"']/g, (char) => {
      switch (char) {
        case "&":
          return "&amp;";
        case "<":
          return "&lt;";
        case ">":
          return "&gt;";
        case '"':
          return "&quot;";
        case "'":
          return "&#39;";
        default:
          return char;
      }
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init, { once: true });
  } else {
    init();
  }
})();
