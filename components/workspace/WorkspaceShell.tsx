"use client";

import {
  ArrowUpRight,
  Bot,
  BookOpen,
  CheckCircle2,
  Clock3,
  FileAudio,
  FileImage,
  FileText,
  Globe2,
  History,
  Languages,
  Network,
  Search,
  ShieldCheck,
  Sparkles,
  Star,
  Upload,
  Volume2,
  Workflow,
  X,
} from "lucide-react";
import { ChangeEvent, DragEvent, useEffect, useMemo, useRef, useState } from "react";
import { useLanguage } from "@/lib/i18n/context";
import { Tool, tools } from "@/lib/constants";
import styles from "./WorkspaceShell.module.css";

const FAVORITES_KEY = "idirak-workspace-favorites-v1";
const RECENTS_KEY = "idirak-workspace-recents-v1";
const QUICK_TOOL_IDS = [28, 27, 68, 50, 31];

const copy = {
  uy: {
    eyebrow: "IDIRAK WORKSPACE · V1",
    title: "ھەر بىر ئىدراك ۋەزىپىسىنى بىر جايدىن باشلاڭ.",
    description:
      "پاراڭ، تەرجىمە، OCR، ئاۋاز ۋە ئۆگىنىش قوراللىرىنى بىر ئەقلىي خىزمەت بوشلۇقىدىن تېپىپ، تەشكىللەپ ۋە قوزغىتىڭ.",
    private: "شەخسىي تاللاشلىرىڭىز مۇشۇ ئۈسكۈنىدىلا ساقلىنىدۇ",
    searchPlaceholder: "قورال ياكى قىلىدىغان ئىشىڭىزنى ئىزدەڭ...",
    searchLabel: "ئىدراك قوراللىرىدىن ئىزدەش",
    tools: "قورال",
    quick: "تېز باشلاش",
    quickDescription: "ئەڭ كۆپ ئىشلىتىلىدىغان ئىدراك ئىقتىدارلىرى",
    workflows: "ئەقلىي ئىش ئېقىملىرى",
    workflowsDescription: "بىر نەتىجىگە يېتىش ئۈچۈن ماس قوراللارنى تەرتىپ بىلەن ئىشلىتىڭ.",
    start: "باشلاش",
    opensFirst: "بىرىنچى قورالنى ئاچىدۇ",
    allTools: "قورال مەركىزى",
    allToolsDescription: "قورال نامى، تۈر ياكى مەقسەت بويىچە تېپىڭ.",
    all: "ھەممىسى",
    results: "نەتىجە",
    noResults: "ماس قورال تېپىلمىدى. باشقا سۆز بىلەن ئىزدەپ بېقىڭ.",
    favorites: "ساقلانغان قوراللار",
    favoritesEmpty: "قورال كارتىسىدىكى يۇلتۇزنى بېسىپ بۇ يەرگە ساقلاڭ.",
    recent: "يېقىندا ئېچىلغان",
    recentEmpty: "سىز ئاچقان قوراللار بۇ يەردە كۆرۈنىدۇ.",
    fileTitle: "يەرلىك ھۆججەت تەييارلاش",
    fileDescription:
      "رەسىم، ئاۋاز ياكى ھۆججەتنى تاللاڭ؛ Workspace ماس كېلىدىغان ئىدراك قوراللىرىنى كۆرسىتىدۇ.",
    drop: "ھۆججەتنى بۇ يەرگە تاشلاڭ",
    browse: "ياكى ئۈسكۈنىدىن تاللاڭ",
    localOnly: "ھۆججەت بۇ بەتتە يۈكلەنمەيدۇ ۋە ئۈسكۈنىڭىزدىن چىقمايدۇ.",
    ready: "تەييار",
    useWith: "بۇ قورال بىلەن ئىشلىتىڭ",
    clear: "ھۆججەتنى ئۆچۈرۈش",
    navOverview: "باش بەت",
    navQuick: "تېز قوراللار",
    navFlows: "ئىش ئېقىملىرى",
    navFiles: "ھۆججەت",
    navLibrary: "قورال ئامبىرى",
    open: "قورالنى ئېچىش",
    favoriteAdd: "ساقلاش",
    favoriteRemove: "ساقلانغاندىن چىقىرىش",
    step: "قەدەم",
    v1Note:
      "V1 ھۆججەتنى قوراللار ئارىسىدا ئاپتوماتىك يۆتكىمەيدۇ؛ ھەر بىر قورال يېڭى بەتكۈچتە ئېچىلىدۇ.",
    imageFlow: "رەسىمدىن تەرجىمە",
    imageFlowText: "رەسىمدىكى تېكىستنى تونۇپ، ئاندىن تەرجىمە قىلىڭ.",
    voiceFlow: "ئاۋازدىن خۇلاسە",
    voiceFlowText: "ئۇيغۇرچە ئاۋازنى تېكىستقا ئايلاندۇرۇپ، AI بىلەن خۇلاسىلەڭ.",
    articleFlow: "ماقالىدىن سۆزلۈك",
    articleFlowText: "مەزمۇننى ئىزدەپ، يېڭى سۆزلەرنى سۆزلۈكتىن تەكشۈرۈڭ.",
    speechFlow: "تېكىستتىن ئاۋاز",
    speechFlowText: "ئۇيغۇرچە تېكىستنى تەبىئىي ئاۋازغا ئايلاندۇرۇڭ.",
    knowledgeFlow: "ھۆججەتتىن بىلىم",
    knowledgeFlowText: "PDF ياكى رەسىمدىن تېكىست چىقىرىپ، ئىدراكتىن ئىزدەڭ.",
    local: "يەرلىك",
    bilingual: "ئىككى تىللىق",
    connected: "ئۇلانغان باشلىنىش نۇقتىسى",
  },
  en: {
    eyebrow: "IDIRAK WORKSPACE · V1",
    title: "Start every Idirak task from one place.",
    description:
      "Find, organize, and launch chat, translation, OCR, speech, and learning tools from one intelligent workspace.",
    private: "Your personal choices stay on this device",
    searchPlaceholder: "Search a tool or describe what you want to do...",
    searchLabel: "Search Idirak tools",
    tools: "tools",
    quick: "Quick launch",
    quickDescription: "The most useful Idirak capabilities, ready in one tap",
    workflows: "Smart workflows",
    workflowsDescription: "Use the right tools in sequence to reach a finished result.",
    start: "Start workflow",
    opensFirst: "Opens the first tool",
    allTools: "Tool command center",
    allToolsDescription: "Find a tool by name, category, or goal.",
    all: "All",
    results: "results",
    noResults: "No matching tool found. Try a different phrase.",
    favorites: "Saved tools",
    favoritesEmpty: "Select the star on any tool card to keep it here.",
    recent: "Recently opened",
    recentEmpty: "Tools you launch will appear here.",
    fileTitle: "Local file staging",
    fileDescription:
      "Choose an image, audio file, or document and Workspace will suggest compatible Idirak tools.",
    drop: "Drop a file here",
    browse: "or choose one from your device",
    localOnly: "Nothing is uploaded from this page or leaves your device.",
    ready: "Ready",
    useWith: "Use with",
    clear: "Clear file",
    navOverview: "Overview",
    navQuick: "Quick tools",
    navFlows: "Workflows",
    navFiles: "File staging",
    navLibrary: "Tool library",
    open: "Open tool",
    favoriteAdd: "Save tool",
    favoriteRemove: "Remove saved tool",
    step: "Step",
    v1Note:
      "V1 does not move files between tools automatically; each tool opens in a new tab.",
    imageFlow: "Image to translation",
    imageFlowText: "Recognize text in an image, then translate it.",
    voiceFlow: "Voice to summary",
    voiceFlowText: "Transcribe Uyghur speech, then summarize it with AI.",
    articleFlow: "Article to vocabulary",
    articleFlowText: "Explore content, then check unfamiliar words in the dictionary.",
    speechFlow: "Text to speech",
    speechFlowText: "Turn Uyghur text into natural-sounding audio.",
    knowledgeFlow: "Document to knowledge",
    knowledgeFlowText: "Extract text from a PDF or image, then search Idirak knowledge.",
    local: "Local-first",
    bilingual: "Bilingual",
    connected: "connected starting points",
  },
} as const;

