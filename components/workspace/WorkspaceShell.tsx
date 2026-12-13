"use client";

import {
  ArrowDown, BookOpen, CheckCircle2, ChevronDown, FileAudio, FileImage,
  FileText, Globe2, Grid2x2, History, Layers3, Search, ShieldCheck, Sparkles,
  Upload, Volume2, Workflow, X,
} from "lucide-react";
import { ArrowUpRight, Star } from "@/components/ui/SpriteIcon";
import { ChangeEvent, DragEvent, useEffect, useMemo, useRef, useState } from "react";
import { useLanguage } from "@/lib/i18n/context";
import { Tool, tools } from "@/lib/constants";
import { FAVORITES_KEY, recentToolsSnapshot, recordToolOpen, WORKSPACE_CHANGE, filterWorkspaceTools, getWorkspaceCategories, readWorkspaceIds, writeWorkspaceIds } from "@/lib/workspace";
import TextToAwaz from "./TextToAwaz";
import styles from "./WorkspaceShell.module.css";

const QUICK_TOOL_IDS = [68, 27, 52, 50, 85, 31];
const PAGE_SIZE = 12;

const copy = {
  uy: {
    browseTools: "قوراللارنى كۆرۈش",
    savedOnly: "ساقلانغانلار",
    clearSearch: "ئىزدەشنى تازىلاش",
    viewResults: "بارلىق نەتىجىلەرنى كۆرۈش",
    showMore: "تېخىمۇ كۆپ قورال كۆرسىتىش",
    categoryLabel: "تۈر تاللاش",
    reset: "سۈزگۈچلەرنى تازىلاش",
    collection: "سىزنىڭ قوراللىرىڭىز",
    collectionHint: "ئىشلىرىڭىزنى داۋاملاشتۇرۇڭ.",
    personalEmptyTitle: "ياقتۇرغان قوراللىرىڭىز مۇشۇ يەردە.",
    fileNext: "قورالنى ئېچىپ، ھۆججەتنى تاللاڭ ياكى تېكىستنى شۇ يەرگە چاپلاڭ.",
    fileUnsupported: "بۇ ھۆججەت تۈرىگە ھازىرچە تەۋسىيە يوق. قورال ئامبىرىدىن ئىزدەپ بېقىڭ.",
    creativeKit: "ئىدىيەدىن نەتىجىگە",
    tryLabel: "سىناپ بېقىڭ",
    eyebrow: "IDIRAK WORKSPACE",
    title: "ئىجادىيىتىڭىز ئۈچۈن بىر بوشلۇق.",
    description:
      "تۇنجى سۆزدىن يېڭى ئىدىيەگىچە. قوراللىرىڭىزنى تېپىڭ، ياقتۇرغانلىرىڭىزنى ساقلاڭ ۋە ئۇيغۇرچە تېخىمۇ كۆپ ئىجاد قىلىڭ.",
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
    fileTitle: "ھۆججەت بىلەن باشلاڭ",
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
    steps: "قەدەم",
    v1Note:
      "ھەر بىر قەدەم يېڭى بەتكۈچتە ئېچىلىدۇ. نەتىجىڭىزنى كېيىنكى قورالغا ئۆزىڭىز يۆتكەڭ.",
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
    browseTools: "Browse all tools",
    savedOnly: "Saved only",
    clearSearch: "Clear search",
    viewResults: "View all results",
    showMore: "Show more tools",
    categoryLabel: "Choose a category",
    reset: "Reset filters",
    collection: "Your corner",
    collectionHint: "Pick up where you left off.",
    personalEmptyTitle: "Keep your favorites close.",
    fileNext: "Open a tool, then add your file or paste its text there.",
    fileUnsupported: "No suggestions for this file type yet. Explore the tool library instead.",
    creativeKit: "From idea to possibility",
    tryLabel: "Try",
    eyebrow: "IDIRAK WORKSPACE",
    title: "Your space to create.",
    description:
      "From the first word to the next big idea. Find your tools, keep your favorites close, and make more in Uyghur.",
    private: "Your personal choices stay on this device",
    searchPlaceholder: "Search tools, tasks, or categories…",
    searchLabel: "Search Idirak tools",
    tools: "tools",
    quick: "Quick launch",
    quickDescription: "Your everyday tools, one click away.",
    workflows: "A little help getting there",
    workflowsDescription: "Use the right tools in sequence to reach a finished result.",
    start: "Open first tool",
    opensFirst: "Opens the first tool",
    allTools: "Explore your toolkit",
    allToolsDescription: "Find a tool by name, category, or goal.",
    all: "All",
    results: "results",
    noResults: "No matching tool found. Try a different phrase.",
    favorites: "Saved tools",
    favoritesEmpty: "Select the star on any tool card to keep it here.",
    recent: "Recently opened",
    recentEmpty: "Tools you launch will appear here.",
    fileTitle: "Start with a file",
    fileDescription:
      "Choose a file to find a useful starting point for your next task.",
    drop: "Drop a file here",
    browse: "or choose one from your device",
    localOnly: "Nothing is uploaded from this page or leaves your device.",
    ready: "Ready",
    useWith: "Use with",
    clear: "Clear file",
    navOverview: "Overview",
    navQuick: "Quick tools",
    navFlows: "Workflows",
    navFiles: "Files",
    navLibrary: "Tool library",
    open: "Open tool",
    favoriteAdd: "Save tool",
    favoriteRemove: "Remove saved tool",
    step: "step",
    steps: "steps",
    v1Note:
      "Open each step in a new tab and bring your result to the next tool.",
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
    connected: "tools to explore",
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
  { href: "#workspace-quick", icon: Grid2x2, label: "navQuick" },
  { href: "#workspace-workflows", icon: Workflow, label: "navFlows" },
  { href: "#workspace-files", icon: Upload, label: "navFiles" },
  { href: "#workspace-library", icon: Globe2, label: "navLibrary" },
] as const;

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

type ToolCardProps = {
  tool: Tool;
  language: "uy" | "en";
  saved: boolean;
  onSave: (id: number) => void;
  onOpen: (id: number) => void;
};

function ToolCard({ tool, language, saved, onSave, onOpen }: ToolCardProps) {
  const Icon = tool.icon;
  const content = copy[language];
  return (
    <article className={styles.toolCard} data-workspace-tool-id={tool.id}>
      <div className={styles.toolCardTop}>
        <span className={styles.toolIcon}><Icon aria-hidden="true" /></span>
        <button type="button" className={`${styles.favoriteButton} ${saved ? styles.favoriteButtonActive : ""}`}
          onClick={() => onSave(tool.id)} aria-pressed={saved}
          aria-label={`${saved ? content.favoriteRemove : content.favoriteAdd}: ${tool.name[language]}`}>
          <Star aria-hidden="true" />
        </button>
      </div>
      <div className={styles.toolCardBody}>
        <span className={styles.category}>{tool.category.label[language]}</span>
        <h3>{tool.name[language]}</h3>
        <p>{tool.description[language]}</p>
      </div>
      <a href={tool.url} target="_blank" rel="noopener noreferrer" className={styles.toolLink}
        aria-label={`${content.open}: ${tool.name[language]}`} onClick={() => onOpen(tool.id)}>
        <span>{content.open}</span><ArrowUpRight aria-hidden="true" />
      </a>
    </article>
  );
}

export default function WorkspaceShell() {
  const { language, dir } = useLanguage();
  const content = copy[language];
  const inputRef = useRef<HTMLInputElement>(null);
  const searchRef = useRef<HTMLInputElement>(null);
  const libraryRef = useRef<HTMLElement>(null);
  const savedFilterRef = useRef<HTMLButtonElement>(null);
  const savedCollectionRef = useRef<HTMLButtonElement>(null);
  const pendingToolFocusRef = useRef<number | null>(null);
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("all");
  const [savedOnly, setSavedOnly] = useState(false);
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
  const [favorites, setFavorites] = useState<number[]>([]);
  const [recents, setRecents] = useState<number[]>([]);
  const [collection, setCollection] = useState<"saved" | "recent">("saved");
  const [stagedFile, setStagedFile] = useState<File | null>(null);
  const [dragging, setDragging] = useState(false);
  const [activeSection, setActiveSection] = useState("#workspace-overview");

  useEffect(() => {
    const restoreRecents = () => setRecents(recentToolsSnapshot());
    const restore = () => {
      setFavorites(readWorkspaceIds(FAVORITES_KEY));
      restoreRecents();
    };
    restore();
    window.addEventListener("storage", restore);
    window.addEventListener(WORKSPACE_CHANGE, restoreRecents);
    return () => {
      window.removeEventListener("storage", restore);
      window.removeEventListener(WORKSPACE_CHANGE, restoreRecents);
    };
  }, []);

  useEffect(() => {
    const focusSearch = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      if (event.key === "/" && !event.metaKey && !event.ctrlKey && !event.altKey &&
        !target?.closest("input, textarea, select, [contenteditable]:not([contenteditable='false'])")) {
        event.preventDefault();
        searchRef.current?.focus();
      }
    };
    window.addEventListener("keydown", focusSearch);
    return () => window.removeEventListener("keydown", focusSearch);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      const visible = entries.filter((entry) => entry.isIntersecting)
        .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
      if (visible[0]) setActiveSection(`#${visible[0].target.id}`);
    }, { rootMargin: "-15% 0px -55% 0px", threshold: 0 });
    navItems.forEach(({ href }) => {
      const element = document.querySelector(href);
      if (element) observer.observe(element);
    });
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const toolId = pendingToolFocusRef.current;
    if (toolId === null) return;
    pendingToolFocusRef.current = null;
    libraryRef.current?.querySelector<HTMLAnchorElement>(`[data-workspace-tool-id="${toolId}"] a`)?.focus();
  }, [visibleCount]);

  const quickTools = useMemo(() => compactTools(QUICK_TOOL_IDS), []);
  const favoriteTools = useMemo(() => compactTools(favorites), [favorites]);
  const recentTools = useMemo(() => compactTools(recents), [recents]);
  const categories = useMemo(() => getWorkspaceCategories(tools), []);
  const searchMatches = useMemo(() => filterWorkspaceTools(tools, query), [query]);
  const filteredTools = useMemo(() => filterWorkspaceTools(tools, query, category, savedOnly ? favorites : undefined), [query, category, savedOnly, favorites]);
  const personalTools = collection === "saved" ? favoriteTools : recentTools;

  const suggestions = useMemo(() => {
    if (!stagedFile) return [];
    const extension = stagedFile.name.split(".").pop()?.toLowerCase();
    if (stagedFile.type.startsWith("image/") || ["jpg", "jpeg", "png", "webp", "heic"].includes(extension ?? "")) return compactTools([68, 49]);
    if (stagedFile.type.startsWith("audio/") || ["mp3", "wav", "m4a", "ogg"].includes(extension ?? "")) return compactTools([50, 51]);
    if (stagedFile.type === "application/pdf" || extension === "pdf") return compactTools([68]);
    if (["txt", "doc", "docx"].includes(extension ?? "")) return compactTools([85, 27, 52]);
    return [];
  }, [stagedFile]);

  const rememberOpen = (toolId: number) => {
    recordToolOpen(toolId);
  };
  const toggleFavorite = (toolId: number) => {
    const removing = favorites.includes(toolId);
    const next = removing ? favorites.filter((id) => id !== toolId) : [toolId, ...favorites];
    if (removing && savedOnly && libraryRef.current?.contains(document.activeElement)) {
      savedFilterRef.current?.focus();
    }
    setFavorites(next);
    writeWorkspaceIds(FAVORITES_KEY, next);
  };
  const showMoreTools = () => {
    pendingToolFocusRef.current = filteredTools[visibleCount]?.id ?? null;
    setVisibleCount((count) => count + PAGE_SIZE);
  };
  const updateQuery = (value: string) => { setQuery(value); setVisibleCount(PAGE_SIZE); };
  const showLibrary = () => {
    libraryRef.current?.scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth", block: "start" });
    libraryRef.current?.focus({ preventScroll: true });
  };
  const resetFilters = () => { updateQuery(""); setCategory("all"); setSavedOnly(false); };
  const stageFile = (file?: File) => { if (file) setStagedFile(file); setDragging(false); };
  const onFileChange = (event: ChangeEvent<HTMLInputElement>) => stageFile(event.target.files?.[0]);
  const onDrop = (event: DragEvent<HTMLDivElement>) => { event.preventDefault(); stageFile(event.dataTransfer.files?.[0]); };
  const card = (tool: Tool) => <ToolCard key={tool.id} tool={tool} language={language} saved={favorites.includes(tool.id)} onSave={toggleFavorite} onOpen={rememberOpen} />;

  return (
    <div className={styles.workspace} dir={dir}>
      <div className={styles.workspaceContainer}>
        <aside className={styles.sidebar} aria-label={language === "uy" ? "خىزمەت بوشلۇقى" : "Workspace navigation"}>
          <a href="#workspace-overview" className={styles.sidebarBrand}>
            <span className={styles.brandMark}><Layers3 aria-hidden="true" /></span>
            <span><strong>Workspace<span className={styles.brandDot}>.</span></strong><small>IDIRAK</small></span>
          </a>
          <nav className={styles.sidebarNav}>
            {navItems.map(({ href, icon: Icon, label }) => (
              <a key={href} href={href} aria-label={content[label]} aria-current={activeSection === href ? "location" : undefined} onClick={() => setActiveSection(href)}>
                <Icon aria-hidden="true" /><span>{content[label]}</span>
              </a>
            ))}
          </nav>
          <button className={styles.sidebarSaved} onClick={() => { resetFilters(); setSavedOnly(true); showLibrary(); }}>
            <Star aria-hidden="true" /><span>{content.favorites}</span><small>{favoriteTools.length}</small>
          </button>
          <div className={styles.sidebarStatus}><ShieldCheck aria-hidden="true" /><p>{content.private}</p></div>
        </aside>

        <div className={styles.mainColumn}>
          <section id="workspace-overview" className={styles.hero} aria-labelledby="workspace-title">
            <div className={styles.heroContent}>
              <span className={styles.eyebrow}><Sparkles aria-hidden="true" />{content.eyebrow}</span>
              <h1 id="workspace-title">{content.title}</h1>
              <p className={styles.heroCopy}>{content.description}</p>
              <div className={styles.heroActions}>
                <a href="#workspace-library" className="v2-primary-button" onClick={resetFilters}>{content.browseTools}<ArrowDown aria-hidden="true" /></a>
                <span><strong>{tools.length}</strong> {content.connected}</span>
              </div>
            </div>
            <div className={styles.heroArt}>
              <div aria-hidden="true" className={styles.artHalo} />
              <div className={styles.artStack}>
                {compactTools([68, 27, 52]).map((tool, index) => {
                  const Icon = tool.icon;
                  return <a key={tool.id} href={tool.url} target="_blank" rel="noopener noreferrer" onClick={() => rememberOpen(tool.id)} className={styles.artTile}>
                    <span className={styles.artNumber} aria-hidden="true">0{index + 1}</span><Icon aria-hidden="true" />
                    <span>{tool.name[language]}</span><ArrowUpRight aria-hidden="true" />
                  </a>;
                })}
              </div>
              <span className={styles.artCaption}><span />{content.creativeKit}</span>
            </div>
          </section>

          <div className={styles.searchArea}>
            <form className={styles.commandBar} role="search" onSubmit={(event) => { event.preventDefault(); setCategory("all"); setSavedOnly(false); showLibrary(); }}>
              <Search aria-hidden="true" /><label className="sr-only" htmlFor="workspace-search">{content.searchLabel}</label>
              <input ref={searchRef} id="workspace-search" value={query} onChange={(event) => updateQuery(event.target.value)} placeholder={content.searchPlaceholder} autoComplete="off" onKeyDown={(event) => { if (event.key === "Escape") updateQuery(""); }} />
              {query ? <button type="button" onClick={() => { updateQuery(""); searchRef.current?.focus(); }} aria-label={content.clearSearch}><X aria-hidden="true" /></button> : <kbd aria-hidden="true">/</kbd>}
            </form>
            {query.trim() ? <div className={styles.searchResults}>
              <p role="status">{searchMatches.length} {content.results}</p>
              {searchMatches.slice(0, 5).map((tool) => {
                const Icon = tool.icon;
                return <a key={tool.id} href={tool.url} target="_blank" rel="noopener noreferrer" onClick={() => rememberOpen(tool.id)}><span className={styles.resultIcon}><Icon aria-hidden="true" /></span><span><strong>{tool.name[language]}</strong><small>{tool.category.label[language]}</small></span><ArrowUpRight aria-hidden="true" /></a>;
              })}
              {!searchMatches.length && <p>{content.noResults}</p>}
              {searchMatches.length > 0 && <button onClick={() => { setCategory("all"); setSavedOnly(false); showLibrary(); }}>{content.viewResults}<ArrowDown aria-hidden="true" /></button>}
            </div> : <div className={styles.searchHints}><span>{content.tryLabel}</span>{["OCR", language === "uy" ? "تەرجىمە" : "Translation", language === "uy" ? "ئاۋاز" : "Speech"].map((hint) => <button key={hint} onClick={() => { updateQuery(hint); searchRef.current?.focus(); }}>{hint}<ArrowUpRight aria-hidden="true" /></button>)}</div>}
          </div>

          <div className={styles.dashboardGrid}>
            <section id="workspace-quick" className={styles.quickSection} aria-labelledby="quick-title">
              <div className={styles.sectionHeading}><div><span className={styles.kicker}>01 / {content.navQuick}</span><h2 id="quick-title">{content.quick}</h2><p>{content.quickDescription}</p></div></div>
              <div className={styles.quickGrid}>{quickTools.map(card)}</div>
            </section>
            <section className={styles.personalPanel} aria-labelledby="personal-title">
              <span className={styles.personalMark}><Star aria-hidden="true" /></span><h2 id="personal-title">{content.collection}</h2><p>{content.collectionHint}</p>
              <div className={styles.collectionSwitch}>
                <button ref={savedCollectionRef} aria-pressed={collection === "saved"} onClick={() => setCollection("saved")}><Star aria-hidden="true" />{content.favorites}<small>{favoriteTools.length}</small></button>
                <button aria-pressed={collection === "recent"} onClick={() => setCollection("recent")}><History aria-hidden="true" />{content.recent}<small>{recentTools.length}</small></button>
              </div>
              {personalTools.length ? <div className={styles.personalList}>{personalTools.map((tool) => {
                const Icon = tool.icon;
                return <div key={tool.id}><a href={tool.url} target="_blank" rel="noopener noreferrer" onClick={() => rememberOpen(tool.id)}><Icon aria-hidden="true" /><span>{tool.name[language]}</span><ArrowUpRight aria-hidden="true" /></a>{collection === "saved" && <button aria-label={`${content.favoriteRemove}: ${tool.name[language]}`} onClick={() => { toggleFavorite(tool.id); savedCollectionRef.current?.focus(); }}><X aria-hidden="true" /></button>}</div>;
              })}</div> : <div className={styles.personalEmpty}><div aria-hidden="true" className={styles.emptyArt}><FileText /><Star /><Volume2 /></div><strong>{collection === "saved" ? content.personalEmptyTitle : content.recent}</strong><p>{collection === "saved" ? content.favoritesEmpty : content.recentEmpty}</p></div>}
              <div className={styles.personalFooter}><ShieldCheck aria-hidden="true" />{content.private}</div>
            </section>
          </div>

          <section id="workspace-workflows" className={styles.section} aria-labelledby="workflows-title">
            <div className={styles.sectionHeading}><div><span className={styles.kicker}>02 / {content.navFlows}</span><h2 id="workflows-title">{content.workflows}</h2><p>{content.workflowsDescription}</p></div></div>
            <div className={styles.workflowGrid}>
              {workflowDefinitions.map((workflow) => {
                const Icon = workflow.icon;
                const workflowTools = compactTools(workflow.toolIds);
                return <article key={workflow.id} className={styles.workflowCard}>
                  <div className={styles.workflowHeader}><span className={styles.workflowIcon}><Icon aria-hidden="true" /></span><span>{workflowTools.length} {workflowTools.length === 1 ? content.step : content.steps}</span></div>
                  <h3>{content[workflow.title]}</h3><p>{content[workflow.description]}</p>
                  <ol className={styles.flowSteps}>{workflowTools.map((tool, index) => {
                    const ToolIcon = tool.icon;
                    return <li key={tool.id}><a href={tool.url} target="_blank" rel="noopener noreferrer" onClick={() => rememberOpen(tool.id)}><span className={styles.stepNumber} aria-hidden="true">{index + 1}</span><ToolIcon aria-hidden="true" /><strong>{tool.name[language]}</strong><ArrowUpRight aria-hidden="true" /></a></li>;
                  })}</ol>
                </article>;
              })}
            </div>
            <p className={styles.workflowNote}><ArrowUpRight aria-hidden="true" />{content.v1Note}</p>
          </section>

          <section id="workspace-files" className={styles.section} aria-labelledby="files-title">
            <div className={styles.sectionHeading}><div><span className={styles.kicker}>03 / {content.navFiles}</span><h2 id="files-title">{content.fileTitle}</h2><p>{content.fileDescription}</p></div></div>
            <div className={styles.filePanel}>
              <input ref={inputRef} type="file" className="sr-only" aria-label={content.browse} tabIndex={-1} onChange={onFileChange} accept="image/*,audio/*,.pdf,.txt,.doc,.docx" />
              <div className={`${styles.dropZone} ${dragging ? styles.dropZoneActive : ""}`} onDragEnter={(event) => { event.preventDefault(); setDragging(true); }} onDragOver={(event) => event.preventDefault()} onDragLeave={(event) => { if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setDragging(false); }} onDrop={onDrop}>
                {stagedFile ? <><span className={styles.uploadIcon}><CheckCircle2 aria-hidden="true" /></span><div className={styles.fileInfo}><small>{content.ready}</small><strong>{stagedFile.name}</strong><span dir="ltr">{formatBytes(stagedFile.size)}</span></div><button className={styles.clearFile} onClick={() => { setStagedFile(null); if (inputRef.current) inputRef.current.value = ""; }} aria-label={content.clear}><X aria-hidden="true" /></button></> : <><span className={styles.uploadIcon}><Upload aria-hidden="true" /></span><strong>{content.drop}</strong><button onClick={() => inputRef.current?.click()}>{content.browse}</button><small dir="ltr">JPG · PNG · PDF · MP3 · TXT</small></>}
              </div>
              <div className={styles.fileSuggestions} aria-live="polite">
                {stagedFile ? <><h3>{suggestions.length ? content.useWith : content.fileUnsupported}</h3>{suggestions.map((tool) => { const Icon = tool.icon; return <a key={tool.id} href={tool.url} target="_blank" rel="noopener noreferrer" onClick={() => rememberOpen(tool.id)}><Icon aria-hidden="true" /><span>{tool.name[language]}</span><ArrowUpRight aria-hidden="true" /></a>; })}{suggestions.length > 0 && <p>{content.fileNext}</p>}</> : <><div className={styles.fileTypes} aria-hidden="true"><FileImage /><FileText /><FileAudio /></div><h3>{content.fileTitle}</h3><p>{content.fileDescription}</p></>}
                {stagedFile && /\.txt$/i.test(stagedFile.name) &&
                  <TextToAwaz key={stagedFile.name + stagedFile.lastModified} file={stagedFile} uy={language === "uy"} />}
                <p className={styles.localNote}><ShieldCheck aria-hidden="true" />{content.localOnly}</p>
              </div>
            </div>
          </section>

          <section ref={libraryRef} id="workspace-library" className={styles.section} aria-labelledby="library-title" tabIndex={-1}>
            <div className={styles.sectionHeading}><div><span className={styles.kicker}>04 / {content.navLibrary}</span><h2 id="library-title">{content.allTools}</h2><p>{content.allToolsDescription}</p></div><span className={styles.resultCount} role="status">{filteredTools.length} {content.results}</span></div>
            <div className={styles.libraryToolbar}>
              <div className={styles.librarySearch}><Search aria-hidden="true" /><input aria-label={content.searchLabel} value={query} onChange={(event) => updateQuery(event.target.value)} placeholder={content.searchPlaceholder} />{query && <button aria-label={content.clearSearch} onClick={() => updateQuery("")}><X aria-hidden="true" /></button>}</div>
              <div className={styles.categorySelect}><select aria-label={content.categoryLabel} value={category} onChange={(event) => { setCategory(event.target.value); setVisibleCount(PAGE_SIZE); }}><option value="all">{content.all}</option>{categories.map(([key, label]) => <option key={key} value={key}>{label[language]}</option>)}</select><ChevronDown aria-hidden="true" /></div>
              <button ref={savedFilterRef} className={styles.savedFilter} aria-pressed={savedOnly} onClick={() => { setSavedOnly(!savedOnly); setVisibleCount(PAGE_SIZE); }}><Star aria-hidden="true" />{content.savedOnly}</button>
            </div>
            {filteredTools.length ? <><div className={styles.libraryGrid}>{filteredTools.slice(0, visibleCount).map(card)}</div>{filteredTools.length > visibleCount && <button className={styles.loadMore} onClick={showMoreTools}>{content.showMore}<span>{filteredTools.length - visibleCount}</span><ArrowDown aria-hidden="true" /></button>}</> : <div className={styles.emptyState}><Search aria-hidden="true" /><p>{content.noResults}</p><button onClick={resetFilters}>{content.reset}</button></div>}
          </section>
        </div>
      </div>
    </div>
  );
}