const workflowDefinitions = [
  { id: "image", icon: FileImage, title: "imageFlow", description: "imageFlowText", toolIds: [68, 27] },
  { id: "voice", icon: FileAudio, title: "voiceFlow", description: "voiceFlowText", toolIds: [50, 28] },
  { id: "article", icon: BookOpen, title: "articleFlow", description: "articleFlowText", toolIds: [12, 36] },
  { id: "speech", icon: Volume2, title: "speechFlow", description: "speechFlowText", toolIds: [52] },
  { id: "knowledge", icon: FileText, title: "knowledgeFlow", description: "knowledgeFlowText", toolIds: [68, 12] },
] as const;

const navItems = [
  { href: "#workspace-overview", icon: Sparkles, label: "navOverview" },
  { href: "#workspace-quick", icon: Bot, label: "navQuick" },
  { href: "#workspace-workflows", icon: Workflow, label: "navFlows" },
  { href: "#workspace-files", icon: Upload, label: "navFiles" },
  { href: "#workspace-library", icon: Globe2, label: "navLibrary" },
] as const;

function readStoredIds(key: string) {
  try {
    const parsed = JSON.parse(window.localStorage.getItem(key) ?? "[]");
    return Array.isArray(parsed)
      ? parsed.filter((value): value is number => typeof value === "number")
      : [];
  } catch {
    return [];
  }
}

function formatBytes(bytes: number) {
  if (bytes === 0) return "0 B";
  const units = ["B", "KB", "MB", "GB"];
  const index = Math.min(Math.floor(Math.log(bytes) / Math.log(1024)), units.length - 1);
  return `${(bytes / 1024 ** index).toFixed(index === 0 ? 0 : 1)} ${units[index]}`;
}

function compactTools(ids: readonly number[]) {
  return ids
    .map((id) => tools.find((tool) => tool.id === id))
    .filter((tool): tool is Tool => Boolean(tool));
}

export default function WorkspaceShell() {
  const { language, dir } = useLanguage();
  const content = copy[language];
  const inputRef = useRef<HTMLInputElement>(null);
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("all");
  const [favorites, setFavorites] = useState<number[]>([]);
  const [recents, setRecents] = useState<number[]>([]);
  const [stagedFile, setStagedFile] = useState<File | null>(null);
  const [dragging, setDragging] = useState(false);

  useEffect(() => {
    setFavorites(readStoredIds(FAVORITES_KEY));
    setRecents(readStoredIds(RECENTS_KEY));
  }, []);

  useEffect(() => {
    const focusSearch = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      const isEditing =
        target?.matches("input, textarea, select, [contenteditable='true']") ?? false;
      if (event.key === "/" && !isEditing) {
        event.preventDefault();
        document.getElementById("workspace-search")?.focus();
      }
    };
    window.addEventListener("keydown", focusSearch);
    return () => window.removeEventListener("keydown", focusSearch);
  }, []);

  const quickTools = useMemo(() => compactTools(QUICK_TOOL_IDS), []);
  const favoriteTools = useMemo(() => compactTools(favorites), [favorites]);
  const recentTools = useMemo(() => compactTools(recents), [recents]);
  const categories = useMemo(() => {
    const unique = new Map<string, { uy: string; en: string }>();
    tools.forEach((tool) => unique.set(tool.category.key, tool.category.label));
    return Array.from(unique.entries()).slice(0, 10);
  }, []);

  const filteredTools = useMemo(() => {
    const normalized = query.trim().toLocaleLowerCase();
    return tools.filter((tool) => {
      if (category !== "all" && tool.category.key !== category) return false;
      if (!normalized) return QUICK_TOOL_IDS.includes(tool.id) || tool.isNew;
      return [
        tool.name.uy,
        tool.name.en,
        tool.description.uy,
        tool.description.en,
        tool.category.label.uy,
        tool.category.label.en,
      ]
        .join(" ")
        .toLocaleLowerCase()
        .includes(normalized);
    });
  }, [category, query]);

  const suggestions = useMemo(() => {
    if (!stagedFile) return [];
    if (stagedFile.type.startsWith("image/")) return compactTools([68, 49, 27]);
    if (stagedFile.type.startsWith("audio/") || stagedFile.type.startsWith("video/")) {
      return compactTools([50, 51, 52]);
    }
    return compactTools([68, 12, 61]);
  }, [stagedFile]);

  const rememberOpen = (toolId: number) => {
    setRecents((current) => {
      const next = [toolId, ...current.filter((id) => id !== toolId)].slice(0, 8);
      window.localStorage.setItem(RECENTS_KEY, JSON.stringify(next));
      return next;
    });
  };

  const toggleFavorite = (toolId: number) => {
    setFavorites((current) => {
      const next = current.includes(toolId)
        ? current.filter((id) => id !== toolId)
        : [toolId, ...current];
      window.localStorage.setItem(FAVORITES_KEY, JSON.stringify(next));
      return next;
    });
  };

  const stageFile = (file?: File) => {
    if (file) setStagedFile(file);
    setDragging(false);
  };

  const onFileChange = (event: ChangeEvent<HTMLInputElement>) => {
    stageFile(event.target.files?.[0]);
  };

  const onDrop = (event: DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    stageFile(event.dataTransfer.files?.[0]);
  };

  const ToolCard = ({ tool, compact = false }: { tool: Tool; compact?: boolean }) => {
    const Icon = tool.icon;
    const saved = favorites.includes(tool.id);
    return (
      <article className={`${styles.toolCard} ${compact ? styles.toolCardCompact : ""}`}>
        <div className={styles.toolCardTop}>
          <span className={styles.toolIcon}><Icon aria-hidden="true" /></span>
          <button
            type="button"
            className={`${styles.favoriteButton} ${saved ? styles.favoriteButtonActive : ""}`}
            onClick={() => toggleFavorite(tool.id)}
            aria-pressed={saved}
            aria-label={saved ? content.favoriteRemove : content.favoriteAdd}
          >
            <Star aria-hidden="true" />
          </button>
        </div>
        <div className={styles.toolCardBody}>
          <span className={styles.category}>{tool.category.label[language]}</span>
          <h3>{tool.name[language]}</h3>
          {!compact && <p>{tool.description[language]}</p>}
        </div>
        <a
          href={tool.url}
          target="_blank"
          rel="noopener noreferrer"
          className={styles.toolLink}
          onClick={() => rememberOpen(tool.id)}
        >
          <span>{content.open}</span>
          <ArrowUpRight aria-hidden="true" />
        </a>
      </article>
    );
  };

  return (
    <div className={styles.workspace} dir={dir}>
      <div aria-hidden="true" className={styles.auroraOne} />
      <div aria-hidden="true" className={styles.auroraTwo} />
      <div aria-hidden="true" className={styles.pattern} />

      <div className="container relative z-[1] pb-24 pt-28 sm:pt-32 lg:pb-32">
        <div className={styles.workspaceGrid}>
          <aside className={styles.sidebar} aria-label={language === "uy" ? "خىزمەت بوشلۇقى" : "Workspace navigation"}>
            <div className={styles.sidebarBrand}>
              <span className={styles.brandMark}><Network aria-hidden="true" /></span>
              <span>
                <strong>Workspace</strong>
                <small>Idirak OS · V1</small>
              </span>
            </div>
            <nav className={styles.sidebarNav}>
              {navItems.map((item) => {
                const Icon = item.icon;
                return (
                  <a key={item.href} href={item.href}>
                    <Icon aria-hidden="true" />
                    <span>{content[item.label]}</span>
                  </a>
                );
              })}
            </nav>
            <div className={styles.sidebarStatus}>
              <span><ShieldCheck aria-hidden="true" />{content.local}</span>
              <p>{content.private}</p>
            </div>
          </aside>

          <div className={styles.mainColumn}>
            <section id="workspace-overview" className={styles.hero}>
              <div className={styles.eyebrow}><span />{content.eyebrow}</div>
              <h1>{content.title}</h1>
              <p className={styles.heroCopy}>{content.description}</p>

              <div className={styles.commandBar}>
                <Search aria-hidden="true" />
                <label className="sr-only" htmlFor="workspace-search">{content.searchLabel}</label>
                <input
                  id="workspace-search"
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  placeholder={content.searchPlaceholder}
                  autoComplete="off"
                />
                {query && (
                  <button type="button" onClick={() => setQuery("")} aria-label="Clear search"><X aria-hidden="true" /></button>
                )}
                <kbd>/</kbd>
              </div>

              <div className={styles.heroMeta}>
                <span><Network aria-hidden="true" /><strong>{tools.length}</strong> {content.connected}</span>
                <span><Languages aria-hidden="true" />{content.bilingual}</span>
                <span><ShieldCheck aria-hidden="true" />{content.local}</span>
              </div>
            </section>

            <section id="workspace-quick" className={styles.section}>
              <div className={styles.sectionHeading}>
                <div><span className={styles.kicker}>01 · LAUNCH</span><h2>{content.quick}</h2><p>{content.quickDescription}</p></div>
                <span className={styles.liveBadge}><span />LIVE</span>
              </div>
              <div className={styles.quickGrid}>
                {quickTools.map((tool, index) => (
                  <div key={tool.id} className={styles.quickCell} style={{ "--delay": `${index * 120}ms` } as React.CSSProperties}>
                    <ToolCard tool={tool} />
                  </div>
                ))}
              </div>
            </section>

            <section id="workspace-workflows" className={styles.section}>
              <div className={styles.sectionHeading}>
                <div><span className={styles.kicker}>02 · ORCHESTRATE</span><h2>{content.workflows}</h2><p>{content.workflowsDescription}</p></div>
              </div>
              <div className={styles.workflowGrid}>
                {workflowDefinitions.map((workflow) => {
                  const Icon = workflow.icon;
                  const workflowTools = compactTools(workflow.toolIds);
                  const firstTool = workflowTools[0];
                  return (
                    <article key={workflow.id} className={styles.workflowCard}>
                      <div className={styles.workflowHeader}>
                        <span className={styles.workflowIcon}><Icon aria-hidden="true" /></span>
                        <span className={styles.workflowCount}>{workflowTools.length} {workflowTools.length === 1 ? content.step : content.tools}</span>
                      </div>
                      <h3>{content[workflow.title]}</h3>
                      <p>{content[workflow.description]}</p>
                      <ol className={styles.flowSteps}>
                        {workflowTools.map((tool, index) => {
                          const ToolIcon = tool.icon;
                          return (
                            <li key={tool.id}>
                              <span>{String(index + 1).padStart(2, "0")}</span>
                              <ToolIcon aria-hidden="true" />
                              <strong>{tool.name[language]}</strong>
                              {index < workflowTools.length - 1 && <i aria-hidden="true" />}
                            </li>
                          );
                        })}
                      </ol>
                      {firstTool && (
                        <a href={firstTool.url} target="_blank" rel="noopener noreferrer" onClick={() => rememberOpen(firstTool.id)} className={styles.workflowLink}>
                          <span><strong>{content.start}</strong><small>{content.opensFirst}</small></span>
                          <ArrowUpRight aria-hidden="true" />
                        </a>
                      )}
                    </article>
                  );
                })}
              </div>
              <p className={styles.v1Note}><CheckCircle2 aria-hidden="true" />{content.v1Note}</p>
            </section>

            <section id="workspace-files" className={styles.section}>
              <div className={styles.sectionHeading}>
                <div><span className={styles.kicker}>03 · PREPARE</span><h2>{content.fileTitle}</h2><p>{content.fileDescription}</p></div>
              </div>
              <div className={styles.filePanel}>
                <input ref={inputRef} type="file" className="sr-only" onChange={onFileChange} accept="image/*,audio/*,video/*,.pdf,.txt,.doc,.docx" />
                <div
                  className={`${styles.dropZone} ${dragging ? styles.dropZoneActive : ""} ${stagedFile ? styles.dropZoneReady : ""}`}
                  onDragEnter={(event) => { event.preventDefault(); setDragging(true); }}
                  onDragOver={(event) => event.preventDefault()}
                  onDragLeave={(event) => { if (event.currentTarget === event.target) setDragging(false); }}
                  onDrop={onDrop}
                >
                  {stagedFile ? (
                    <>
                      <span className={styles.fileReadyIcon}><CheckCircle2 aria-hidden="true" /></span>
                      <div className={styles.fileInfo}>
                        <span>{content.ready}</span>
                        <strong>{stagedFile.name}</strong>
                        <small>{stagedFile.type || "File"} · {formatBytes(stagedFile.size)}</small>
                      </div>
                      <button type="button" onClick={() => { setStagedFile(null); if (inputRef.current) inputRef.current.value = ""; }} aria-label={content.clear}><X aria-hidden="true" /></button>
                    </>
                  ) : (
                    <>
                      <span className={styles.uploadIcon}><Upload aria-hidden="true" /></span>
                      <div><strong>{content.drop}</strong><button type="button" onClick={() => inputRef.current?.click()}>{content.browse}</button></div>
                    </>
                  )}
                </div>
                <div className={styles.fileSuggestions} aria-live="polite">
                  {stagedFile ? (
                    <>
                      <p>{content.useWith}</p>
                      <div>
                        {suggestions.map((tool) => {
                          const Icon = tool.icon;
                          return <a key={tool.id} href={tool.url} target="_blank" rel="noopener noreferrer" onClick={() => rememberOpen(tool.id)}><Icon aria-hidden="true" /><span>{tool.name[language]}</span><ArrowUpRight aria-hidden="true" /></a>;
                        })}
                      </div>
                    </>
                  ) : (
                    <p><ShieldCheck aria-hidden="true" />{content.localOnly}</p>
                  )}
                </div>
              </div>
            </section>

            <section id="workspace-library" className={styles.section}>
              <div className={styles.sectionHeading}>
                <div><span className={styles.kicker}>04 · DISCOVER</span><h2>{content.allTools}</h2><p>{content.allToolsDescription}</p></div>
                <span className={styles.resultCount}>{filteredTools.length} {content.results}</span>
              </div>
              <div className={styles.categoryScroller}>
                <button type="button" className={category === "all" ? styles.categoryActive : ""} onClick={() => setCategory("all")}>{content.all}</button>
                {categories.map(([key, label]) => <button type="button" key={key} className={category === key ? styles.categoryActive : ""} onClick={() => setCategory(key)}>{label[language]}</button>)}
              </div>
              {filteredTools.length > 0 ? (
                <div className={styles.libraryGrid}>{filteredTools.slice(0, 12).map((tool) => <ToolCard key={tool.id} tool={tool} compact />)}</div>
              ) : (
                <div className={styles.emptyState}><Search aria-hidden="true" /><p>{content.noResults}</p></div>
              )}
            </section>

            <section className={styles.personalGrid} aria-label={language === "uy" ? "شەخسىي قوراللار" : "Personal tools"}>
              <div className={styles.personalPanel}>
                <div className={styles.personalHeading}><span><Star aria-hidden="true" /></span><div><h2>{content.favorites}</h2><small>{favoriteTools.length}</small></div></div>
                {favoriteTools.length ? <div className={styles.personalTools}>{favoriteTools.slice(0, 4).map((tool) => <ToolCard key={tool.id} tool={tool} compact />)}</div> : <p className={styles.personalEmpty}>{content.favoritesEmpty}</p>}
              </div>
              <div className={styles.personalPanel}>
                <div className={styles.personalHeading}><span><History aria-hidden="true" /></span><div><h2>{content.recent}</h2><small>{recentTools.length}</small></div></div>
                {recentTools.length ? <div className={styles.personalTools}>{recentTools.slice(0, 4).map((tool) => <ToolCard key={tool.id} tool={tool} compact />)}</div> : <p className={styles.personalEmpty}><Clock3 aria-hidden="true" />{content.recentEmpty}</p>}
              </div>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}
