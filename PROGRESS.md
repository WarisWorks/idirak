# Project Progress

## Current Status

Developer npm catalog (2026-12-13): On local branch `codex/developer-npm-catalog` from `d8e9ee9`, added 13 published UyghurCommunity packages under `/developers#npm-packages` and linked the section from Projects. The cards use the community catalog's English and Uyghur descriptions, package licenses, npm and GitHub links, and copyable installation commands. The verified npm snapshot shows 6,746 downloads through December 12 UTC. All 336 tests, lint, typecheck, production build and its prebuild gates, and the 450-URL SEO check passed. Chrome verified desktop English and mobile Uyghur RTL, including the Projects link, all 13 cards and clipboard copying. The change is prepared locally.

ASI term renamed (2026-10-27): Waris chose «دەرىجىدىن تاشقىرى سۈنئىي ئىدراك» for Superintelligence (ASI) — updated in `uyghur-ai-glossary` and `ai-encyclopedia` heading (replacing «ئىنساندىن ئۈستۈن سۈنئىي ئىدراك»).
Glossary ASI term fixed (2026-10-27): `uyghur-ai-glossary` Superintelligence (ASI) Uyghur corrected from «ئىنساندىن ئۈستۈن ئىدراك» to «ئىنساندىن ئۈستۈن سۈنئىي ئىدراك» (aligned with `ai-encyclopedia`); explanation clarified; Attention row typo كۆپرەق→كۆپرەك; `updatedAt` 2026-10-27.
Audit batch 1 (2026-10-24): `anthropic-claude`, `claude-sonnet-5-5`, `claude-fable-mythos-5-1`, `ai-models-2026-comparison`, `openai-gpt-6-astra`, `openai-gpt-6-1-sol` and `openai-dots` re-checked against official sources — Claude Haiku 5.5 (2026-10-07) replaces Haiku 4.5 in lineups, Sonnet 5.5 cache reads $0.10, Anthropic Series G/H funding and run-rate revenue, current Claude products/plans, adaptive thinking, GPT-6 in ChatGPT, release dates and dots availability; ئابونىت→ئابونت; English subtitles shown; `updatedAt` 2026-10-24.
Audit batch 2 (2026-10-24): `perplexity-ai` and `ai-search-engines` rewritten from official sources — Perplexity Free/Pro $20 ($17 annual)/Max $200 ($2,000/yr), Research, Computer, Spaces, free Comet, Sonar Chat Completions ended 2026-09-27 → Agent API (`perplexity/sonar` $0.25/$2.50, effort levels); Google AI Overviews/AI Mode (2026-10-15 link update), Bing Copilot Search (2025-04-04), ChatGPT search (2024-10-31); dropped stale Bing "GPT-4", DALL-E 3, You.com/Phind/Kagi and unverified figures. `grok-xai` re-checked against docs.x.ai (grok-4.7 still current; grok-voice-3.0 note; spelling). FAQs added; English subtitles shown; `updatedAt` 2026-10-24.
Audit batch 3 (2026-10-24): `open-source-llms` rewritten from official sources — DeepSeek V4-Pro/V4-Flash (MIT) and V4.1-Flash, Qwen3.5–3.8 (Qwen3.8-Max open weights, Qwen3.8-27B Apache 2.0), Meta Muse Spark Open and Muse Glimmer 30B plus Llama 4, Mistral Large 4 preview (weights not yet released as of 2026-10-24), Medium 3.5, Small 4, Ministral 3; Ollama/vLLM/SGLang deployment and current Unsloth/TRL fine-tune code. `huggingface` rebuilt: hollow emoji/nameless-model blocks and stale stats removed; 3M+ models / 1.1M+ datasets (counted 2026-10-24), PRO $9, Team $20/user, Enterprise $50/user, ZeroGPU on RTX Pro 6000 Blackwell, Inference Providers, transformers v5 (PyTorch-only, 2026-01-26), AutoTrain no longer maintained. Remaining fake `claude-haiku-4-5-20261001` and `claude-sonnet-4-6` code ids changed to `claude-haiku-5-5` / `claude-sonnet-5-5`. Site-wide ئاپپلىكاتسىيە→ئەپ (26: azure 11, aws 7, huggingface 2, langchain 2, gcp 2, ai-encyclopedia 1, hosting-platforms 1); ئاپپارات left unchanged.
Audit batch 4 (2026-10-24): `ollama-local-llm` rewritten from docs.ollama.com — Gemma 4 (e2b/e4b/12b/26b/31b) as default, Ollama 0.40.x, `ollama.embed`, `/api/embed`, LCEL RAG, documented env vars, current API cost comparison; `gcp` updated — Vertex AI → Gemini Enterprise Agent Platform (Next '26), Cloud Run functions, Google Security Operations, Secure Source Manager, GKE Enterprise, Ironwood/TPU 8, google-genai SDK with gemini-3.8-flash, 43 regions/130 zones, Synergy Q2 2026 share; `langchain`, `fastapi-langchain`, `rag-ai-algorithms` moved to LangChain v1 imports (legacy chains/agents/memory → `langchain-classic`, `langchain_text_splitters`), gpt-4o/4o-mini → gpt-6-sol/luna, gemini-2.0-flash → gemini-3.8-flash, llama3.1:8b → gemma4:e4b, dated benchmark scores removed, LMSYS Arena → Arena; spelling (جاۋاب، ئېلىش، ھېساب، خىراجەت، كۇتۇپخانا، بېرىش) fixed; junk footers replaced with official sources; English subtitles, new titles and FAQs.
Audit batch 5 (2026-10-24): `aws` — 39 Regions / 124 AZs, Synergy Q2 2026 share 28%, $200 free-tier credits, services checked against AWS lifecycle pages (QLDB, DeepLens, Panorama, Lookout, DeepRacer, Snow Family, App Mesh removed; Pinpoint, Cloud9, CodeCatalyst, Forecast, Fraud Detector, Kendra, App Runner, Timestream LiveAnalytics, Amazon Q → Kiro marked), SageMaker AI, Bedrock/AgentCore, history table; `azure` — 80+ regions, 20% share, Microsoft Foundry / Azure OpenAI in Foundry Models / Foundry Tools, Document Intelligence, Microsoft Sentinel, Purview, retirements (MariaDB, SQL Edge, Anomaly Detector, Personalizer removed; Spring Apps, Cache for Redis, CDN classic, Content Moderator, Blueprints, IoT Central, Sphere dated), OpenAI ~27% stake, free account 200$/20+/65+; `ai-encyclopedia` — current model table (GPT-6, Claude 5.5/Fable 5.1, Gemini 4 Argon, Muse Spark Open, Mistral Large 4 preview, Qwen3.8, DeepSeek V4), context windows, video models (Sora shut down); spelling fixes, English subtitles, FAQs, source links.
Audit batch 6 (2026-10-24): `python-ai` — code blocks rebuilt and run (smart quotes, `__init__`, `--index-url`, indentation), library versions as of Oct 2026 (torch 2.14.1 cu126/cu130/cu132, TensorFlow 2.21 `tensorflow[and-cuda]` on Linux/WSL2, Keras 3.15 `keras.Input`, pandas 3.1 Copy-on-Write, Transformers v5 PyTorch-only), TorchServe archived, ExecuTorch vs LiteRT, unverified speed/share figures removed; `vibe-coding` — Karpathy Feb 2025 with real quote, Collins Word of the Year 2025, named tool cards with official Oct 2026 prices (Cursor, Copilot, Claude Code, v0, Bolt, Lovable, Windsurf/Devin, Replit, Aider), Cursor Agent + `.cursor/rules`/AGENTS.md, native Claude Code installer, Next.js 16, corrected timeline, 2030 claim removed; `hosting-platforms` — official free-tier limits (Vercel Hobby, Netlify 300 credits, Railway trial/Free/Hobby, Render 15-min sleep + 30-day Postgres, Fly.io 7-day trial, Supabase 1-week pause), Cloudflare Workers recommendation, Railpack, `railway variable set`, hnd1, Node 22, unverified cold-start/PoP numbers removed; `llm-wiki` — spelling only (facts re-verified: gist 2026-04-04, nashsu/llm_wiki GPL-3.0 20k+ stars). All four: English subtitle + updatedAt.
Audit batch 7 (2026-10-24): `detection-models-yolo` rebuilt from docs.ultralytics.com — YOLO26 (Jan 2026, NMS-free end-to-end, COCO 40.9–57.5 mAP) as the recommended model, official YOLOv8/YOLO11/YOLO26 COCO numbers and T4 TensorRT latency, Detectron2/DETR baselines (40.2/38.7/42.0), YOLOv1 63.4 marked as VOC, unverified FPS figures and Latin-script text removed, RT-DETR added, `yolo26n.pt`; `object-detection` spelling (دېگەن، مەشھۇر) and links; `ai-safety-alignment` GPT-4 recommendation updated, source papers; `mcp-model-context-protocol` 2026-07-28 stateless spec, Streamable HTTP transport, ئىلتىماس→ئەپ (8); `reasoning-models-chain-of-thought` and `ai-hallucinations` re-checked (no changes needed). Junk footers replaced with sources; FAQs; English subtitles + updatedAt.
Audit batch 8 (2026-10-24): `vllm-high-speed-inference` — vLLM 0.32.0 (2026-10-18), ungated Qwen3-8B/32B and Mistral-7B-Instruct-v0.3 ids, fake benchmark JSON replaced with `vllm bench serve`, pipeline parallelism (`--pipeline-parallel-size`) no longer called experimental, unverified "5-10x" NVLink claim removed, SGLang added, TGI marked maintenance mode; `docker-containers` — node:24-alpine (Node 20 EOL 2026-04-30), postgres:18 with the new `/var/lib/postgresql` volume path and required POSTGRES_PASSWORD, compose.yaml; `vector-database` — brute-force/HNSW wording, pgvector added. Spelling (مودېللار، كېلىدىغان); junk footers replaced with official sources; FAQs; English subtitles + updatedAt.
Audit batch 9 (2026-10-24): `fine-tuning` — pseudo-code replaced with a real TRL 1.16 `SFTTrainer` + PEFT LoRA example (Qwen3-0.6B, `assistant_only_loss`, `target_modules="all-linear"`); `prompt-engineering` — JSON risk corrected and API structured outputs (OpenAI, Anthropic) recommended; `fine-tuning-vs-rag` — spelling. Spelling (مەسىلىسى، كۆرىمىز، كۆرىدۇ، ئۇسلۇبنى، classify); junk footers replaced with official sources/related articles; FAQs; English subtitles + updatedAt.
Audit batch 10 (2026-10-24): `build-your-own-agent` code updated to @cloudflare/computer 0.7.0 (core Stable, container/worker-shell Experimental): `useThink` removed, `ContainerBackend` + `WorkerShellBackend`, `createGitClient()`, `createAITools` from `tools/ai-sdk`, GitHub source link; `context-window` Claude 1M/128K figures re-verified for the 5.x lineup; `google-gemini`, `ai-deepfakes`, `putuk-uyghur-workspace`, `how-a-language-model-answers`, `uyghur-prompting` re-checked (sources current, no spelling issues). English subtitles + updatedAt.
Audit batch 11 (2026-10-24): `ai-agents` runtime table re-synced with OpenAI Agents guide (Agents API = managed Codex harness, Agents SDK, Responses API, ChatKit), ساده→ئاددىي, junk footer → sources, FAQ added; `vpn-virtual-private-network` unverifiable server counts/prices removed (Mullvad €5 verified), ISP/provider visibility clarified, ChaCha20 for WireGuard, Ubuntu 24.04 LTS, footer → sources, FAQ added; `speech-ai-asr-tts` Whisper has no Uyghur, Meta MMS ASR/TTS (uig-script_arabic) added, unverifiable WER/hours claims replaced with wav2vec 2.0 paper figures; `ocr-text-recognition` Tesseract 5.5.3 + uig.traineddata. English subtitles + updatedAt.
Audit batch 12 (2026-10-24): `ai-image-video-generation` (+ its FAQ, keywords and the matching `ai-encyclopedia` video paragraph) model tables updated from official pages (GPT Image 2.5 Sunburst/Flare, Midjourney V8.2, Nano Banana 2.1/Pro; Gemini Omni Flash replaces Veo 3.1 Preview shut down 2026-10-22, Kling 4.0, Seedance 2.5, Runway Gen-4.5), Sora API shutdown 2026-09-24 now past tense, footer → sources; `uyghur-nlp-low-resource` unverifiable ratios softened, FLORES+ uig_Arab noted, footer → sources; `uyghur-ai-glossary` footer → internal links. All articles now carry English subtitles and updatedAt 2026-10-24.

`/articles/openai-chatgpt` (updated 2026-10-24) now covers OpenAI's October 2026 state — GPT-6 Astra, GPT-6.1 Sol, GPT-6 Sol and Luna with API prices, specialized models, Decisions API, ChatGPT plans (Free/Go/Plus/Pro 100-200-500), Work, Codex and dots, retired/upcoming shutdowns (Sora, Assistants API, o-series, GPT-4 family), the OpenAI Foundation/Group PBC structure and 2026 funding, Responses API code samples, FAQs and official sources; Uyghur spelling proofread, English subtitle shown. Site-wide, ئاپپ was normalized to ئەپ.

`/articles/google-gemini` (updated 2026-10-23) now covers the current Gemini lineup — Gemini 4 Argon (2026-10-13), 3.8 Flash, 3.6 Flash, 3.5 Flash-Lite, 3.1 Pro preview and Gemini Nano 4 — plus the Live/TTS/Transcribe/Nano Banana/Omni/Lyria models, retired 2.0 and 3 Pro preview models, the google-genai Interactions API, Gemini Enterprise Agent Platform, FAQs and official Google sources. `updatedAt` set; hero art unchanged.

`/articles/ai-deepfakes` (2026-10-22) adds a Uyghur guide to deepfakes (ساختا رەسىم، ۋىدېيو ۋە ئاۋاز): voice-clone and video-call scams, why human and automated detection fall short, and how C2PA Content Credentials, SynthID and call-back verification help, with hero art, FAQs, bilingual discovery text, and reciprocal links from tools 52 and 60. There are 51 registered articles.

`/articles/ai-hallucinations` (2026-10-19) adds a Uyghur guide to AI hallucinations (ئويدۇرما جاۋاب): why next-token training and accuracy-only evals encourage guessing, and how to reduce confident errors, with hero art, FAQs, bilingual discovery text, and a reciprocal link from tool 28. There are 50 registered articles.

`/articles/context-window` (2026-10-16) adds a Uyghur guide to context windows, context rot and the "lost in the middle" effect, with hero art, FAQs, bilingual discovery text, and a reciprocal link from tool 28. There are 49 registered articles.

`/articles/reasoning-models-chain-of-thought` (2026-10-16) adds a Uyghur guide to chain-of-thought prompting, reasoning models, and test-time compute, with hero art, FAQs, bilingual discovery text, and a reciprocal link from tool 28. There are 48 registered articles. The catalogue still includes Pütük (tool 101). Prior Putuk article PR #116 remains the previous article release.

Danishmen AI (tool ID 20) was removed at the owner's request; the catalogue and numbered link list now contain 98 tools, and its paused override, health entry and unused preview were removed. The owner is consolidating all 98 tools under `idirak.com` and retiring `tilim.net` with automatic renewal disabled. Tilim is live at `https://tilim.idirak.com/` after production-domain assignment, Cloudflare DNS, HTTPS, browser, metadata and sitemap verification. Its source migration is merged and deployed through Tillar PR #2. The directory catalogue and link snapshot now contain 90 `idirak.com` subdomains, six temporary `vercel.app` URLs and two temporary `netlify.app` URLs. Direct provider checks confirm those eight applications have no custom domain assigned. All 98 list entries match the catalogue; all 216 tests, fresh-route TypeScript, targeted lint and prebuild checks pass. See `docs/DOMAIN_CONSOLIDATION_2026-10-10.md` for exact project mappings and remaining migrations.

Uyghur Words for Kids (tool 36) now uses `https://sozluk.idirak.com/` with a refreshed 640 × 400 preview of its live pastel neumorphic UI. Its new `sozluk` registry/preview key and versioned image work in both directory languages; indexed legacy directory aliases still redirect to `/tools/36`. All 208 tests, TypeScript, targeted lint, prebuild gates, Webpack production build, and desktop/mobile RTL browser checks pass. Feature commit `ba1e865` is pushed to main and successfully deployed by Vercel; production English/Uyghur homepage cards and tool 36 show the new URL and decoded preview.

Writers, Uyghur English and Characters now use their saved previews in both directory languages. Removed the older English-screenshot suppression from the shared preview helper and its unused language argument; health checks, cache versions and capture protections are preserved. All 208 tests, TypeScript, targeted lint, prebuild checks and the Webpack production build pass. Browser language-switch and mobile RTL checks pass. Fix commit `a5ffe35` is pushed to main, successfully deployed by Vercel and verified on the live Uyghur homepage for all three tools.

Lughet is live as tool 100 in the shared Language catalogue, bringing the active catalogue to 99 tools. It has Uyghur/English descriptions, a real live Uyghur homepage preview, matching health metadata, and regenerated catalogue/link snapshots. Main directory search, Language category, detail page and mobile RTL checks pass. All 206 tests, TypeScript, changed-source lint, prebuild gates and the Webpack production build pass. Feature commit `53b5ec0` is pushed to main and successfully deployed by Vercel; the production English/Uyghur homepage searches, Language category and mobile detail page are verified. Full lint still reports the known article-page effect error described below; the catalogue change does not touch that file.

The October 4 generated-catalogue retirement and navbar repairs are already present in the clean starting main branch (`c944374`). Previous session histories remain below. The earlier default Turbopack stall, nonfatal build warnings and Bing processing follow-ups remain separate tasks.

## Completed
- Removed Danishmen AI from the canonical catalogue, numbered links and generated catalogue, with its unused preview and health metadata. All other tool IDs and URLs are preserved.
- Migrated Tilim to `tilim.idirak.com`, updated its deployed metadata/robots/sitemaps and the directory catalogue, and audited custom-domain assignments for all seven remaining Vercel and both Netlify applications. Kept their verified working hosting URLs until domains are configured.
- Homepage section links now land on their section. Opening /ug#faq (or any section after the directory, including the header's “Learn” link from every other page) scrolled using the 900px placeholder heights of the deferred sections above it, then drifted as they rendered: #faq ended up ~11,000px past the top of the screen on a phone. The targeted section and everything before it are now laid out for real (`:target` rules next to the homepage `content-visibility` rule). On desktop the directory also grew three rows after hydration (the server rendered the 12-card phone page, desktops show 24), so links below it landed three rows short; the server now renders 24 and `ProjectGrid` hides cards past 12 below 1024px (`max-lg:!hidden`), so the directory's height never changes after load. Every section link lands at the same offset on phones, tablets and desktop. Cost: the homepage HTML carries 12 hidden cards (+2.7 KB gzipped); Lighthouse mobile averaged 86 over six runs against 87 before. Tried and reverted: deferring each tool card's layout (+1 point on the homepage, but it broke these anchors again and reintroduced the /tools tap-target artifact). The homepage stays around 86–87, held by its ~260 KB of JavaScript and 3,700 elements of design.
- Reviewed the whole speed series (0b57fc3..d25c929) and fixed what held up in the browser: clearing the article search no longer leaves the last query's body matches showing while the next one loads; the “AI in progress” prompt no longer flashes its whole line and blanks it when typing starts on desktop; filtering articles no longer re-hides cards that had already slid in, and `ScrollReveal` decides what starts below the fold from its observer's first report instead of measuring every instance during hydration; `OffscreenMotion` also watches sections React adds after it runs (the homepage directory's Suspense swap left the live section unobserved); the off-screen pause now wins over the phones' typewriter rule; the /tools scan box uses `overflow: clip` (idle main thread 7.3% → 5.0% on a phone profile); /tools reads each category's count instead of rescanning the registry. Not changed: the Services cards' overflow (`clip` measured no difference) and the video posters, which leave the server HTML on purpose (≈200 KB that loaded ahead of the scripts; every preview sits far below the first screen).
- /articles: Lighthouse mobile 86–88 → 91–93 (LCP 3.7–3.9 → 3.2–3.3 s), accessibility and SEO 100 on mobile and desktop. Three changes, the first two site-wide:
  - Site search is rendered once by the root layout instead of inside each page's header. It carries the whole tool catalogue, and on /articles, /learn-uyghur and /about Turbopack had bundled that code twice — once for the page and once for the 404 boundary Next loads with every page (both render the header, and those pages' copies landed in different chunks). Gzipped JavaScript: /articles 285 → 261 KB, /learn-uyghur 270 → 245 KB (now 95), /about 276 → 252 KB, every other page ~3 KB less. A 35 KB (raw) header chunk is still duplicated on those three pages. Buttons that only open the search call `openGlobalSearch` from `lib/open-search.ts`. Checked: it opens from the header, the homepage hero, Ctrl+K and the 404 page, and on /workspace.
  - `ScrollReveal` rendered its content invisible until JavaScript revealed it, so a page that opened with it (/articles' hero, the tool pages) painted its main content only after hydration and a 0.6 s fade. Content is now rendered visible; only what starts below the fold is hidden once the page runs and slides in when scrolled to.
  - The article grid (~1,300 of the page's ~1,500 elements) lays out each card as it nears the viewport, with a width-based height estimate that errs high. `content-visibility` clips to the element's box, which cut the cards' shadow; `overflow-clip-margin` leaves room for it, here and on the /tools sections (cards' hover shadow and glow). The grid's reveal delay was staggered by list position, so the 40th card waited three seconds after scrolling in; it now staggers across a row only.
- /tools lays out each category as it nears the viewport (`content-visibility: auto`, `app/[locale]/tools/catalogue.module.css`), instead of all ~3,000 elements before the first paint; every card stays in the HTML for crawlers, find-in-page and screen readers. Lighthouse mobile, three runs: 75–81 → 91–93 (blocking time 387–748 → 72–108 ms); accessibility 100 on mobile and desktop. Each section's unrendered height is estimated from its rows of cards at the current column count and errs high (100px + 470px per row; measured rows are 455–566px): an earlier attempt with one flat estimate let cards overlap the next section's "View category" link in the not-yet-rendered layout, which Lighthouse scored as a tap-target failure (97). A URL opened at a category (/tools#games) lays out that section and everything above it for real, so it lands exactly; all 22 jump links and all 22 direct #category URLs land at the same 208px on mobile and desktop.
- The header logo link was named "Idirak home" while it shows "Idirak" and "Uyghur AI Ecosystem", which speech-control users could not say (WCAG 2.5.3, flagged on every page at desktop width). It is now "Idirak Uyghur AI Ecosystem, home", with a space between the two spans so their text reads as two words.
- Decorative motion no longer keeps phones busy. Measured on a mid-range phone profile (4× CPU), idle: /tools 46% of the main thread → 6%; homepage sections 40–100% → 0–9% once each has settled; desktop /tools hero 69% → 12%. Lighthouse mobile, three runs: /tools 66–69 → 75–81 (blocking time 906–1,088 → 387–748 ms), /ug 84–87 → 87, /en 88–89. What changed:
  - `LanguageProvider` re-assigned `<html lang>` and `dir` after hydration even when unchanged, and Chrome restyled the whole page for it (577 ms on /tools at 4× CPU). It now writes only a value that differs.
  - Animations that only the main thread can run became transforms: the /tools hero scan beam (half a desktop's main thread on its own), the Services scan lines, and the before/after wipe (`clip-path` and the divider's `left` → a sliding mask with a counter-sliding image). Frozen-time screenshots match the old versions to the pixel (the beam at eight positions) or within sub-pixel anti-aliasing (the wipe's edge). The hero and the wipe's boxes use `overflow: clip` (with `hidden` as fallback): as scroll containers, Chrome recomputed their scroll area every frame, and in RTL the dark theme's rotating hero orbits repainted the whole Uyghur hero.
  - `OffscreenMotion` (root layout) marks each top-level section `data-offscreen` while it is out of view, and CSS pauses the animations inside it.
  - On phones and tablets (anything without hover and a fine pointer, the same split the video previews use for autoplay), effects that stay on the main thread hold their first frame: the gradient headline, AI glow, collaboration beam, services sheen, the privacy page's heading glow, the chat caret's blink, the arcade scene (SVG) and the game cards' staggered floats. The orbit timeline doesn't auto-rotate there but still opens on tap, and the “AI in progress” prompt shows its whole line instead of retyping it every 100 ms forever. Desktop keeps all of it.
  - Still open, for the owner: with the Games grid on screen a desktop's main thread stays ~40% busy (the arcade SVG and the per-card float stagger; floats in sync cost almost nothing). Keep it, or sync the floats?
- Homepage video previews no longer download their posters up front. A `<video poster>` is fetched as soon as it is parsed, so the seven below-the-fold posters (about 200 KB) loaded at 40–140 ms, ahead of the page's scripts. `ViewportVideo` now sets the poster when the video comes within 800 px of the viewport (`bindLazyPoster` in `lib/viewport-video.ts`, tested), as a lazy image would. Lighthouse mobile on /ug, three runs each: LCP 4.7–4.9 s → 3.7–3.9 s, performance 78–82 → 84–87. Screenshots of the whole page in both themes match the previous build, and jumping straight to the video section loads the posters in view.
- Tried and reverted: rendering the nine static homepage sections as server components. Their code left the bundle (−16 KB of JavaScript), but the same markup came back as RSC payload in the HTML (+16.6 KB gzipped), and Lighthouse did not move. Inlining CSS (`experimental.inlineCss`) was not tried: Next documents that it also copies the styles into the RSC payload.
- Fixed the article page's long-standing lint error (setState inside an effect): the two-character search threshold is now derived during render, so `npm run lint` passes in full.
- Seven icons that repeat across the site — star, arrow-up-right, sparkles, gamepad, Chromium, zap and play — are drawn once as SVG symbols in the root layout (`components/ui/SpriteIcon.tsx`), and each use is a short `<use>` reference instead of lucide's full inline paths. The components take the same props and render the same outer `<svg>`, so sizing, colour and CSS rules aimed at the icon still apply. Homepage HTML: /ug 445 → 399 KB, /en 426 → 381 KB; inline SVG 198 → 146 KB; 254 fewer elements (Lighthouse DOM 3,914 → 3,660). Gzipped transfer is unchanged (about 50.5 KB), because repeated paths already compressed well, and Lighthouse performance stays within run-to-run noise (78–82 before and after). Before/after full-page screenshots at 1440 px (Uyghur) and 390 px (English), dark and light, match except for re-encoded preview thumbnails. What still holds the homepage's simulated LCP at about 4.9 s is the 263 KB of JavaScript requested before the hero paints, including the full 107 KB tool catalogue.
- Moved Uyghur Cuisine (1) from risale.netlify.app to https://recipe.idirak.com/, the live domain the taamlar repository names (DNS confirmed), and added its guide. It describes only what runs in the browser — 24 bilingual recipes, ingredient search, serving sizes, step-by-step cooking, timer, nutrition, printing, the meal planner and shopping list — because favourites and meal plans persist through a server sync (and the cooking assistant uses a server API) whose availability on this deployment could not be confirmed. Slug `uyghur-cuisine` → `recipe`; /tools/uyghur-cuisine redirects to /tools/1. The preview still shows the old Netlify site: recapture with `npm run shots -- --only recipe`. 88 tools carry a guide; `check:seo-pages` covers 85.
- Twelfth guide batch, from the owner's corrected mapping (2026-10-08) and checked against each repository: Qolay (11, landing → QolayApp at qolayapp.idirak.com), Hashtag Generator (29, uyghur-ai-taswir-yarghuchi at teswir.vercel.app), Characters (33, haraktir — only the features its audit lists before the expansion, since the catalogue still links haraktir.netlify.app), Wallpaper (39, teglik — downloads work), Rhythm Game (42, Retim — 60 levels; its timing ratings are simulated, so the guide presents it as paced reading practice, not speech assessment), Kelgusi (59, future — now a prompt workspace that generates no images), Qutadghu Bilig (86, Bilik — 23 sealed letters) and Classic Player (91, winil — nine bundled tracks). Catalogue lines corrected for 11, 29, 33, 42 and 59. 87 tools carry a guide; `check:seo-pages` covers 84.
- Owner corrections (2026-10-08) supersede the batch 7, 8 and 10 notes above: Qolay links a working task app; Kelgusi is a prompt workspace; Wallpaper downloads; Qutadghu Bilig is a live 23-letter archive (its English placeholder text — e.g. "Saint Aldwyn", "Western Marches" — and spelling slips in some verses such as «ىت», «ئىث» still need review). Still demos with sample data, no guide: Memory (43), Generate (60), Makanim (67). Unconfirmed or not a working tool yet, no guide: Ulan AI (16, prototype), Riwayet (17, promotional site for a game concept), Danishmen AI (20, deployment unconfirmed), Heads Up! (44, candidate uyghur-wonder-game), Islam (47, candidate bold-ambition), Arzu (54), Weten (55, the weten repository is Ziyaret, tool 97), Palwan (56, identifies as Sadir Palwan), Dunyarim (57, a creativity landing page) and Descent (93, live WebGL game, no repository found). Tool 14 (EtlesAI) was retired from the catalogue; /tools/14 correctly returns 404.
- Eleventh guide batch: Rocket — Ascent (99, spaceX — "Ascent — How Rockets Work", its footer links idirak.com) and Lughet Dictionary (100, tirilish-lughet — its README names lughet.idirak.com as the canonical domain), each in Uyghur and English with steps, FAQ and keywords. 77 tools carry a guide; `check:seo-pages` covers 76.
- Moved Science Hub (32) to https://ilimpen.idirak.com/ and Children (34) to https://sheir.idirak.com/ (DNS confirmed for both). Their slugs follow the subdomains, so previews and health entries were renamed `science-hub` → `ilimpen` and `children` → `sheir`; /tools/science-hub and /tools/children redirect to /tools/32 and /tools/34. Previews are the existing screenshots; recapture with `npm run shots -- --only ilimpen,sheir` if the new deployments look different. The earlier decision to keep Tilim on `www.tilim.net` was superseded by the owner's October 10 consolidation instruction; Tilim now uses `tilim.idirak.com`.
- Moved Word Chain Game (8) from zenjirsoz.tilim.net to https://zenjirsoz.idirak.com/ (DNS confirmed). Its slug now follows the subdomain, so the screenshot and health entry were renamed `word-chain-game` → `zenjirsoz`, and /tools/word-chain-game stays a redirect to /tools/8. The preview is the existing screenshot (outbound access was blocked here); recapture it with `npm run shots -- --only zenjirsoz` if the new deployment looks different. 
- Every page is now prerendered and CDN-cacheable (`Cache-Control: s-maxage=31536000`) instead of rendered per request with `private, no-store`. Routes live under `app/[locale]` (ug, en) and the root layout takes the language from that segment, not from cookies and headers. `proxy.ts` maps public URLs onto it: /ug and /en are served as they are; the single-language hubs always get their own language; every other page gets the variant matching the `lang` cookie (Uyghur without one, which is what crawlers see); an internal /ug/… or /en/… URL redirects (308) to the public one and records the language. Public URLs, canonicals, hreflang and the sitemap are unchanged. Details: opening /ug or /en records the language in the browser (Next strips prefetch headers from the proxy's view, and remembering prefetches flipped the cookie — a bug the old proxy had too); the homepage directory reads its query string behind a Suspense boundary whose fallback is the unfiltered directory, so the static HTML keeps all 99 tool links; unknown URLs and ids get a localized 404 inside the site layout (`app/[locale]/not-found.tsx` and a catch-all) — Next still sends its error shell first and renders it on hydration, exactly as the live site already did; tool share images are named by their internal path (/ug/tools/63/opengraph-image), which the proxy serves directly; the category card design version moved only because its source file moved. Checked: `check:seo-pages` (178 URLs, tool FAQs in both languages via the cookie), the SEO audit (0 errors, 1 known warning), a browser run (no hydration or console errors; soft navigation, the language toggle, prefetched pages and reloads all keep the right language), `next start` and the standalone server. After deploying, confirm on Vercel that pages return `x-vercel-cache: HIT` and that switching to English persists across pages.
- Migrated tool 36 from sozluk.tilim.net to sozluk.idirak.com, refreshed its preview and source/cache metadata, synchronized link snapshots, and preserved old directory redirects.
- Restored Writers, Uyghur English and Characters previews in Uyghur cards and shared detail/category consumers by making saved screenshot availability independent of UI language. Added regressions covering all three real catalogue entries, missing/unhealthy previews and cache versions.
- Added Lughet Dictionary (لۇغەت), tool 100, to the Language directory with bilingual copy and a real 640 × 400 Uyghur screenshot. Shared registry consumers expose it in homepage search, the tools index, category, details, sitemap and newsletter catalogue; generated files and preview totals are synchronized at 99.
- Completed EtlesAI's retirement across the generated catalogue, bilingual AI hub, health manifest and newsletter coverage; restored all prebuild gates and production compilation, and added a regression check for unknown AI-hub tool IDs.
- Fixed English navbar overlap and brand-tagline wrapping by giving the header sufficient space and preventing its three layout groups from shrinking; preserved existing compact/mobile navigation and RTL behavior.
- Tenth guide batch: Planets Explorer (4, pilanitlar — its canonical is planit.idirak.com), Resimger (22, Resim — the only image-converter repository) and Snake (45, robo-snake-arcade — Vercel project `yilan`). 75 tools carry a guide; `check:seo-pages` covers 74. Catalogue lines for 4, 22 and 45 now say what each tool does, and Makanim (67) is described as the dashboard design with sample data it is.
- Owner follow-ups from batch 10: four catalogue tools are demos with fixed sample data, so they get no guide — Memory (43, Xatire: dates labelled "test data", nothing is saved), Kelgusi (59, future: a gallery of UI demo sections), Generate (60, idirak-generate: waits 3–7 s, then shows pre-made sample images and videos chosen by keyword; no model runs) and Makanim (67, smart-home: no device connection). Resim's canonical URL, sitemap and Open Graph fall back to resim.vercel.app; set `NEXT_PUBLIC_SITE_URL=https://resimger.idirak.com` in its Vercel project.
- Accessibility: Lighthouse 91–96 → 100 on the homepage, directory, category, learning hub, article and tool pages; axe (WCAG 2.2 AA) finds no violations on nine page types in dark and light themes. Muted text, accent badges and solid violet buttons meet 4.5:1 in both themes; tap targets are at least 24px; card links no longer hide their visible text behind an aria-label; heading levels no longer skip; article tables have a real header row and a focusable scroll region.
- Speed (Lighthouse mobile, local production build): homepage performance 60 → 80–82, article 82 → 97, tool page 85 → 97, learning hub 84 → 95. The Uyghur face is ALKATIP Basma served from the site (woff2, swap, Arabic-only unicode-range, preloaded) instead of UKIJ Ekran from a third-party CSS @import that blocked first paint; Source Code Pro and Space Grotesk load through next/font; Sora and Fustat, loaded but unused, are gone; the Ko-fi widget loads at idle; homepage sections below the directory use content-visibility.
- Every page's title and description now fit a search snippet (`lib/meta-text.ts`). Article titles keep both languages and the brand when they fit 60 characters, then fall back to the Uyghur title with the brand, then the Uyghur title alone; share cards (og:title, twitter:title) keep the full bilingual title. Article descriptions and the category pages follow the tool-page rule: the lead language's first sentence, the other language when both fit 160. Hand-written descriptions for /en, /learn-uyghur, /tools and /articles were tightened. `/articles` rendered "ماقالىلەر | Articles - Idirak | Idirak"; it is now "ماقالىلەر | Articles | Idirak". Idirak Search (12) was named just "Idirak" in English, so its title read "— Idirak | Idirak"; renamed after its Uyghur name (ئىدراك ئىزدەش بېتى), with a description taken from its guide. The Learn Uyghur hub's "Lessons and dictionaries" group held no dictionary (36 is a picture-word app), so it is now "Lessons and words". `check:seo-pages` now fails on a description over 160 characters or a repeated brand, and checks `/articles` and all 39 articles. Audit warnings: 73 → 1. The one left is the Claude Fable 5.1 article, whose Uyghur title alone is 61 characters; titles are never cut mid-phrase.
- Moved off tilim.net, as the owner asked: Fairy Tale Treasury (19) now links https://chochek.idirak.com/, the domain its UyghurTale repository names. Its slug follows the subdomain, so the screenshot and health entry were renamed `fairy-tale-treasury` → `chochek`. Kidsbook (90, aynuri.idirak.com) is framed as bedtime reading for children — catalogue line, guide and keywords — joins the homepage learning path's "Keep going" links, and leads the stories in the Learn Uyghur hub's children group. Four tools retain their existing tilim.net URLs — Word Chain Game (8), Tilim (18), Science Hub (32) and Children (34); migrate those after verifying their new destinations. Uyghur Words for Kids (36) now uses https://sozluk.idirak.com/.
- Ninth guide batch, found by widening the repository search: Fairy Tale Treasury (19, UyghurTale — Chöchek), Children (34, tilim-tunes-world — Tilim Songs & Poems) and Writers (62, yazghuchi). 72 tools carry a guide, 71 full; `check:seo-pages` covers all 71. Tool 19's catalogue line said only "write stories with AI"; it is a folk-tale library whose AI tale writer needs the reader's own OpenAI, xAI or Anthropic key, and both the description and the guide now say so.
- Owner follow-ups from batch 9: Children's catalogue line promises games, but its Gamification page shows fixed sample numbers (3-day streak, 45 stars), so the guide leaves games out; Writers' Abdurehim Ötkür biography says he was born in Kashgar, while the Scholars Archive (uyghur.idirak.com) says Qumul, and several of the works it lists could not be confirmed — the Writers biographies need a fact check. Still no repository found for Hashtag Generator (29), Heads Up! (44), Islam (47), Arzu (54), Palwan (56) or Descent (93).
- Tool-page meta descriptions now fit the ~160 characters a search snippet shows (now `lib/meta-text.ts`, tested in `scripts/meta-text.test.mjs`): the guide's first Uyghur sentence leads, the English catalogue line follows when both fit, and an over-long sentence is shortened at a word boundary. Before, a guide's whole opening paragraph (200–300 characters) was used, so snippets were cut mid-word and the English never showed. Audit warnings fell from 138 to 73, and no tool page is flagged for a long description; the remaining warnings are article titles and descriptions.
- Eighth guide batch, completing the partial guides: Oghuz AI (10), Uyghur Words for Kids (36) and Uyghur English (64) now have full, source-checked Uyghur and English guides, and Tilim (18) and Heroes (65) are new. 69 tools carry a guide, 68 with steps, FAQ and English; `check:seo-pages` covers all 68. Sources: turkic-voice-connect (oghuzai), uyghur-kids-word-world (sozlukler), uyghur-brilliance (english.idirak.com), Tillar (tilim.net) and oyun (heroes.idirak.com).
- Corrections from batch 8: the old Oghuz AI guide described a chat assistant, but the site is a Turkic-language translator — only text-to-text translation (Uyghur, Turkish, Kazakh, Uzbek, Kyrgyz, Turkmen, English) calls the AI, and its voice sections are demos; tool 36 at sozluk.tilim.net is a children's picture-word app (21 topics, 250+ words), not a collection of dictionaries, so its English name is now "Uyghur Words for Kids" and the Start Here students row shows Uyghur English instead; Heroes (65) is the Guardians of the Silk Road game, not an Awakened Land promotional page.
- Owner follow-ups from batch 8: Learn Uyghur (31) at ogen.idirak.com keeps its partial guide because no repository serves that address (Tilim's tagline describes the same idea — confirm whether ogen should point to tilim.net); Oghuz AI's voice-to-voice, voice-to-text and text-to-voice sections simulate their output; uyghur-brilliance's SECURITY-SETUP.md says a Gemini key leaked in the client bundle must be rotated — confirm it has been.
- Seventh guide batch, AI, education and everyday tools: new Uyghur and English guides for Idrak AI (13), Programming Languages (24), Qolay Mini Tools (26), Science Hub (32), Paint (40), Design (41), Zerre+ (48), Bazar (58) and Simple Notes (61), each checked against the repository that serves its address (UyghurAI, uyghurprogramming, DesktopWidget, tilim-bilim-hub, reng-resim, uyghur-canvas-designer, zerre, silk-road-bazaar, FreeNote). 67 tools now carry a guide, 63 with steps, FAQ and English; `check:seo-pages` covers all 63.
- Catalogue corrections from batch 7: Idrak AI (13) was described as a cultural-knowledge search but ai.idirak.com is a Uyghur AI tools workspace (OCR, speech-to-text, text-to-speech, spell-check), so it moves from Culture to the AI category; Paint (40), Design (41), Zerre+ (48) and Bazar (58) now say what they are instead of "platform" or "game".
- Owner follow-ups from batch 7: Qolay (11) at qolay.idirak.com is a landing page for a to-do app — mock tasks, a pricing table and an App Store rating badge, with no working app behind it; Idrak AI marks chat, translation and the dictionary as coming soon; Danishmen AI (20) links to danishmenai.vercel.app while the danishmen repository's homepage is danishmen.vercel.app (last pushed 2024); Generate (60), Kelgusi (59), Snake (45), Makanim (67) and Planets Explorer (4) have candidate repositories whose homepages are vercel.app addresses, not the catalogue's idirak.com subdomains, so they were not guided; Qutadghu Bilig (86)'s Bilik repository is unchanged since it was found to be template-only.
- Sixth guide batch, culture, heritage and children: new Uyghur and English guides for Uyghur Scholar (15), Forum (30), Neqish (66), Fashion (73), Uyghur Sketchbook (82), Mimar (83), Car Race (89) and Kidsbook (90), each checked against the repository that serves its address (uyghurlar, uyghur-scribes, traditional-decorative-, culture, sketchbook, Mimar, oasis-racers, moonlit-book). 58 tools now carry a guide, 54 with steps, FAQ and English; `check:seo-pages` covers all 54.
- Correction to batch 5: munber.idirak.com is served by the uyghur-scribes repository — a Supabase-backed diaspora writing space and forum — not by the old munber prototype, so Forum (30) now has a guide.
- Catalogue corrections from batch 6: tool 82's English name "Uyghur Coloring Book" is now "Uyghur Sketchbook" and its count is 31 watercolour drawings, not 25 line-art illustrations; Neqish (66) is described as a motif and doppa-symbol reference rather than a design platform; Uyghur Scholar (15) and Forum (30) descriptions now say what the sites hold.
- Owner follow-ups from batch 6: Uyghur Cuisine (1) links to risale.netlify.app, but the taamlar repository's canonical host recipe.idirak.com has no DNS record — confirm which build is live; Characters (33) links to haraktir.netlify.app while the haraktir README names haraktir.idirak.com (no DNS) and the repository homepage is haraktir.vercel.app; Classic Player (91) is kuy.idirak.com, but the only player repository found (aura-stream) is player.idirak.com; Rhythm Game (42)'s README still has a placeholder live link and claims 50 levels; Forum's Write page keeps stories in the browser only, so readers never see them; the Sketchbook's Uyghur wall labels are still empty (English drafts only); several Kidsbook texts are marked as first drafts awaiting a native reader.
- Fifth guide batch, everyday utilities: new Uyghur and English guides for World Clock (9), Budget Manager (21), Stay Healthy (23), Crypto Market (25), Power QR (35), Ramadan Assistant (38), Speed Test (53), Uyghur Calendar (69) and Map (75), each checked against its own repository (map, calendar-app, waqit, maliye, saghlam, crypto-bazaar, speed, Ramzan, qrcode-global-creator). 50 tools now carry a guide, 46 of them with steps, FAQ and English; `check:seo-pages` covers all 46.
- Owner follow-ups from batch 5: Ramadan Assistant is hard-wired to Ramadan 1447 (19 Feb – 20 Mar 2026) and shows fixed sample prayer times per city (its guide says so and points to World Clock); Power QR's URL shortener creates `/s/…` links with no matching route; World Clock's on-page FAQ still describes Supabase accounts, but the app has no sign-in; Stay Healthy keeps passwords in plain text in localStorage, and its Progress page charts sample data rather than the user's.
- Fourth guide batch, games and design: new Uyghur and English guides for Greeting Cards (2), Background Remover (3), Word Chain (8), Doors (74), Yipek Meydani (76), Motor Game (77), Chin Tömür Batur (84) and Operation Safe Return (94), from WarisWorks/tebrik, tegsiz, sozzenjir, doors, meydan, motor-musabiqe, chintumur and mergen. 37 tools now have full bilingual guides, all covered by `check:seo-pages`.
- Catalogue corrections found while verifying: tool 3's English name "Borderless" is now "Background Remover" (تەگسىز removes image backgrounds); tool 42's English name "Image Game" is now "Rhythm Game" to match رېتىم- ئويۇن; Doors is described as the cultural-heritage site it is; Mimar's description no longer promises rotatable 3D buildings while its README says the current models are placeholders.
- Still unverified: Wallpaper (39) — its catalogue line says "downloadable", but the teglik repository is a landing page with previews and no downloads; Riwayet (17) and the Weten (55) entry — their repositories do not match (weten deploys Ziyaret).
- Third guide batch, education and faith: new Uyghur and English guides for Trace & Write (5), Wisdom Treasury (6), Kitaphumar (37), Anatomy Studio (78), Circuitz (80), Seed Atlas (88) and Iman Noor Quran (98); steps, English and FAQ for KeyDrill (7). Facts come from WarisWorks/depter, hekimet, konupka, kitaphumar, anatomy, circuitz, seed (including its own Uyghur crop names) and quran (the Quran text, translations and recitation come from the Quran Foundation, and the guide says so). 29 tools now have full bilingual guides; `check:seo-pages` covers all of them.
- Skipped pending owner review: Mimar (83) — its README says the 3D models currently shown are placeholders, not Uyghur buildings, while its catalogue line promises eight rotatable buildings; Qutadghu Bilig (86) and Dunyarim (57) — their repositories are starter templates that do not document the live product.
- Second guide batch, the Uyghur AI tools: new Uyghur and English guides for AI Chat (28) and Zaman Idrak (46); steps, English and FAQ for Yardem (71) and AI Model (70); English and steps for Oghuz AI (10), Idirak search (12) and ASR (51). Facts were checked in WarisWorks/uyghur-ai (chat.idirak.com), zamanai, yardem and uyghurai-studio (model.idirak.com); the three tools without a matched repository only received translations of their existing text. AI Model's guide, catalogue line and Uyghur AI hub summary no longer say its models can be tried or customized — model.idirak.com documents eight planned models with a waitlist, which the homepage calls unreleased concepts. These pages now have 273–427 visible words (median 316); `check:seo-pages` covers 21 guided tools.
- Not covered: Atlas AI (14) — its repository `etlesai` is a blockchain landing-page template, not the image generator the catalogue describes; Ulan AI (16) — its repository points to other domains. Both need the owner to confirm what the live sites do.
- Expanded the tool guides for the featured directory tools: new Uyghur and English guides for 12 Muqam (92) and Oyun Idirak (63); numbered steps, English translations and extra FAQ for Voice to Text, Translation Hub, OCR Scanner, Text to Speech, Imla, Names Dictionary, Elipbe, Betim and AI OCR. Every new fact was checked against the tool's own repository (muqam, sunny-play-hub, ai-terjime, uyghur-ocr, tts, imla, isim, elipbe2026, betim) or its captured homepage. Featured tool pages rose from a median of about 64 to 309 visible words. `check:seo-pages` now verifies FAQ schema, visible answers and numbered steps for all 15 guided tools in both languages, and no longer mistakes "Oyun Idirak | Idirak" for a duplicated brand suffix.
- Open questions for the owner: Dictionaries (36, sozluk.tilim.net) opens a children's learning app rather than a dictionary collection, so its guide was left unchanged; the translator's own metadata claims "100+ languages" while its code lists 11 plus auto-detect; the `oyun` repository is heroes.idirak.com, and oyun.idirak.com is built from `sunny-play-hub`.
- Resolved PR #84's `PROGRESS.md` conflict with `main`, preserving the homepage/search notes, links-list record, Bing verification status, and all previous session history.
- Reordered the homepage: Hero → Tools directory → Core projects → AI ecosystem → Featured products → Connected tools → AI services → AI videos → Games → Chrome extensions → Statistics → Testimonials → AI model plans → Getting started → FAQ → Newsletter. The `#community` anchor now points at Testimonials.
- The unfiltered directory now opens with 12 featured Uyghur tools (`lib/directory-order.ts`): Voice to Text, Translation Hub, OCR Scanner, Text to Speech, Imla, Names Dictionary, Elipbe, Dictionaries, Betim, AI OCR, 12 Muqam, Oyun Idirak. New additions follow, newest first, then the catalogue. Category filters keep catalogue order; directory search is ranked with the shared `searchContent` scorer, so name matches lead ("OCR" → OCR Scanner, AI OCR).
- Limited the NEW badge to the nine tools added since August 28 (ids 89–97; 50 stale flags removed). The Games showcase now shows Oyun Idirak, then the newest games (Ziyaret, Ink Wave, Ink — Turf Battle…), then the rest. Added four ordering tests (174 pass).
- Created `LINKS-LIST.MD` with the main website and all 97 catalogue URLs, English/Uyghur names, and the current directory order; checked completeness and URL uniqueness against the source catalogue.
- Confirmed the deployed Bing meta verification code and authenticated property access; re-submitted the canonical sitemap and observed its September 27 Submitted / Processing status.
- Rebuilt the Uyghur AI keyword pages as one bilingual hub: `/uyghur-ai` (English) and `/suniy-idrak` (Uyghur) with reciprocal hreflang, sub-60-character titles, share images, and CollectionPage/Breadcrumb/FAQ JSON-LD backed by the visible FAQ. Replaced the Uyghur page's arbitrary first six catalogue entries (Map, Doors, Fashion…) and the English page's unfiltered 97-tool list with 15 AI tools grouped by capability, linked to their detail pages, plus eight Uyghur AI articles. Fixed the English page's duplicated `| Idirak | Idirak` title.
- Declared the correct `<html lang dir>` on the two single-language hub pages for cookieless crawlers without changing the visitor's language preference; the header language button opens the translation there.
- Linked the hub from the homepage FAQ, the AI category page and AI articles; removed the 55-phrase site-wide `keywords` meta tag; broadened the Organization `knowsAbout`; added the Uyghur hub to `llms.txt` and sitemap language alternates. Added hub assertions to `check:seo-pages` and two route-table tests (170 tests pass).
- Completed the requested pre-push cleanup of unused media, unreachable components, obsolete template data and unused dependencies; see `docs/reviews/2026-09-27/cleanup.md`.
- Added `check:assets` to prebuild, covering source/CSS/manifest references and generated video posters; verified that missing files fail the check.
- Verified every retained public file against the local production server and confirmed the catalogue is unchanged.
- Moved the directory after the hero, replaced inactive hero controls with real shortcuts/search, and exposed compact laptop navigation with Games.
- Added bilingual article search with lazy metadata loading, ranked multiword matching, loading/error/empty states, and native keyboard Close behavior.
- Added verified bilingual guides, steps, examples and language-matched FAQ schema for tools 79, 95, 96 and 97. Corrected Ink Wave to 6-on-6.
- Deferred the ecosystem animation and replaced the featured text animation with native Web Animations; pause both outside visible desktop use. Fixed theme synchronization and all five full-lint errors.
- Prevented the floating Support widget from covering mobile navigation and search controls.
- Recorded production-build mobile-width measurements and validation in `docs/reviews/2026-09-27/discovery-guides-performance.md`.
- Distinguished submitted directory URLs from the standalone app homepages: Google already indexes Bulbulbagh, while the actual Seyah, Seyah Purkush, and Ziyaret roots remain unknown to Google. Inspected these through the verified Domain property without additional submissions.
- Submitted indexing requests for `https://www.idirak.com/tools/95`, `/tools/96`, and `/tools/97` on September 27 at the user's explicit request. Google confirmed each URL was added to its priority crawl queue; indexing remains pending.
- Rechecked production after the user's push/deployment: the full SEO audit now passes, all five previews match their approved files, and Google's live test confirms the new `/tools/95` page is indexable with valid breadcrumbs.
- Checked the public release and signed-in Search Console on September 27. Confirmed the main site opens, identified the older deployed catalogue/SEO version, and verified the correct `www` property's sitemap and indexing reports; see `docs/reviews/2026-09-27/seo-release-check.md`.
- Added crawlable internal Details links to shared directory cards while preserving external launch links; disabled detail prefetching for the full catalogue.
- Corrected duplicate title suffixes, improved five bilingual category introductions, used PNG index share images, and allowed large search image previews.
- Added a visible bilingual homepage FAQ backed by the same data as its JSON-LD, replacing stale hidden questions and the partial homepage collection schema.
- Added visible tool screenshots, matching application schema, and Home → Tools → Category → Tool breadcrumbs; allowed framework asset crawling and removed unsupported article modification dates.
- Added `check:seo-pages` to validate real rendered HTML and four SEO regression tests; verified the production build and mobile English/Uyghur interactions.
- Replaced Bulbulbagh's preview with the supplied screenshot and added captured previews for Seyah, Seyah Purkush, Ziyaret, and Mergen. All five are 640 × 400 JPEGs, totaling about 184 KB.
- Registered all four missing previews and reconciled the health manifest to 97 entries. Versioned Bulbulbagh's image URL after the browser retained the old immutable-cached image.
- Added Seyah (`Ink — Turf Battle`), Seyah Purkush (`Ink Wave`), and Ziyaret (`Journey to the Homeland`) as game tools 95–97, with source-backed bilingual descriptions, icons, new badges, and game-card themes.
- Regenerated the 97-project catalogue and updated the newsletter catalogue-count assertion; verified all three destinations and 16 Games cards on both local language homepages.
- Added Mergen (`https://mergen.idirak.com/`) as game tool ID 94 with its verified bilingual title, first-person 3D game description, crosshair icon, and green game-card theme.
- Regenerated the 94-project catalogue and updated the newsletter catalogue-count assertion; verified 13 Games cards and the Mergen destination on both local language pages.
- Converted the supplied 4442 × 2248 Welspit PNG into a centered 640 × 400, 60 KB JPEG preview and registered it in the health manifest.
- Added Welspit (`https://welspit.idirak.com/`) as game tool ID 93 with bilingual copy, a mountain icon, and a blue/cyan game-card theme.
- Regenerated the public 93-tool catalogue and updated the newsletter catalogue-count assertion.
- Replaced the Risale/Uyghur Cuisine thumbnail with the supplied site image while retaining its existing catalogue URL and `uyghur-cuisine` preview slug.
- Added the supplied Twelve Muqam image to tool 92 without changing the separate Classic Player entry.
- Created the professional bilingual About page at `/about`, including SEO metadata, AboutPage structured data, responsive RTL/LTR layouts, and an optional support section wired to the shared Ko-fi URL.
- Added About to the footer and sitemap, and added regression tests for catalogue-backed cards and the single existing floating Ko-fi widget.
- Replaced Screenshot X with YOMI — Japanese Reader in the Chrome extensions section, including bilingual copy, a language icon, and the verified Chrome Web Store link.
- Pushed and merged the YOMI update through PR #74, confirmed Vercel production success, and checked both live language pages and the previously released Winil detail page.
- Added Kidsbook (`https://kidsbook.idirak.com/`) as tool ID 90 using the existing catalogue and card design.
- Added Winil (Muqam) (`https://winil.vercel.app/`) as tool ID 91 in Culture, with a static screenshot and bilingual music-player description.
- Regenerated the public catalogue and updated the newsletter test's expected project count.
- Created `PROJECT.md` and this progress journal for future sessions.
- Added the Kidsbook website screenshot and registered it in the shared preview manifest.
- Reviewed the local and live main site, tested core directory/workspace interactions, and documented eight prioritized findings with screenshots.
- Reduced the homepage's video and card rendering costs; added regression coverage for offscreen cleanup, fast scrolling, streaming cache behavior, and cache migration.
- Verified English/Uyghur pagination, filtering, previews, mobile playback, and desktop autoplay; completed and served a production build locally.
- Made the directory page size responsive, added numbered pagination with a URL page parameter, and covered the paging helpers with tests.
- Pointed every in-page tool-directory link at `#products` and added a test that fails on any anchor without a matching element.
- Added a shared focus trap for the search dialog and mobile menu, with arrow-key and Enter selection in search results.
- Repointed tool 90 from `kidsbook.idirak.com` to `aynuri.idirak.com`, carrying its slug, thumbnail, health entry, and generated catalogue across.
- Renamed tool 91 to `كىلاسسىك قويغۇچ` / `Classic Player` and moved it to `kuy.idirak.com`, carrying its preview screenshot and health entry to the new slug.
- Added the separate Twelve Muqam site (`https://muqam.idirak.com/`) as tool 92 in Culture, with bilingual copy and a music icon.
- Built the `/tools` catalogue index: every project on one page, grouped by category, with SEO metadata, CollectionPage and breadcrumb structured data, a sitemap entry, and links from the homepage directory, the footer, and the category index.
- Replaced the `/tools` hero with a full-bleed AI treatment: scanning neural lattice, auroras, gradient headline, live index readout, and a counter-rotating category constellation around a glowing core, drawn entirely in CSS.

## In Progress
- No active implementation work for the bilingual-preview request; the fix is pushed and verified live.

## Remaining / TODO
- Configure and verify `idirak.com` custom domains for the eight remaining hosting projects documented in `docs/DOMAIN_CONSOLIDATION_2026-10-10.md`; preserve their existing URLs until DNS, production assignment and HTTPS checks pass. Redirect old Tilim addresses after the transition is stable, without renewing `tilim.net`.
- Verify the complete live hub release in both languages and measure on a real phone; monitor Bing's refreshed sitemap processing.
- Verify and expand more tool guides, including English translations for the older Uyghur-only entries.
- Investigate the previous default Turbopack build stall and remaining build warnings separately; Webpack builds complete.

## Known Issues
- Full lint reports the existing `react-hooks/set-state-in-effect` error in `app/articles/page.tsx:473`; the October 4 build-fix source files pass targeted lint. The default Turbopack build previously stalled; `npm run build -- --webpack` succeeds. The latest build warns about the inferred workspace root, 1168 redirects, and old Browserslist data. Earlier builds also reported a nonfatal Google Fonts fetch failure for two social-image glyphs in this network-restricted environment.
- The reported iPhone Chrome crash was consistent with memory pressure; its exact cause was never confirmed from device logs, but the user has since confirmed the deployed directory works on the affected iPhone.
- A malformed generated development manifest temporarily caused 500 responses during review. It was backed up and repaired, and the affected routes were successfully rechecked. The original corruption's cause was not established.

## Technical Decisions
- Use `idirak.com` as the primary domain for every tool. Do not purchase or renew additional domains. Tilim's verified production CNAME is DNS-only in Cloudflare; retain old working addresses during transition and use provider-confirmed DNS targets for future migrations.
- A healthy saved screenshot is available in every directory UI language. `shotLanguage` records the captured content; it no longer hides cards. Captures still prefer Uyghur and preserve previous good files when a refresh fails or has a language mismatch. This supersedes the October 3 display restriction.
- The header alone has a 100rem maximum width with responsive 1.25–2.5rem gutters. Brand, navigation and utility groups keep their intrinsic widths, and the tagline does not wrap. Existing 1024px compact navigation and 1536px full navigation breakpoints remain; verified both languages and the additional Home control on inner pages.
- Delete assets only after checking module reachability, CSS/data/metadata references and generated filenames. Keep PWA/verification files and the complete active screenshot manifest. Asset validation reports missing files but does not automatically prune files.
- Preserve the full promotional content after the directory; use direct shortcuts instead of a nonfunctional hero demo.
- Load article metadata only on search open. Keep full article bodies out of the search bundle.
- Render translated tool FAQ content and JSON-LD together in ToolView so client-side language changes remain consistent.
- Use visibility, page visibility, desktop width and reduced-motion preferences to gate decorative loops; avoid downloading the Framer Motion name animation on initial/mobile load.
- Share FAQ copy between visible content and JSON-LD, derive counts from the catalogue, and keep complete collection schemas on the unpaginated index/category pages.
- Use ordinary internal links for tool discovery without prefetching all detail routes. Match screenshot and breadcrumb schema to the visible detail page.
- Apply one crawler policy to public pages and rendering assets, excluding APIs. Omit article modification dates until the content source records real updates.
- Registered Seyah, Seyah Purkush, and Ziyaret in the shared Games category so they appear in both the Tools directory and homepage Games section. Used each public site's title, metadata, and visible copy for names and descriptions; kept the two ink games as distinct entries.
- Registered Mergen in the canonical `tools` array so all existing catalogue consumers inherit the new game. Omitted decorative title quotation marks to keep its Uyghur name within the existing social-card layout's verified 24-character limit.
- Added Welspit only to the canonical `tools` array because the Tools directory, Games category, homepage Uyghur Games section, search, workspace, sitemap metadata, and newsletter catalogue all derive from it.
- Used the linked page's title, `چۈشۈش — تەڭرى تاغ قىيا مۇسابىقىسى`, as the source for the bilingual `Descent` name and Tianshan cliff-racing description; its supplied image is center-cropped to the shared 16:10 preview ratio so the title and both riders remain visible.
- Preserved the latest catalogue split: tool 91 is Classic Player at `kuy.idirak.com`, while the supplied Muqam screenshot belongs to tool 92 and the `muqam` preview key.
- Kept Risale's existing `uyghur-cuisine` slug and fitted the supplied wide screenshot into 640 × 400 with narrow background-matched padding so none of the page content was cropped.
- Kept `/about` as the requested canonical route and followed the existing client-side language context used by non-locale routes; selected ecosystem cards read names, descriptions, categories, icons, and URLs from `projectRegistry`.
- Reused `SOCIAL_PROFILES.koFi` for the inline CTA and left the root-layout `BmcWidget` unchanged, so the page complements rather than duplicates the floating support control.
- Appended the entry to preserve existing IDs and catalogue/newsletter order.
- Reused the Education category, `BookOpen` icon, and new-tool badge.
- Derived the description from the public Kidsbook page's metadata, which identifies it as Uyghur illustrated stories.
- The shared registry supplies the new entry to the directory, search, category pages, tool detail route, sitemap, and newsletter catalogue.
- Use bounded pagination instead of accumulating all cards during scrolling. Preserve preview screenshots and search across the full catalogue.
- Previews expose no native controls; mobile/reduced-motion devices hold the poster frame. Removing `src` and calling `load()` releases offscreen media; pausing alone is insufficient. Process the last batched visibility entry and ignore callbacks after cleanup.
- Service worker cache version v4 retires the previous media-containing cache. Streaming media bypasses the worker, and ordinary response/cache consumers run concurrently.

## Next Recommended Tasks
1. Configure and verify the eight remaining custom domains on their actual Vercel/Netlify projects, then update catalogue and application canonical URLs together.
2. Monitor Tilim's new origin and add old-domain redirects after the transition is stable; do not renew `tilim.net`.
3. Continue live bilingual hub/indexing checks, real-phone performance review and the separate build-warning investigation.

## Session History

### 2026-09-09

**Goal**
Add `kidsbook.idirak.com` to the tools section.

**Completed**
- Inspected the existing catalogue, registry, directory components, and project documentation.
- Read the Kidsbook page's public metadata and added a bilingual Education entry.
- Regenerated `public/llms.txt` with 90 tools and 19 Education entries.
- Updated the existing newsletter catalogue-count assertion from 89 to 90.
- Verified all 120 tests, `npm run typecheck`, `npm run prebuild`, targeted ESLint, and `git diff --check`.

**Files Changed**
- `lib/constants.ts`
- `public/llms.txt`
- `scripts/newsletter-rotation.test.mjs`
- `PROJECT.md`
- `PROGRESS.md`

**Important Notes**
- `PROJECT.md` and `PROGRESS.md` did not previously exist; this journal starts with the current session.
- No deployment was performed.

**Next**
- Deploy through the normal release workflow and confirm the live listing.

### 2026-09-09 — Kidsbook preview

**Goal**
Add a website preview to Kidsbook, matching the other tool cards.

**Completed**
- Captured the fully rendered public Kidsbook page and saved a 640 × 400 JPEG thumbnail.
- Added the `kidsbook` entry to the shared health manifest while preserving all other entries.
- Confirmed the local tools directory displays the screenshot, the correct link, and the bilingual catalogue entry.
- Verified the JPEG, all 27 existing capture/manifest tests, and `git diff --check`.

**Files Changed**
- `public/shots/kidsbook.jpg`
- `public/project-health.json`
- `PROJECT.md`
- `PROGRESS.md`

**Important Notes**
- The screenshot was captured through the connected browser. HTTP status is recorded as `null` because the browser capture API did not expose a response status; the rendered page was visually verified.
- Existing shared card components automatically display the preview; no component changes were needed.
- No deployment was performed.

**Next**
- Deploy the catalogue and preview together through the normal release workflow.

### 2026-09-09 — UI/UX and function review

**Goal**
Check the current website's interface, user experience, and core functionality.

**Completed**
- Reviewed the local English homepage at 1440 × 1000 and 390 × 844, plus the live English homepage and Uyghur switch.
- Confirmed three missing directory anchor targets on both local and production pages.
- Tested search, category/empty states, mobile navigation, global-search keyboard behavior, workspace search, and favorite persistence; removed the test favorite afterward.
- Confirmed seven local page/asset routes return 200 and newsletter invalid inputs return 400/403 without creating a subscription.
- Ran all 120 tests, TypeScript, full lint, and prebuild validation; attempted but stopped a stalled production build.
- Repaired a malformed generated development manifest and successfully repeated affected HTTP checks.
- Created the review report and retained desktop/mobile screenshots.

**Files Changed**
- `UI_UX_REVIEW.md`
- `docs/reviews/2026-09-09/desktop.png`
- `docs/reviews/2026-09-09/mobile.png`
- `PROGRESS.md`
- Generated, ignored `.next/dev/prerender-manifest.json` repaired locally.

**Important Notes**
- No UI/source fixes or deployment were made as part of this review.
- Lint failures are in `components/design/Hero.tsx`, `components/ui/ThemeToggle.tsx`, and `components/ui/ZoomTextTunnel.tsx`.
- Production still shows 89 tools; the local Kidsbook addition makes 90.
- Browser extension attributes explain the observed hydration warning; do not treat it as a confirmed application defect.
- Browser testing may leave Kidsbook in the local workspace's recently opened list; its test favorite was removed.
- Real email delivery, external app flows, uploads, and full performance/light-theme/accessibility audits remain untested.

**Next**
- Address the prioritized findings in `UI_UX_REVIEW.md`, starting with links and inactive controls.

### 2026-09-09 — Prepare GitHub push

**Goal**
Commit and push the Kidsbook addition, preview, and review documentation at the user's request.

**Completed**
- Reviewed all pending changes and confirmed they belong to this session's work.
- Fetched GitHub and confirmed the current branch matches its upstream before adding the new commit.
- Prepared the catalogue, thumbnail, manifest, newsletter count assertion, project notes, review report, and screenshots for one commit.
- Confirmed `git diff --check` passes; prior validation results and unresolved review findings remain recorded above.

**Files Changed**
- `lib/constants.ts`
- `public/llms.txt`
- `public/project-health.json`
- `public/shots/kidsbook.jpg`
- `scripts/newsletter-rotation.test.mjs`
- `PROJECT.md`
- `PROGRESS.md`
- `UI_UX_REVIEW.md`
- `docs/reviews/2026-09-09/desktop.png`
- `docs/reviews/2026-09-09/mobile.png`

**Important Notes**
- Push destination: `origin/claude/project-screenshots-initial` in `WarisWorks/idirak`.
- This commit adds Kidsbook and review documentation. The review's UI fixes remain outstanding, and the production build is still unverified.
- Pushing this branch is separate from merging into `main` and confirming production deployment.

**Next**
- Verify the remote branch matches the commit, then follow the normal review/release workflow.

### 2026-09-10 — Mobile scrolling crash

**Goal**
Investigate iPhone Chrome repeatedly displaying “Can't open this page” while scrolling through the tools directory, and reduce the site's resource use.

**Completed**
- Identified seven autoplaying videos without offscreen cleanup, 90 simultaneously rendered tool cards with forced 3D/glow layers, and a service worker that awaited a full response cache write before returning video responses.
- Added a shared viewport-managed video component with small posters (about 203 KB combined), native controls, no mobile/reduced-motion autoplay, and media release when offscreen or hidden.
- Handled batched fast-scroll visibility changes and late callbacks after cleanup; regression tests cover these lifecycle cases.
- Limited the homepage directory to 12 cards per page, with bilingual navigation, focus management, immediate scrolling, and filter/search reset to page one.
- Removed forced 3D card transforms and disabled glow layers/shadows on mobile and coarse pointers.
- Bumped the service-worker cache to v4, excluded media/range/API/RSC requests, and made ordinary cache writes independent of network response delivery.
- Verified all 127 tests, TypeScript, targeted lint, prebuild checks, and a production build with Webpack. Full lint still reports the same five pre-existing errors.
- Tested all eight English directory pages (12 cards on pages 1–7, six on page 8), 19 Education results across two pages, Kidsbook search/preview, empty/clear states, and Uyghur pagination.
- Verified native mobile video play, offscreen release after fast scrolling, desktop viewport autoplay, and no horizontal overflow at 390 × 844. Also served the production build locally and checked Uyghur pagination with all seven videos unloaded in the tools section.
- Saved a production-build mobile screenshot in `docs/reviews/2026-09-10/mobile-directory.png`.
- Fetched GitHub and fast-forwarded to main commit `87f7184`, preserving the latest content-use/footer changes alongside this fix. Main already contains the earlier Kidsbook work via PR #71.

**Files Changed**
- `components/sections/Projects.tsx`
- `components/sections/AIVideos.tsx`
- `components/sections/Services.tsx`
- `components/ui/ViewportVideo.tsx`
- `components/ui/BorderGlow.tsx`
- `components/ui/BorderGlow.css`
- `lib/viewport-video.ts`
- `public/sw.js`
- `public/assets/ai-v/v-1-poster.jpg` through `v-6-poster.jpg`
- `public/assets/services/service-3-poster.jpg`
- `scripts/viewport-video.test.mjs`
- `scripts/service-worker.test.mjs`
- `docs/reviews/2026-09-10/mobile-directory.png`
- `PROJECT.md`
- `PROGRESS.md`

**Important Notes**
- Memory pressure is the working diagnosis, not a confirmed device crash cause. Chrome viewport testing does not reproduce an iPhone's WebKit process or memory limit. The user reported version `26.6.1` without a model.
- [WebKit's layer guidance](https://webkit.org/blog/8262/visualizing-layers-in-web-inspector/) describes the memory cost of extra compositing layers. [MDN's response cloning guidance](https://developer.mozilla.org/en-US/docs/Web/API/Response/clone) explains buffering when cloned response consumers run at different speeds.
- Source changes are intended for `origin/claude/project-screenshots-initial`; pushing this branch does not itself confirm deployment to `idirak.com`.
- The normal build command still uses Turbopack. The verified build command is `npm run build -- --webpack`; no build configuration or dependencies were changed.
- Existing browser-extension hydration/message-channel errors appeared during browser checks. They are separate from the native iPhone crash report.

**Next**
- Deploy this fix and reload the affected mobile browser so both the page and service worker update. Scroll down/up repeatedly, visit later tool pages, and try one video before returning to the tools. If the crash persists, collect the iPhone model and device crash diagnostics.

### 2026-09-10 — Winil music player

**Goal**
Add `https://winil.vercel.app/` to the tools directory with the established website-preview treatment.

**Completed**
- Inspected the public site, which is branded Muqam and provides a 3D vinyl player for Uyghur music; confirmed HTTP 200 and the rendered player.
- Appended tool ID 91 as `Winil (Muqam)` / `مۇقام پىلاستىنكا قويغۇچ`, using the existing Culture category, a record icon, and a new-tool badge.
- Captured a static 640 × 400 JPEG (18,473 bytes) and registered `winil-muqam` in the preview manifest without changing existing entries.
- Regenerated the public catalogue for 91 tools and three Culture entries; updated the newsletter count assertion.
- Verified all 127 tests, TypeScript, targeted lint, prebuild, `git diff --check`, and `npm run build -- --webpack`.
- Served the production build locally and verified English/Uyghur search, the loaded preview, the correct external link opening in a new tab, and no horizontal overflow at 390 × 844.
- Fast-forwarded to main commit `dc540be` (PR #72). Separately confirmed the earlier mobile fix is present in production: 12 rendered directory cards, zero autoplay video attributes, and service-worker cache v4.

**Files Changed**
- `lib/constants.ts`
- `public/project-health.json`
- `public/shots/winil-muqam.jpg`
- `public/llms.txt`
- `scripts/newsletter-rotation.test.mjs`
- `PROGRESS.md`

**Important Notes**
- The English name includes both the supplied Winil hostname and the site's Muqam branding so either name is searchable. The registry derives slug `winil-muqam` and detail route `/tools/91`.
- The main directory uses a static thumbnail; the external 3D application opens separately through the existing card link.
- Push destination remains `origin/claude/project-screenshots-initial`. Winil is not yet confirmed in production; the earlier mobile fix still needs confirmation on the affected iPhone.

**Next**
- Merge/release the Winil listing and confirm it on the live site.

### 2026-09-10 — YOMI Chrome extension

**Goal**
Remove Screenshot X from the Chrome extensions section and replace it with the extension at the supplied Chrome Web Store link.

**Completed**
- Verified the official store listing identifies extension `kajdnjfigiecphionlefgkbmanmfnpfb` as YOMI — Japanese Reader, with local furigana, Kana/Romaji conversion, and offline support.
- Replaced extension card 6 with YOMI, added English and Uyghur names/descriptions, and replaced the camera icon with the existing Languages icon.
- Used the supplied store URL without its sharing query parameter; retained the eight-card layout, styling, and accessible external-link behavior.
- Verified all 127 tests, TypeScript, targeted ESLint, prebuild validation, and `git diff --check`.
- Checked local server-rendered `/en` and `/ug` pages: both return HTTP 200 with eight extension cards, localized YOMI content and store links, and no Screenshot X listing or old extension URL.

**Files Changed**
- `components/sections/ChromeExtensions.tsx`
- `PROGRESS.md`

**Important Notes**
- Chrome extension entries live in the section component, separately from the main 91-tool catalogue; no catalogue or generated `llms.txt` changes were needed.
- No deployment was performed. This content update did not rerun a full production build or full-project lint; existing lint/build notes remain above.
- Source: [YOMI — Japanese Reader on Chrome Web Store](https://chromewebstore.google.com/detail/kajdnjfigiecphionlefgkbmanmfnpfb).

**Next**
- Release the extension update through the normal workflow and verify both language versions on the live site.

### 2026-09-10 — Publish YOMI to GitHub and Vercel

**Goal**
Push the extension update to GitHub and deploy it to Vercel production at the user's request.

**Completed**
- Fetched GitHub and fast-forwarded to `main`; the earlier Winil change was already merged through PR #73 and had a successful production deployment.
- Committed the YOMI update as `2ea775d` and pushed `origin/claude/project-screenshots-initial`.
- Created [PR #74](https://github.com/WarisWorks/idirak/pull/74), waited for successful Vercel, Netlify, and GitGuardian checks, and merged it into `main` as `72a5f7d`.
- Confirmed the Vercel production deployment for that exact merge commit completed successfully: [deployment](https://idirak-mwmb7kcjb-warisworks-projects.vercel.app).
- Verified `https://www.idirak.com/en` and `/ug` show eight extension cards, the localized YOMI title and description, and the correct accessible store link; neither page contains Screenshot X or its old store ID.
- Confirmed the live `/tools/91` page contains Winil and its external URL.
- Documented the existing GitHub-to-Vercel production workflow in `PROJECT.md`.

**Files Changed**
- `components/sections/ChromeExtensions.tsx` (released through PR #74)
- `PROGRESS.md`
- `PROJECT.md`

**Important Notes**
- The source change is deployed on `main`. The subsequent release-journal update is saved on the persistent `claude/project-screenshots-initial` branch.
- The prior 127 tests, TypeScript, targeted lint, and prebuild checks passed; remote preview/production builds provide release validation. Existing full-lint findings and iPhone retesting remain outstanding.
- No deployment configuration, environment variables, or secrets were changed.

**Next**
- Retest mobile scrolling on the affected iPhone, then address the existing UI/UX review findings.

### 2026-09-10 — Responsive directory pagination

**Goal**
Reconsider the eight-page directory that the mobile memory fix introduced, keeping the card count bounded on phones without making desktop readers click through eight pages.

**Completed**
- Extracted the paging maths into `lib/directory-pagination.ts`: page count, page clamping, and the collapsed number list with `"gap"` markers.
- Made the page size follow the viewport through `useSyncExternalStore` — 12 cards below 1024 pixels, 24 at or above it — so the server and first client render agree and a rotation re-renders.
- Added numbered page buttons beside previous/next, an `aria-current` page marker, a screen-reader-only live page status, and a `p` search parameter so a page survives a reload and can be shared.
- Laid the pager out as a grid: numbers on their own row with previous/next beneath on narrow screens, a single centred row from 640 pixels up, and scoped away the under-480-pixel full-width button rule.
- Added seven paging tests (134 total), and verified TypeScript, targeted lint, prebuild checks, and a Webpack production build.
- Checked `/en` and `/ug` at 390 × 844 and 1440 × 900: 12 cards over eight pages on mobile, 24 over four on desktop, correct right-to-left pager order, no horizontal overflow, and screenshots in `docs/reviews/2026-09-10/`.

**Files Changed**
- `lib/directory-pagination.ts`
- `components/sections/Projects.tsx`
- `app/globals.css`
- `scripts/directory-pagination.test.mjs`
- `docs/reviews/2026-09-10/directory-pagination-{mobile,mobile-uy,desktop}.png`
- `PROGRESS.md`

**Important Notes**
- The mobile page size is unchanged, so the memory ceiling behind the reported iPhone crash still holds; only desktops, which have the headroom and the four-column grid, mount more cards.
- A shared `?p=` link resolves to a different slice on a phone than on a desktop because the page size differs by viewport.

**Next**
- Release through the normal workflow, then confirm the pager and the earlier scrolling fix on the affected iPhone.

### 2026-09-10 — Tool directory anchors

**Goal**
Repair the “all tools” links that pointed at `#projects`, an id no page defines, after the responsive pager shipped in PR #76.

**Completed**
- Retargeted all five references to `#products`: the CTAs in `AIEcosystem`, `Benefits`, and `Pricing`, the tool detail page's “All Tools” link, and the stale `navigation` constant.
- Added `scripts/page-anchors.test.mjs`, which pairs every in-page anchor with an element that carries the id, covering plain attributes, interpolated locale prefixes, and nav `url` fields while ignoring JSON-LD `@id` fragments. Confirmed it fails when `#projects` is reintroduced.
- Verified 137 tests, TypeScript, targeted lint, and prebuild checks.
- Drove the three visible homepage CTAs and the tool page's back link in a browser: each lands with the directory at the top of the viewport.

**Files Changed**
- `components/sections/AIEcosystem.tsx`
- `components/sections/Benefits.tsx`
- `components/sections/Pricing.tsx`
- `app/tools/[id]/ToolView.tsx`
- `lib/constants.ts`
- `scripts/page-anchors.test.mjs`
- `PROGRESS.md`

**Important Notes**
- The header navigation was never broken: `components/layout/Header.tsx` carries its own list and already used `#products`. The `navigation` export in `lib/constants.ts` is not imported anywhere; it was corrected rather than removed, since deleting a public constant is a wider change than this fix.
- `scripts/check-links.mjs` only follows outbound URLs over the network, so the new test is where in-page anchors are guarded.

**Next**
- Release through the normal workflow and confirm the “all tools” buttons on the live site.

### 2026-09-10 — Overlay keyboard access

**Goal**
Address the review's keyboard findings: the search dialog let Tab reach the page behind it and ignored the Enter activation its own footer advertises, and the mobile menu could not be closed with Escape.

**Completed**
- Added `lib/focus-trap.ts`, shared by both overlays: it cycles Tab through the live contents of the elements it is given, honours `tabindex="-1"` opt-outs, reports Escape, and restores focus to the opener on release.
- Search now moves a highlight through the flattened result list with the arrow keys, Home, and End, and Enter activates the highlighted anchor, so pages navigate in place and tools still open in a new tab. The list is exposed as a listbox with `aria-activedescendant`, and the highlight resets whenever the query changes.
- The mobile menu takes focus on its first link, keeps Tab inside itself and its trigger, and Escape closes it and returns focus to that trigger.
- Repaired the menu's visibility transition, which flipped halfway through the fade and left the panel unfocusable at the moment it opened.
- Pointed the Collaboration section's "Browse all tools" button at `#products`, the last link from the review's first finding.
- Added nine focus-trap tests (146 total) and verified TypeScript, targeted lint, prebuild checks, and a Webpack production build.
- Drove both overlays in a browser: arrow keys and Enter, Tab containment, Escape, and focus return all behave, on desktop and at phone width. Screenshots in `docs/reviews/2026-09-10/`.

**Files Changed**
- `lib/focus-trap.ts`
- `components/ui/GlobalSearch.tsx`
- `components/layout/Header.tsx`
- `components/sections/Collaboration.tsx`
- `app/globals.css`
- `scripts/focus-trap.test.mjs`
- `docs/reviews/2026-09-10/{search-keyboard-selection,mobile-menu-focus}.png`
- `PROGRESS.md`

**Important Notes**
- The highlight is tracked with `aria-activedescendant` rather than by moving focus, so typing continues to work while the arrow keys walk the results.
- Enter clicks the highlighted anchor rather than routing by hand, which keeps each result's own behavior — including opening a tool in a new tab from a real key press, so the browser does not treat it as a popup.
- The review's remaining findings (hero controls, article indexing, directory placement, navigation breakpoints) are untouched here; the first two are product decisions.

**Next**
- Release through the normal workflow, then decide what the hero's audio and image controls should do.

### 2026-09-11 — Kidsbook moves to aynuri.idirak.com

**Goal**
Point the catalogue's Kidsbook entry at its new address, `https://aynuri.idirak.com/`.

**Completed**
- Changed the tool's URL in `lib/constants.ts`. The registry derives a project's slug from its subdomain, so the directory slug moved from `kidsbook` to `aynuri` on its own, along with the category pages, search, and sitemap entries that read it.
- Renamed the thumbnail to `public/shots/aynuri.jpg` and moved the health manifest entry to the `aynuri` key, keeping the file's sorted order.
- Regenerated `public/llms.txt`; SEO validation still reports 91 projects with unique canonical URLs.
- Verified 146 tests, TypeScript, and prebuild checks, then checked the running site: the directory card and the `/tools/90` page both link to the new address and show the thumbnail, `/shots/kidsbook.jpg` is gone, and no `kidsbook` slug remains in the sitemap.

**Files Changed**
- `lib/constants.ts`
- `public/project-health.json`
- `public/shots/aynuri.jpg` (renamed from `kidsbook.jpg`)
- `public/llms.txt`
- `PROGRESS.md`

**Important Notes**
- The display name is unchanged — English "Kidsbook" and Uyghur "بالىلار كىتابلىرى" — because only the address was requested. If the product is renamed to Aynuri, that is a one-line change in the same entry.
- The thumbnail is the capture taken from the old address. If the site looks different now, refresh it with `npm run shots -- --only aynuri` once the new address is live.
- Anyone following an old `kidsbook.idirak.com` link relies on a redirect at the DNS/host level; nothing in this repository serves that subdomain.

**Next**
- Release through the normal workflow, then confirm the card opens the new address on the live site.

### 2026-09-15 — Professional About page

**Goal**
Create a polished, production-ready `/about` page explaining Idirak's mission, products, principles, and independent support model.

**Completed**
- Built a bilingual English/Uyghur About page using the existing language context, V2 theme tokens, shared header/footer, and restrained responsive visual styling.
- Added mission, work-area, ecosystem, principles, and optional Ko-fi support sections without describing Idirak as a non-profit or registered organization.
- Derived the six selected product cards from `projectRegistry` and reused `SOCIAL_PROFILES.koFi` for the support CTA.
- Added AboutPage and breadcrumb structured data, canonical/social metadata, a sitemap entry, and a bilingual footer link.
- Added regression coverage for shared Ko-fi configuration, the single global floating widget, catalogue-backed cards, and route discoverability.
- Visually checked desktop, 768 px tablet, and 390 px mobile layouts; verified English LTR, Uyghur RTL, light/dark themes, no horizontal overflow, and a functioning floating Ko-fi panel.
- Verified all 131 tests, TypeScript, targeted lint, prebuild validation, and a production Webpack build before synchronizing with the latest `main`.
- Merged the latest `origin/main` and revalidated all 150 combined tests, TypeScript, targeted lint, prebuild checks, and the production Webpack build.
- Pushed the merged implementation directly to `origin/main` as `9a74c76` and verified the remote branch pointed to that commit.
- Confirmed the automatic production deployment serves `/about` with HTTP 200 and the new SEO title.

**Files Changed**
- `app/about/page.tsx`
- `components/about/AboutPageView.tsx`
- `components/about/AboutPageView.module.css`
- `components/layout/Footer.tsx`
- `app/sitemap.ts`
- `scripts/about-page.test.mjs`
- `PROJECT.md`
- `PROGRESS.md`

**Important Notes**
- The inline support CTA complements the existing root-layout Ko-fi widget; no second widget or payment system was added.
- Full-project lint still reports the same five pre-existing errors in `components/design/Hero.tsx`, `components/ui/ThemeToggle.tsx`, and `components/ui/ZoomTextTunnel.tsx`; targeted lint for changed TypeScript files passes.
- Browser console noise came from the connected Chrome extension and matches the existing documented hydration/message-channel behavior, not the About-page implementation.
- The latest `origin/main` was merged before release, preserving its responsive pagination, navigation/search accessibility, preview, and Aynuri updates.

**Next**
- Continue with the remaining UI/UX review items when requested.

### 2026-09-17 — Twelve Muqam site and the Classic Player

**Goal**
Add `https://muqam.idirak.com/` to the tools section as its own listing with a preview, and give the existing 3D vinyl player its new name and subdomain.

**Completed**
- Added tool 92, `12 مۇقام تورى` / `12 Muqam`, in the Culture category with a `Music4` icon, bilingual copy, and the new-tool badge. Its slug derives from the `muqam` subdomain.
- Renamed tool 91 from `Winil (Muqam)` to `كىلاسسىك قويغۇچ` / `Classic Player` and moved it from `winil.vercel.app` to `kuy.idirak.com`, so its slug now derives from the `kuy` subdomain.
- Renamed `public/shots/winil-muqam.jpg` to `public/shots/kuy.jpg` and moved its health-manifest entry, so the vinyl-player capture stays with the player.
- Regenerated `public/llms.txt` for 92 projects and four Culture entries, and updated the newsletter catalogue-count assertion from 91 to 92.
- Verified all 150 tests, TypeScript, targeted lint, prebuild checks, `git diff --check`, and `npm run build -- --webpack`.
- Served the production build locally and confirmed the Culture page lists four cards: `Classic Player` linking to `https://kuy.idirak.com/` with its preview, and `12 مۇقام تورى` linking to `https://muqam.idirak.com/`. `/tools/92` renders with no horizontal overflow at 390 x 844.

**Files Changed**
- `lib/constants.ts`
- `public/project-health.json`
- `public/shots/kuy.jpg` (renamed from `public/shots/winil-muqam.jpg`)
- `public/llms.txt`
- `scripts/newsletter-rotation.test.mjs`
- `PROGRESS.md`

**Important Notes**
- Tool 92 ships without a preview screenshot and falls back to its icon. This session's egress policy blocks every external host, so neither `muqam.idirak.com` nor `kuy.idirak.com` could be requested and no capture was possible. Run `npm run shots -- --only muqam,kuy` from an unrestricted machine to add it.
- Tool 91's health entry keeps `ok: true` so the existing capture still renders, and records `status: null` because the new `kuy.idirak.com` host could not be verified from here.
- Tool 92's description is written from the name alone, as the site could not be read. Confirm or replace it.
- An earlier commit in this session, `fbacdd6`, wrongly treated the two sites as one and repointed tool 91 at `muqam.idirak.com`. This change corrects that.

**Next**
- Confirm both cards open the right site once the production deployment finishes, and capture the Twelve Muqam preview.

### 2026-09-17 — The /tools catalogue index

**Goal**
Put every website link on a single `https://www.idirak.com/tools` page, instead of paging through the homepage directory.

**Completed**
- Found that `/tools` served a 404: the app had `/tools/[id]` and `/tools/category` but no index segment of its own.
- Added `app/tools/page.tsx`, a server component that renders all 92 projects grouped into the 22 registry categories, each section carrying its count and a link to its category page, with a jump-to-category nav above.
- Gave the page canonical, robots, Open Graph and Twitter metadata, plus `CollectionPage` structured data whose `ItemList` names all 92 tools and a `BreadcrumbList`.
- Moved the route into `lib/categories.ts` as `TOOLS_INDEX_PATH` and derived `CATEGORY_BASE_PATH` from it, so the two paths cannot drift.
- Linked the page from the homepage directory ("See all on one page" / "ھەممىسىنى بىر بەتتە كۆرۈش"), the footer, the category index, and the sitemap.
- Added `scripts/tools-index.test.mjs`: seven checks covering the server-component metadata, registry-derived sections, the absence of a pager, the jump-nav/section-id pairing, derived counts, reachability, and the shared path constant.
- Verified all 157 tests, TypeScript, targeted lint, prebuild checks, `git diff --check`, and `npm run build -- --webpack`.
- Served the production build and confirmed 92 unique outbound links, 22 sections, 22 jump chips, no broken anchors, no duplicate ids, `ItemList` of 92, and no horizontal overflow at 1440 x 1050 or 390 x 844, in both Uyghur and English.

**Files Changed**
- `app/tools/page.tsx` (new)
- `scripts/tools-index.test.mjs` (new)
- `lib/categories.ts`
- `app/sitemap.ts`
- `app/tools/category/page.tsx`
- `components/sections/Projects.tsx`
- `components/layout/Footer.tsx`
- `PROJECT.md`
- `PROGRESS.md`

**Important Notes**
- The homepage pager is unchanged. It bounds how many cards a phone holds while scrolling; this page is the unpaged alternative, and it is safe because the card previews are `next/image` thumbnails that stay lazy — 91 of the 92 cards carry one and every one of them loads on demand — and `BorderGlow` drops its per-card compositing layer on touch screens.
- The first draft printed both languages inside containers that inherited the reader's direction, which reordered the English runs: "19 tools" rendered as "tools 19". Only inline elements carry `dir` now, so the layout still follows the reader's language while each mixed run reads in order. The same artifact is visible on the existing category pages and was left alone.
- Tool 92 still has no preview screenshot, so its card shows its icon.

**Next**
- Capture the Twelve Muqam preview with `npm run shots -- --only muqam,kuy` from an unrestricted machine.
- Consider linking `/tools` from the main navigation, not only the footer and the directory.

### 2026-09-17 — An AI hero for /tools

**Goal**
Replace the plain `/tools` header with something that looks like the AI platform it indexes.

**Completed**
- Made the hero full-bleed and layered the site's own AI vocabulary behind it: `v2-neural-grid`, both `v2-aurora` blooms, and `v2-atlas-band`, plus a new beam that sweeps across the lattice.
- Put the headline on `v2-gradient-text`, added a pulsing "92 tools indexed" badge, and closed the column with a terminal readout, `$ idirak index --all --categories=22`, and a blinking caret.
- Built a constellation for the right column: two counter-rotating orbits carrying real category names around a core that shows the catalogue count inside a turning conic ring.
- Added `app/tools/toolsHero.module.css`; every effect is CSS, so the page is still a server component, keeps its metadata, and ships no client JavaScript for the hero.
- Fixed two bidi faults found in the rendered page: `19 tools` reordered to `tools 19`, and the headline's `All tools,` lost its comma to the front under RTL. Only inline runs carry `dir` now, and each English headline line is wrapped in `bdi`.
- Added two regression checks, bringing `scripts/tools-index.test.mjs` to nine: the constellation stays `aria-hidden`, and the page never reaches for a client-only hook.
- Verified all 159 tests, TypeScript, targeted lint, prebuild checks, `git diff --check`, and `npm run build -- --webpack`.
- Checked the rendered hero at 1440, 1024, 768 and 390 pixels, in light and dark, in both languages: no horizontal overflow anywhere, and hero heights of 770, 770, 651 and 773 pixels.

**Files Changed**
- `app/tools/toolsHero.module.css` (new)
- `app/tools/page.tsx`
- `scripts/tools-index.test.mjs`
- `PROGRESS.md`

**Important Notes**
- The constellation is decorative and marked `aria-hidden`: its category names and the count it displays are already text in the stat list, the jump chips and the section headings.
- Every node is the same size on purpose. Scaling nodes by tool count would read as a chart, and a ring of differently sized circles is a poor one; the real counts are text.
- The constellation renders at `lg` and above. Stacked under the copy it pushed the catalogue a full screen down, and reaching the list is what this page is for. Below `lg` the hero keeps the lattice, beam, auroras and gradient headline.
- The global `prefers-reduced-motion` rule in `globals.css` already disables every animation, so the new keyframes need no guard of their own.
- The repository has no Prettier config; `app/tools/page.tsx` was formatted with Prettier's defaults, which match the existing files.

**Next**
- Capture the Twelve Muqam preview with `npm run shots -- --only muqam,kuy` from an unrestricted machine.
- Consider linking `/tools` from the main navigation, not only the footer and the directory.

### 2026-09-18 — Twelve Muqam preview

**Goal**
Use the supplied image as the preview for `muqam.idirak.com`.

**Completed**
- Installed the supplied screenshot as a top-aligned 640 × 400 JPEG for tool 92 and added the healthy `muqam` preview-manifest entry.
- Preserved the newer catalogue structure: tool 91 remains Classic Player on `kuy.idirak.com`, and tool 92 remains 12 Muqam on `muqam.idirak.com`.
- Resolved the stale stash overlap from the earlier one-entry catalogue state without reverting the newer `/tools` work.
- Verified all 159 tests, TypeScript, prebuild checks, JPEG dimensions/format, manifest ordering, and `git diff --check`.

**Files Changed**
- `public/project-health.json`
- `public/shots/muqam.jpg`
- `PROGRESS.md`

**Important Notes**
- No catalogue name, description, URL, or generated catalogue change was needed after preserving the current tool split.
- No deployment was performed.

**Next**
- Release through the normal workflow and confirm the Twelve Muqam card image on the live site.

### 2026-09-18 — Risale preview

**Goal**
Use the supplied image as the preview for `https://risale.netlify.app/`.

**Completed**
- Replaced the existing Uyghur Cuisine thumbnail with the supplied Risale screenshot.
- Preserved the full screenshot inside the standard 640 × 400 JPEG frame with narrow background-matched padding.
- Kept the existing healthy `uyghur-cuisine` manifest entry and Risale catalogue URL unchanged.
- Verified all 159 tests, TypeScript, prebuild checks, JPEG dimensions/format, manifest mapping, and `git diff --check`.

**Files Changed**
- `public/shots/uyghur-cuisine.jpg`
- `PROGRESS.md`

**Important Notes**
- No deployment was performed.

**Next**
- Release through the normal workflow and verify the Risale card image on the live site.

### 2026-09-19 — Welspit game catalogue entry

**Goal**
Add `https://welspit.idirak.com/` to both the Tools catalogue and the homepage Uyghur Games section.

**Completed**
- Inspected the linked page and used its Uyghur title to register tool 93 as `چۈشۈش` / `Descent`.
- Added bilingual Tianshan cliff-racing copy, a mountain icon, the Games category, and a blue/cyan game-card theme.
- Regenerated `public/llms.txt` for 93 projects and 12 Games entries, and updated the newsletter catalogue-count assertion.
- Verified all 159 tests, TypeScript, targeted ESLint, prebuild checks, `git diff --check`, and the Webpack production build.

**Files Changed**
- `lib/constants.ts`
- `components/sections/Games.tsx`
- `scripts/newsletter-rotation.test.mjs`
- `public/llms.txt`
- `PROGRESS.md`

**Important Notes**
- The Tools directory, Games category, homepage Games section, search, workspace, metadata, and newsletter all consume the shared catalogue, so no duplicate card implementation was needed.
- Tool 93 currently falls back to its mountain icon because no preview screenshot was captured.
- No deployment was performed.

**Next**
- Release the catalogue update through the normal workflow and confirm Welspit in the live Tools and Uyghur Games sections.

### 2026-09-19 — Welspit preview optimization

**Goal**
Use the supplied `chushush.png` as Welspit's preview while keeping the shipped image small.

**Completed**
- Visually checked the supplied 4442 × 2248, 5.1 MB PNG.
- Center-cropped it to the catalogue's 16:10 ratio and exported a 640 × 400 JPEG at about 60 KB, preserving the game title and both cyclists.
- Added the `welspit` preview entry and corrected the health-manifest totals to 93 entries.
- Verified all 159 tests, TypeScript, prebuild checks, JPEG dimensions and size, manifest mapping/counts, and `git diff --check`.

**Files Changed**
- `public/shots/welspit.jpg` (new)
- `public/project-health.json`
- `PROGRESS.md`

**Important Notes**
- The optimized JPEG is roughly 98.8% smaller than the supplied PNG.
- The original PNG was moved to `/private/tmp/idirak-chushush-original.png` after conversion and is not part of the project.
- No deployment was performed.

**Next**
- Release through the normal workflow and verify the Welspit preview on the live Tools card.

### 2026-09-22 — Mergen game catalogue entry

**Goal**
Add `https://mergen.idirak.com/` to the Games section.

**Completed**
- Inspected the existing catalogue and Games component, then read the linked game's public HTML to verify its Uyghur title and first-person military-base gameplay description.
- Added tool 94 as `بىخەتەر قايتىش ھەرىكىتى` / `Operation Safe Return`, with bilingual copy, a crosshair icon, the Games category, a new badge, and a green game-card theme.
- Regenerated `public/llms.txt` for 94 projects and 13 games, and updated the newsletter catalogue-count assertion.
- Verified all 159 tests, TypeScript, targeted ESLint, prebuild checks, and the locally rendered English/Uyghur Games sections and tool-detail metadata/link.
- Independently reviewed the catalogue diff and checked safe new-tab attributes on both rendered game links.

**Files Changed**
- `lib/constants.ts`
- `components/sections/Games.tsx`
- `scripts/newsletter-rotation.test.mjs`
- `public/llms.txt`
- `PROGRESS.md`

**Important Notes**
- The first test run caught a 25-character Uyghur title. Removing the source title's decorative quotation marks preserves the name and fits the existing verified social-card limit; the full suite then passed.
- The shared catalogue supplies the Games section, Tools directory, categories, search, workspace, metadata, and newsletter without duplicate card logic.
- No screenshot was added; the directory uses the existing icon fallback.
- No production build or deployment was performed in this session.

**Next**
- Release through the normal workflow and confirm Mergen in the live Games section in both languages.

### 2026-09-27 — Seyah, Seyah Purkush, and Ziyaret

**Goal**
Add `https://seyah.idirak.com/`, `https://seyah-purkush.idirak.com/`, and `https://ziyaret.idirak.com/` to both Tools and Games.

**Completed**
- Inspected the shared catalogue, registry, Games section, project documentation, and relevant bundled Next.js guide.
- Read all three public pages to verify their Uyghur titles and gameplay descriptions.
- Added tool 95, `سىياھ — زېمىن توپىلىڭى` / `Ink — Turf Battle`; tool 96, `سىياھ دولقۇنى` / `Ink Wave`; and tool 97, `ۋەتەنگە ساياھەت` / `Journey to the Homeland`.
- Added bilingual descriptions, ink/spray/map icons, new badges, and purple/cyan, orange/pink, and teal/gold game-card themes.
- Regenerated `public/llms.txt` for 97 projects and 16 games, and updated the existing newsletter count assertion.
- Verified all 159 tests, TypeScript, targeted ESLint, prebuild checks, and `git diff --check`.
- Checked HTTP 200 responses and correct external links on `/en`, `/ug`, `/tools`, `/tools/category/games`, and `/tools/95` through `/tools/97`; verified 16 homepage game cards in each language, unique new links in the Tools index, and safe new-tab attributes.

**Files Changed**
- `lib/constants.ts`
- `components/sections/Games.tsx`
- `scripts/newsletter-rotation.test.mjs`
- `public/llms.txt`
- `PROGRESS.md`

**Important Notes**
- All existing IDs and catalogue ordering are preserved; the registry supplies search, workspace, category pages, tool details, metadata, and newsletter entries automatically.
- No screenshots were added; the Tools cards use the existing icon fallback.
- The pre-existing untracked `public/shots/mimar-hero.jpg` was left untouched.
- No full production build or deployment was performed in this session.

**Next**
- Release through the normal workflow and confirm the three new cards in the live Tools and Games sections.

### 2026-09-27 — Game preview images

**Goal**
Replace Bulbulbagh's preview with the supplied image and add screenshots for the three new links; also fill Mergen's missing preview shown in the user's directory screenshot.

**Completed**
- Located and visually matched the supplied 4452 × 2274 Bulbulbagh screenshot, then cropped it to the shared 16:10 format while preserving its architecture and title.
- Captured fully rendered title/menu screens from Seyah, Seyah Purkush, Ziyaret, and Mergen using the Browser skill.
- Saved all five previews as optimized 640 × 400 JPEGs (about 11–57 KB each; 184 KB combined).
- Registered the four missing screenshots in `public/project-health.json`; preserved all unrelated entries and updated the manifest totals to 97.
- Confirmed all five external pages respond HTTP 200.
- Verified all 159 tests, TypeScript, prebuild checks, JPEG formats/dimensions, file sizes, manifest ordering/counts, and `git diff --check`.
- Verified the five images load at their correct card destinations and visually reviewed the local Games category page.

**Files Changed**
- `public/shots/bulbulbagh.jpg`
- `public/shots/seyah.jpg` (new)
- `public/shots/seyah-purkush.jpg` (new)
- `public/shots/ziyaret.jpg` (new)
- `public/shots/mergen.jpg` (new)
- `public/project-health.json`
- `PROGRESS.md`

**Important Notes**
- Static images receive one-year immutable cache headers in `next.config.ts`. Replacing Bulbulbagh's file alone left its previous screenshot visible even after a reload; `/shots/bulbulbagh.jpg?v=20260927` reliably loads the supplied replacement. Use a new version when replacing a previously cached manual preview.
- The existing shared directory cards display these images automatically; no component or layout changes were needed.
- The original supplied screenshot and the unrelated untracked `public/shots/mimar-hero.jpg` were left untouched.
- No production build or deployment was performed.

**Next**
- Release the catalogue and preview images together, then confirm the updated live cards.

### 2026-09-27 — SEO discovery and metadata improvements

**Goal**
Strengthen search discovery and page metadata while preserving the existing bilingual site and catalogue.

**Completed**
- Audited rendered metadata, internal links, crawler rules, sitemap dates, and structured data using the bundled Next.js documentation and official Google guidance.
- Added internal Details links to shared directory cards. The Tools index now exposes links to all 97 detail pages in server-rendered HTML; each category exposes its corresponding entries.
- Removed duplicate brand suffixes from directory/category titles, clarified Games/Tools titles, wrote five category introductions in both languages, and replaced index SVG share images with the existing PNG.
- Added registered screenshots to detail pages and application schema, and aligned visible/structured breadcrumbs with the canonical Tools index and category routes.
- Added four visible FAQ answers in each language, sharing their source with FAQPage data and deriving project counts from the catalogue. Removed the previous hidden FAQ and partial ten-item homepage collection schema.
- Kept public rendering assets crawlable, excluded APIs consistently for crawlers, and removed fabricated article modification dates.
- Added four meaningful SEO regression tests and a reusable rendered-page audit command; refreshed the SEO guide and project memory.
- Passed all 163 tests, TypeScript, targeted ESLint, prebuild checks, and `git diff --check`.
- Completed the Webpack production build (298 generated routes), then passed `check:seo-pages` against that build on localhost:3001: bilingual homepages, 97 tool links, all 22 categories, six representative tool details, article metadata, robots, and 168 unique canonical sitemap URLs.
- Visually checked the new FAQ and tool preview, verified the mobile Details navigation, and checked the English/Uyghur mobile layout and FAQ toggle without horizontal overflow. Restored the browser viewport afterward.

**Files Changed**
- `app/robots.ts`, `app/sitemap.ts`, `app/articles/[id]/page.tsx`
- `app/tools/page.tsx`, `app/tools/category/page.tsx`, `app/tools/category/[slug]/page.tsx`
- `app/tools/[id]/page.tsx`, `app/tools/[id]/ToolView.tsx`
- `components/sections/ProjectGrid.tsx`, `components/sections/HomeFaq.tsx` (new)
- `components/home/LocalizedHomePage.tsx`
- `lib/categories.ts`, `lib/seo.ts`, `lib/home-faq.ts` (new)
- `scripts/check-seo-pages.mjs` (new), `scripts/seo-content.test.mjs` (new), `scripts/page-anchors.test.mjs`
- `package.json`, `README.md`, `SEO-OPTIMIZATION.md`, `PROJECT.md`, `PROGRESS.md`

**Important Notes**
- The Tools/category pages retain their complete CollectionPage data. Shared directory cards keep direct external launches and expose a separate internal Details link with prefetching disabled.
- FAQ structured data now describes visible content; no search ranking, rich-result eligibility, or indexing status is inferred from these changes.
- The production audit is available as `npm run check:seo-pages -- <origin>`. The temporary production server was stopped after validation; the existing development server was left running.
- Browser evidence: `/private/tmp/idirak-seo-faq.jpg`, `/private/tmp/idirak-seo-tool.jpg`, and `/private/tmp/idirak-seo-mobile.jpg`.
- Existing full-lint failures remain outside this task. The successful build still reports workspace-root, redirect-count, and Browserslist warnings.
- No deployment was performed, and the unrelated untracked `public/shots/mimar-hero.jpg` was left untouched.

**Next**
- Release through the normal workflow, run the rendered-page audit on production, and inspect the sitemap/new game pages in Search Console.

### 2026-09-27 — Live release and Search Console verification

**Goal**
Check the user's reported release and existing Google Search Console property.

**Completed**
- Confirmed the public homepages, Tools index, Games category, robots, and sitemap are reachable; verified the canonical root redirects.
- Ran the live SEO audit, which detected the old robots rules, then checked individual pages and confirmed the 94-tool release remains live. The new `/tools/95`–`/tools/97` pages return 404, the visible FAQ and internal Details links are absent, and the sitemap contains 165 URLs rather than the local 168.
- Verified the live catalogue's old title and missing internal links independently in the browser.
- Opened the supplied signed-in Search Console property and switched to the existing canonical `www` property. Recorded 148 indexed pages, 78 excluded pages, and the exclusion breakdown from the September 21 report.
- Confirmed `/sitemap.xml` has Success status, was last read September 25, and contains 165 discovered pages in Search Console.
- Saved the audit findings and corrected project status to distinguish the validated local implementation from production.

**Files Changed**
- `docs/reviews/2026-09-27/seo-release-check.md` (new)
- `PROGRESS.md`

**Important Notes**
- The latest implementation remains uncommitted locally on `main` at HEAD `0a87511`. No release, sitemap submission, or indexing request was performed during this check.
- Use the existing `https://www.idirak.com/` Search Console property for the main site, or the verified `idirak.com` Domain property for all hosts; the supplied non-`www` prefix has a different reporting scope.
- Search Console's reports predate this check and do not reflect the local changes. The production discrepancy was verified directly, independently of Google's reporting delay.
- No application source was changed; this session required live checks rather than another local test/build run.

**Next**
- Commit and release the current changes, rerun the production SEO audit, then inspect the new detail URLs in Search Console.

### 2026-09-27 — Deployed SEO release confirmed

**Goal**
Verify the user's push and Vercel deployment, then identify the next Google indexing step.

**Completed**
- Confirmed the working tree was clean at the user's new commit `804cdeb` (`new links and SEO`).
- Passed the full rendered SEO audit on production: bilingual homepages, 97 internal tool links, 22 category pages, six representative detail pages, article metadata, robots, and 168 canonical sitemap URLs.
- Compared all five deployed game/site preview files with local SHA-256 hashes; all match and return HTTP 200.
- Inspected `/tools/95` in the canonical `www` Search Console property. The stored index reports it as unknown, while Google's live test confirms the page can be fetched and indexed, with one valid breadcrumb item.
- Confirmed the sitemap remains registered successfully; Search Console still displays its September 25 read rather than the freshly deployed 168-URL contents.
- Updated the release report and project status to record the resolved deployment discrepancy.

**Files Changed**
- `docs/reviews/2026-09-27/seo-release-check.md`
- `PROGRESS.md`

**Important Notes**
- The production release is verified; another deployment is not needed for the application changes discussed here.
- No indexing request or sitemap resubmission was made. Live-test evidence is saved at `/private/tmp/idirak-google-live-test-95.jpg`.
- No application source changed; validation used the deployed site and Google's live inspection tool.

**Next**
- Request indexing for the three new tool-detail pages, then monitor indexing and sitemap processing as Google recrawls.

### 2026-09-27 — Google indexing requests submitted

**Goal**
Submit the three new tool-detail pages for indexing on the user's behalf.

**Completed**
- Inspected `/tools/95`, `/tools/96`, and `/tools/97` in the verified `https://www.idirak.com/` Search Console property.
- Requested indexing once per URL and waited for Google's live eligibility check.
- Verified the `Indexing requested` confirmation for every URL, with each added to Google's priority crawl queue.
- Saved confirmation screenshots at `/private/tmp/idirak-indexing-request-95.jpg`, `/private/tmp/idirak-indexing-request-96.jpg`, and `/private/tmp/idirak-indexing-request-97.jpg`.

**Files Changed**
- `PROGRESS.md`
- `docs/reviews/2026-09-27/seo-release-check.md`

**Important Notes**
- The user explicitly authorized these submissions. All three requests were accepted; this confirms submission, not completed indexing.
- No repeated submissions, sitemap changes, source edits, or deployments were made.

**Next**
- Review the three URLs' indexing status after Google processes the crawl queue.

### 2026-09-27 — Standalone website indexing check

**Goal**
Explain whether older sites need manual indexing requests and check representative application homepages.

**Completed**
- Used the existing verified `idirak.com` Domain property, which covers the subdomains.
- Confirmed `bulbulbagh.idirak.com/` is already indexed; the three new `seyah`, `seyah-purkush`, and `ziyaret` homepages are unknown to Google.
- Clarified that the accepted requests above were for main-site directory pages, not the standalone application roots.

**Files Changed**
- `docs/reviews/2026-09-27/seo-release-check.md`
- `PROGRESS.md`

**Important Notes**
- This was a read-only inspection of four sites, not an audit of every catalogue destination. No new indexing requests were submitted.
- Manual requests are optional discovery aids; existing indexed sites do not need blanket resubmission. The Domain overview is still processing aggregate data.

**Next**
- Live-test the three unknown application homepages before requesting indexing; inspect other sites individually and maintain their discovery links/sitemaps.

### 2026-09-27 — Discovery, guides, search and performance

**Goal**
Implement the improvements recommended after the site rating: easier discovery, useful tool guidance, working controls/article search, and measured mobile performance work.

**Completed**
- Raised the directory directly below the hero, wired six useful shortcuts and search, added Games navigation, and exposed compact navigation at laptop widths.
- Added lazy bilingual article search and five meaningful search regression tests; preserved keyboard navigation and corrected native Close activation.
- Verified four public game sites' menus/help and added bilingual guides with starting steps, examples and two FAQs each. Corrected Ink Wave's team size from 4-on-4 to the currently displayed 6-on-6.
- Kept FAQ schema synchronized with the visible guide language and extended the rendered-HTML audit to verify both languages.
- Deferred the ecosystem name animation and used native animation for the featured text. Both respect viewport visibility, background tabs, mobile width and reduced motion.
- Fixed theme-button synchronization, cleared all full-lint errors, and prevented Ko-fi's floating overlay from intercepting mobile menu/search controls.
- Verified 168 tests, full lint, TypeScript, SEO/prebuild checks, the Webpack production build and browser interactions/layouts.
- Measured the directory moving from 18,791px to 1,311px down the mobile-width page and initial decoded JavaScript decreasing from 877,505 to 736,267 bytes. These are local unthrottled desktop measurements, not a Lighthouse or real-phone score.

**Files Changed**
- `components/home/LocalizedHomePage.tsx`, `components/sections/Hero.tsx`, `components/layout/Header.tsx`, `app/globals.css`
- `components/ui/GlobalSearch.tsx`, `lib/search-content.ts`, `scripts/search-content.test.mjs`
- `components/ui/VisibleNameLoop.tsx`, `components/ui/ZoomTextTunnel.tsx`, `lib/use-visible-motion.ts`, `components/sections/AIEcosystem.tsx`
- `components/ui/ThemeToggle.tsx`, `components/design/Hero.tsx`
- `lib/tools/content.ts`, `app/tools/[id]/ToolView.tsx`, `app/tools/[id]/page.tsx`, `scripts/check-seo-pages.mjs`
- `lib/constants.ts`, `public/llms.txt`
- `PROJECT.md`, `PROGRESS.md`, `UI_UX_REVIEW.md`, `docs/reviews/2026-09-27/discovery-guides-performance.md`, measurement JSON and screenshots

**Important Notes**
- No push, deployment, email or new Google indexing request was performed. Current live behavior still depends on deploying this work.
- Detailed performance methodology, external guide sources and limits are recorded in the review report. Temporary audit scripts were kept outside the repository.
- Existing workspace-root/redirect/Browserslist warnings remain. The prior Turbopack stall is outside this change; Webpack succeeds.

**Next**
Deploy through the existing Vercel workflow, check live interactions in both languages, then measure on a real phone and continue content work from actual search queries.

### 2026-09-27 — Pre-push cleanup

**Goal**
Remove unused images and clean obsolete code before the user pushes the project.

**Completed**
- Traced imports and asset references, including generated video poster names and the project screenshot manifest.
- Removed 69 unused images and two unused videos, 12 unreachable components, an obsolete public asset index, nine legacy JSX files and the retired article enhancement stylesheet.
- Removed unused template navigation/roadmap/integration/social data and asset constants, unused benefit fields, and unused Services decoration exports.
- Removed `react-just-parallax`, `scroll-lock`, `@types/scroll-lock` and their unneeded transitive dependencies while preserving other package versions.
- Added a missing-asset prebuild check and verified its failure behavior with temporary image/poster fixtures.
- Preserved all 97 catalogue entries and active screenshot files. Reduced public assets from 80,847,447 to 54,815,014 bytes.
- Passed 168 tests, full ESLint, TypeScript, all prebuild checks, the Webpack production build, the rendered SEO audit, HTTP checks for all 174 retained public files, and `git diff --check`.

**Files Changed**
- Removed unused files under `public/assets/`, `public/icons/`, `public/icon/`, the starter SVGs and `public/shots/mimar-hero.jpg`.
- Removed unused components under `components/design/`, `components/svg/` and `components/ui/`; simplified `components/design/Services.tsx`.
- `lib/constants.ts`, `package.json`, `package-lock.json`, `scripts/page-anchors.test.mjs`, `scripts/check-assets.mjs`
- `README.md`, `PROJECT.md`, `PROGRESS.md`, `docs/reviews/2026-09-27/cleanup.md`

**Important Notes**
- The earlier discovery/search/guide improvements remain intact. No Git history was rewritten and no push or deployment was performed.
- Historical progress entries mentioning removed files remain as historical records; the current import graph and source are authoritative.
- Unused assets did not contribute to normal page downloads, so the public-directory reduction is not a page-speed measurement.
- Existing workspace-root, redirect-count and Browserslist build warnings remain unchanged. Temporary audit fixtures were removed and test servers stopped.

**Next**
Push the reviewed changes and let Vercel deploy; check the live homepage, search, game pages and previews afterward.

### 2026-09-27 — Bing verification and sitemap submission

**Goal**
Confirm the supplied Bing verification code is deployed and submit the canonical sitemap.

**Completed**
- Found the correct `msvalidate.01` value already committed in `app/layout.tsx` as `d5f9099`; no application edit was needed.
- Verified HTTP 200 responses and the matching meta tag on the redirected root, `/ug` and `/en`.
- Verified the live XML sitemap returns HTTP 200 and contains 168 URLs.
- Opened the signed-in Bing property, which already exposed reports and the existing sitemap. No new ownership verification prompt was required.
- Re-submitted only `https://www.idirak.com/sitemap.xml`; its row changed from Discovered to Submitted on September 27, 2026, with status Processing.

**Files Changed**
- `PROGRESS.md`, `SEO-OPTIMIZATION.md` — current verification and submission status.

**Important Notes**
- Bing's displayed 165 URLs and September 25 last-crawl date describe the prior crawl, not the current 168-URL sitemap. Processing and indexing remain pending.
- Preserved the existing `public/BingSiteAuth.xml` verification file; the supplied account's meta tag is independently present and live.
- No application code, ownership permissions, other sitemap entries, or Search Console settings were changed. No build was needed for documentation-only updates.
- Browser evidence was saved outside the repository at `/private/tmp/idirak-bing-sitemap-2026-09-27.jpg`.

**Next**
Check Bing's processing result and URL discovery after its next crawl; avoid repeated submissions while this request is processing.

### 2026-09-27 — Website links list

**Goal**
Put all catalogue website links into `LINKS-LIST.MD`.

**Completed**
- Created a numbered Markdown table of all 97 website URLs with English and Uyghur names, preserving homepage directory order, plus the main Idirak link.
- Used the existing catalogue reader and verified the saved URLs exactly match the complete source list without duplicates.

**Files Changed**
- `LINKS-LIST.MD`, `PROGRESS.md`.

**Important Notes**
- This is a documentation snapshot, not a change to the website's order or catalogue. No application build was needed.

**Next**
Keep the list synchronized when catalogue URLs, names or ordering change.

### 2026-09-27 — PR #84 progress-journal conflict resolution

**Goal**
Resolve the `PROGRESS.md` conflict blocking PR #84.

**Completed**
- Merged `main` at `3f09cc1` into the homepage/search branch at `791b48f`.
- Combined both sets of additions under `Completed`; preserved the newer release/Bing status and every existing session-history entry.
- Retained `main`'s `LINKS-LIST.MD` and `SEO-OPTIMIZATION.md` updates without changing application code.
- Verified the resolved journal has no conflict markers, the Git index has no unmerged files, both histories remain intact, and `git diff --cached --check` passes.

**Files Changed**
- `PROGRESS.md` — combined progress records and this session entry.
- `LINKS-LIST.MD`, `SEO-OPTIMIZATION.md` — existing documentation updates brought in from `main`.

**Important Notes**
- This resolution changes documentation only; application tests and the production build were not rerun.
- Preserve both branches with a merge commit; do not rewrite the PR's existing commit history.

**Next**
Review PR #84's checks, then merge through the normal release workflow and verify the live English/Uyghur pages.

### 2026-10-01 — Family learning path

**Goal**
Help Uyghur families find the tools that teach the language, in order, and share them with other families.

**Completed**
- Added a "Learn as a family" homepage section after the directory: Oyun Idirak (4+) → Trace & Write (5+) → Learn Uyghur (7+, taught through Turkish, English, Japanese or Uyghur) → AI Chat (12+), each with its screenshot, age, stage copy, launch link and crawlable Details link.
- AI Chat shows an "Opens in December" badge until 2026-12-01; the badge renders only on the client, so a stale build never shows it after launch.
- Parents' tip plus Share (Web Share API, clipboard fallback), WhatsApp and Telegram links to `/ug#learn` or `/en#learn`.
- Keep-going chips: Elipbe, Fairy Tale Treasury, Children, Imla and Iman Noor Quran.
- Primary header link "Family learning" / "ئائىلە ئۆگىنىشى" to `#learn`. An ikat-coloured stripe tops the section.
- `scripts/learning-path.test.mjs` checks stage ids against the catalogue, age order, bilingual copy, the opening-date rule, share URLs, and the section anchor.

**Files Changed**
- `lib/learning-path.ts`, `components/sections/LearningPath.tsx`, `components/home/LocalizedHomePage.tsx`, `components/layout/Header.tsx`, `app/globals.css`, `scripts/learning-path.test.mjs`, `PROJECT.md`, `PROGRESS.md`.

**Verification**
- `npm test` (180 pass), `npm run typecheck`, ESLint, prebuild checks and the Webpack production build pass.
- Playwright renders at 1440/1280 desktop (Uyghur RTL dark, English light) and 390 mobile show no horizontal overflow; the header fits at 1024. axe reports no violations in `#learn` across both languages, both themes and three widths.

**Next**
Add matching links inside the tools themselves (Trace & Write's last lesson → Learn Uyghur → AI Chat), and remove the opening badge copy after AI Chat launches.

### 2026-10-02 — Start-here picker, learning hub, installable app, chat launch

**Goal**
Make Idirak easier to start with for every kind of Uyghur visitor, easier to find in search, installable on phones, and ready for the AI Chat launch.

**Completed**
- Hero "who are you?" picker: Quick start (original tiles), Parents, Students, Writers, Faith and Learning Uyghur, each with six catalogue tools, a one-line hint and a "see more" link; remembered per browser.
- Learning hub pair `/learn-uyghur` and `/uyghurche-oginish`: four-step path with screenshots and ages, tools grouped by age and need, parent tips, five-question FAQ with matching FAQPage JSON-LD, CollectionPage/ItemList and breadcrumb data, hreflang pair, sitemap and `llms.txt` entries. The homepage learning section links to it.
- PWA: PNG icons (192, 512, maskable 512, Apple touch 180) rendered from the brand symbol, manifest `id`/`scope`/shortcuts (learning path, tools, games, faith), unlocked orientation, and an install button in the mobile menu and footer with iOS instructions.
- AI Chat launch: `lib/announcements.ts` shows a homepage banner from 2026-12-01 to 2026-12-31 and puts a launch spotlight in the 2026-W50 newsletter (Monday 7 December). Every weekly newsletter now links the family learning path.
- Tool 64 (Uyghur English) is for Uyghur speakers learning English, so it is not listed on Uyghur-learning surfaces.

**Files Changed**
- New: `lib/start-here.ts`, `lib/learn-hub.ts`, `lib/announcements.ts`, `components/learn/LearnHub.tsx`, `components/ui/InstallAppButton.tsx`, `components/ui/AnnouncementBar.tsx`, `app/learn-uyghur/page.tsx`, `app/uyghurche-oginish/page.tsx`, `public/app-icons/*`, `scripts/start-here.test.mjs`, `scripts/announcements.test.mjs`.
- Updated: `components/sections/Hero.tsx`, `components/sections/LearningPath.tsx`, `components/layout/Header.tsx`, `components/layout/Footer.tsx`, `lib/i18n/routes.ts`, `lib/newsletter/weekly-content.ts`, `app/sitemap.ts`, `app/layout.tsx`, `app/globals.css`, `public/manifest.json`, `public/llms.txt`, `scripts/generate-llms-txt.mjs`, `scripts/check-seo-pages.mjs`, `scripts/seo-content.test.mjs`, `PROJECT.md`, `PROGRESS.md`.

**Verification**
- `npm test` (189 pass), typecheck, ESLint, prebuild checks and the Webpack production build pass. `check:seo-pages` against the local production server passes, including both hub pairs and 171 sitemap URLs.
- Playwright and axe: hero with personas (Uyghur dark, English light, 390px), hero with the launch banner under a mocked 2 December date, and both learning pages at desktop and 390px show no violations and no horizontal overflow; `<html lang/dir>` is correct on each learning page. The iOS install hint appears on an iPhone user agent.
- Rendered the 2026-W50 newsletter (launch subject and spotlight above the weekly project) and a normal week (unchanged subject, new learning-path link).

**Next**
- Cross-link the learning sites themselves (Depter, oyun, ogen, chat) — their repositories need to be attached to a session.
- After AI Chat launches, update its catalogue description (currently "internal testing") and remove the opening badge copy.

### 2026-10-03 — Current AI models, agents and dots articles

**Completed**
- Refreshed six existing Uyghur articles: OpenAI/ChatGPT, Anthropic/Claude, GPT-6 Astra, Fable/Mythos 5.1, October model comparison and AI agents, using official OpenAI and Anthropic documentation. Removed outdated model tables and unsupported benchmark claims from the refreshed comparison guides.
- Added guides for dots, GPT-6.1 Sol and Claude Sonnet 5.5, with source links, practical Uyghur prompts and FAQs. Preserved the concurrently published LLM Wiki article, figures and related-tool links; the index now contains 43 articles.
- Added native article source links, Uyghur body direction, visible review dates and verified modification dates in OpenGraph, JSON-LD and sitemap. Exact publication days and historical month-only dates both work; regenerated `llms.txt`.

**Verification**
- 192 tests pass; typecheck, ESLint, asset/SEO/llms/social-card checks and Webpack production build pass.
- Playwright: article list and four refreshed/new guides at 1440px and 390px with Uyghur and English UI. No page errors or horizontal overflow; source links, body RTL, review dates and schema dates verified. New routes and modification dates verified in sitemap.

### 2026-10-03 — Uyghur-first project previews

**Completed**
- Audited all 98 existing project thumbnails. Replaced 13 outdated or English screenshots with actual live Uyghur interfaces: Voice, Terjime, AI OCR, Doors, Fashion, Names, Model, Neqish, Ogen, Oyun, QR, Teglik and Write.
- Recorded screenshot source URLs, language, review date and content-hash cache versions. Voice now shows its current studio design; Terjime shows its Uyghur interface.
- Atlas AI, Uyghur English, Writers and Haraktir still have English or mixed homepage content. Their English screenshots remain available in English views; Uyghur cards use the existing icon fallback.
- Future capture runs select verified Uyghur routes or public language controls, verify the rendered language, and preserve a previous good screenshot when a page stays in English. Application health remains separate from screenshot language.

**Verification**
- 196 unit tests and 11 browser capture integration tests pass, including preservation of a Uyghur thumbnail and cache version after an English capture. Typecheck, ESLint, prebuild checks and Webpack production build pass.
- Inspected the real captured screenshots; local production HTTP checks verify versioned image URLs, homepage and both Voice/Terjime tool detail previews.

### 2026-10-03 — Restore Sozluk preview

**Completed**
- Fixed tool 36's missing preview: its external-site slug now derives from the catalogue name Uyghur Words for Kids, while the health manifest still used the former Dictionaries slug. Moved that manifest entry to `uyghur-words-for-kids` without changing the tool ID, URL or health totals.
- Captured the actual Uyghur Sozluk learning homepage after its public introductory setup. Added the compressed screenshot with its source URL, capture time, language and content-hash cache version.

**Verification**
- Verified the new screenshot's dimensions, JPEG format and content hash, the new entry's Uyghur and English preview URLs, and preservation of all other manifest entries and health totals.

### 2026-10-03 — Updated TTS studio preview

**Completed**
- Replaced the TTS thumbnail with a real screenshot of the redesigned live Uyghur voice studio, including its text editor and reading-style controls.
- Recorded the screenshot language, source URL, capture date and content-hash cache version. No audio generation was invoked; application health and all other preview entries are unchanged.

**Verification**
- Verified JPEG decoding and dimensions, screenshot hash, preview URLs in both directory languages, and preservation of all other manifest entries and health totals.

### 2026-10-03 — Add Rocket to the tools directory

**Completed**
- Added Rocket — Ascent as education tool 99, with bilingual names and descriptions, a Rocket icon and the new-tool badge. Shared registry consumers provide directory, search, education-category and tool-detail access.
- Captured the actual Uyghur anatomy guide at `/learn#anatomy`. The cloud browser shows the launch page's non-WebGL fallback, so the screenshot uses the site's real SVG rocket diagram rather than an empty 3D stage or generated artwork.
- Added its healthy preview manifest entry with source, language, date and content-hash cache version; updated tool/health totals to 99. Future captures use the same illustrated guide route even when the launch page is already in Uyghur.
- Regenerated `public/llms.txt` and added the new URL to `LINKS-LIST.MD`.

**Verification**
- 203 unit tests, TypeScript, lint for changed files, prebuild asset/SEO/catalogue/social-card checks and the Webpack production build pass.
- Full lint reports the existing `react-hooks/set-state-in-effect` error in `app/articles/page.tsx` from the concurrent article update; that unrelated code was not changed.
- The browser-capture integration suite could not be validated locally: Chromium is absent and its official installer returned an invalid archive. Rocket's route-selection regression test passes; the real preview was captured and inspected through the cloud browser.

### 2026-10-03 — Resolve PR #94 catalogue merge conflict

**Goal**
Resolve the conflict with main while preserving the Chöchek and Kidsbook updates, then validate PR #94 for merging.

**Completed**
- Merged main into the PR branch without rewriting history.
- Regenerated `public/llms.txt` from the merged catalogue instead of selecting one side of the generated-file conflict. Rocket (99), Chöchek's new domain and Kidsbook's bedtime-reading description are all retained.
- Preserved all previous progress history and recorded the current validation limitations.

**Files Changed**
- `public/llms.txt` (conflict resolution)
- `PROGRESS.md` (session record)
- Other incoming files are unchanged updates from main.

**Important Notes**
- After incorporating concurrent commits `449ad5a` (snippet metadata) and `4842c95` (two new articles), all 205 unit tests, prebuild asset/SEO/catalogue/social-card checks, lint for all changed source files and `git diff --check` pass. The merged catalogue has 99 tools and 45 articles.
- TypeScript passes with `npx tsc --noEmit --types node,next/image-types/global`; the fresh checkout lacks generated Next image declarations until Next initializes.
- Full lint still reports the pre-existing article-page effect error, confirmed unchanged from main.
- Local production build is blocked by macOS rejecting the installed native SWC binary and the sandbox denying Next's fallback cache location. Use hosted deployment checks to verify the merged build.

**Next**
- Verify hosted checks and review results, merge PR #94, then verify production deployment.

### 2026-10-04 — Fix crowded English navbar

**Goal**
Fix the English header's overlapping navigation/search controls and wrapped brand tagline while preserving the existing design and bilingual responsive behavior.

**Completed**
- Reproduced the problem in the browser: the shared page container limited the header to 1280px of content; its navigation shrank to 741px while the links needed about 809px, spilling into search.
- Gave only the header a bounded 100rem container with responsive gutters. Prevented the brand, navigation and utility groups from shrinking and kept the tagline on one line.
- Preserved all ten links, existing compact navigation, mobile menu, language switching and RTL layout.
- Verified English at widths 320, 390, 640, 1023, 1024, 1280, 1535, 1536, 1600 and 1920px, and Uyghur at 390, 640, 1024, 1536 and 1920px. No header overlap or horizontal page overflow was observed. Checked the inner-page Home button at 1024 and 1536px, both themes, all ten menu links, Escape dismissal and focus return for menu/search.

**Files Changed**
- `components/layout/Header.tsx`
- `app/globals.css`
- `PROGRESS.md`

**Important Notes**
- TypeScript, targeted header ESLint, asset validation and `git diff --check` pass.
- Full suite: 202 of 205 tests pass. Existing failures concern stale generated `llms.txt`, a newsletter expectation of 99 tools when the catalogue contains 98, and health totals out of sync with that catalogue. Navbar changes do not touch those inputs.
- Full lint reports the existing `react-hooks/set-state-in-effect` error in `app/articles/page.tsx:473`.
- `npm run build -- --webpack` stops in prebuild SEO validation because a guide links to missing tool 14; production compilation was not reached.
- Saved a local corrected-header preview to `/tmp/idirak-navbar-english.png`. No deployment performed.

**Next**
- Reconcile the existing catalogue/guide/generated-file inconsistencies and article lint error, then deploy and verify the navbar on `/en` and `/ug`.

### 2026-10-04 — Repair Vercel generated-catalogue build failure

**Goal**
Explain and fix the Vercel build on `main` commit `f20c22a` stopping at `check:llms`.

**Completed**
- Confirmed that EtlesAI's removal left the active catalogue at 98 tools while the committed generated file still reported 99 overall and 16 AI tools. Its category order also no longer matched the generator.
- Ran the existing `npm run generate:llms` workflow to update `public/llms.txt`; preserved the freshness check.
- The production build then exposed a second retirement omission: `lib/uyghur-ai-hub.ts` still required tool 14. Removed that ID from the creative-tools group and adjusted both languages' summary to describe the remaining web-page and agent-workflow tools.
- Removed the retired `atlas-ai` health entry and updated its totals to 98, preserving all other previews and their capture dates.
- Replaced the newsletter's hard-coded 99-project expectation with checks that Rocket remains present and retired EtlesAI remains absent; the existing rotation test still verifies that every catalogue project is visited exactly once per cycle.
- Added a regression test that validates all curated AI-hub tool IDs against the active catalogue, catching retirement omissions before page generation.
- Verified all four prebuild gates: asset references, canonical SEO, generated catalogue freshness and social-card design version.

**Files Changed**
- `public/llms.txt`
- `lib/uyghur-ai-hub.ts`
- `public/project-health.json`
- `scripts/newsletter-rotation.test.mjs`
- `scripts/seo-content.test.mjs`
- `PROGRESS.md`

**Important Notes**
- All 206 unit tests, targeted ESLint, `git diff --check`, all prebuild gates and `npm run build -- --webpack` pass. The build compiles, typechecks and generates 309 static pages successfully.
- Production-server HTTP checks pass for `/uyghur-ai`, `/suniy-idrak` and `/llms.txt`: both hubs use the correct language, omit retired tool 14 and retain tools 81/71; the generated file serves the 98-tool count.
- The existing article-page full-lint error and nonfatal workspace-root/redirect/Browserslist warnings remain outside this fix.
- No deployment configuration was changed, and no commit/push/deployment was performed.

**Next**
- Commit/push these changes and verify the next Vercel deployment, especially `/en`, `/ug`, `/uyghur-ai` and `/suniy-idrak`.


### 2026-10-06 — Add Lughet to the tools directory

**Goal**
Add https://lughet.idirak.com/ to Idirak's tools directory and push the update.

**Completed**
- Inspected AGENTS, README, PROJECT, PROGRESS, the catalogue, registry, preview pipeline, routes and validations before changing code. Fetched origin; main was clean and current at `c944374`.
- Added stable tool ID 100 in the existing Language category, with لۇغەت / Lughet Dictionary names, source-backed bilingual descriptions, BookOpen icon and new-tool badge. All existing IDs and curated lists are preserved.
- Captured the live Uyghur Lughet homepage, cropped to its actual content area and compressed a 640 × 400 JPEG (22,982 bytes). Recorded its source, language, capture date and SHA-256 cache version `e03666fd19ef`; preserved every other preview and the original global capture timestamp.
- Updated the Language category introduction, health totals to 99, generated `public/llms.txt`, and catalogue links snapshot. Synchronizing the latter also corrected five older English names to match the catalogue.
- Passed all 206 existing tests, TypeScript, targeted lint, asset/SEO/catalogue/social-card gates and `npm run build -- --webpack`, generating 311 static pages.
- Browser verified English and Uyghur dictionary copy, homepage search, versioned preview decoding, safe external launch attributes, `/tools/100` metadata and launch links, Language category membership, and the 390px RTL layout without horizontal overflow.

**Files Changed**
- `lib/constants.ts`, `lib/categories.ts`
- `public/project-health.json`, `public/shots/lughet.jpg`, `public/llms.txt`
- `LINKS-LIST.MD`, `PROGRESS.md`

**Important Notes**
- Full lint reproduces the pre-existing `react-hooks/set-state-in-effect` error at `app/articles/page.tsx:473`; both changed source files pass ESLint. No article, dependency, secret, newsletter-delivery or deployment-configuration changes were made.
- Tool details and all directory/search/category/sitemap/newsletter consumers derive from the existing shared registry, so no duplicate card or bespoke route was added.
- Local built preview: `http://127.0.0.1:3001/tools/100`. Proofs: `/tmp/idirak-lughet-directory.jpg` and `/tmp/idirak-lughet-detail-mobile.jpg`.
- Pushed feature commit `53b5ec0aeab58003d84f23007043c7ba9f072a13` to `WarisWorks/idirak` main. Vercel reported deployment success at 11:12:15 UTC: https://vercel.com/warisworks-projects/idirak/9mpNpLT5YRDQEg3ZnT9mVB3ZuWXH. Netlify also reported its preview ready.
- Verified production https://www.idirak.com/tools/100: canonical URL, bilingual names/copy, safely opening dictionary link and decoded versioned 640 × 400 preview. Both `/en?q=lughet#products` and `/ug?q=lughet#products` return the correct card; the Language category contains four tools. At 390px the RTL detail page has no horizontal overflow. Live proofs: `/tmp/idirak-lughet-live.jpg` and `/tmp/idirak-lughet-live-mobile.jpg`.
- The previous successful font/assets and catalogue checks remain in place; known workspace-root/redirect/Browserslist warnings are nonfatal.

**Next**
Spot-check the live Lughet listing on an actual phone; a bilingual usage guide can be added through the existing guide pipeline when needed.


### 2026-10-06 — Restore previews in both UI languages

**Goal**
Fix previews disappearing for Writers, Uyghur English and Characters (Haraktir) when the Idirak page is in Uyghur.

**Completed**
- Read current project memory, catalogue/preview consumers, capture protections, existing tests and the bundled Next.js image guide. The starting tree was clean at `e8f61f9`; fetched main with no incoming changes.
- Reproduced the missing Writers preview in production and confirmed Characters' JPEG rendered in English. All three healthy manifest entries have valid saved files; the shared helper's October 3 rule deliberately returned no URL for English screenshots in Uyghur UI.
- Removed that display restriction and the unused language argument from the preview APIs and four shared UI consumers. Preserved screenshot metadata/assets, unhealthy/missing-image fallbacks, versioned URLs and capture-quality protections.
- Replaced the previous suppression expectation, added real catalogue/JPEG regressions for IDs 62, 64 and 33, tested English query-string cache versioning, and adjusted the existing Rocket test to the language-independent API.
- All 208 unit tests, TypeScript, targeted source/test lint, asset/SEO/generated-catalogue/social-card prebuild checks and `npm run build -- --webpack` pass; 311 static pages generated. Independent read-only diff review found no actionable issues.
- Browser verified all three 640 × 400 previews in Uyghur and after switching to English. Checked Uyghur English's homepage card and Characters' detail page at 390px RTL: images decoded, no horizontal overflow.
- Production-server HTML checks pass for all three homepage previews in both languages, the complete tools index, Culture/Education/AI categories and details under both language preferences; JPEG requests return 200 with the correct content type.

**Files Changed**
- `lib/project-preview.ts`, `lib/project-health.ts`
- `components/sections/ProjectGrid.tsx`, `components/sections/LearningPath.tsx`, `components/sections/PricingList.tsx`, `components/learn/LearnHub.tsx`
- `scripts/preview-language.test.mjs`, `scripts/rocket-project.test.mjs`
- `PROJECT.md`, `PROGRESS.md`

**Important Notes**
- The previous October 3 session is preserved as history; its screenshot display policy is superseded by this user-requested fix. No recapture, manifest relabeling, dependency or deployment-configuration change was needed.
- The browser temporarily disconnected, then reconnected; all planned local UI checks were completed. Local desktop proofs: `/tmp/idirak-writers-preview-uy.jpg` and `/tmp/idirak-characters-preview-uy.jpg`. Live full-context/card proofs: `/tmp/idirak-previews-live-uy.jpg` and `/tmp/idirak-preview-fixed-card.jpg`.
- Pushed feature commit `a5ffe35afd338fd517c334fec57da6e89a80fce1` to main. Vercel reported success at 11:27:21 UTC: https://vercel.com/warisworks-projects/idirak/GPcFyUFsYabCPB3h4nC37hQbksR3.
- Verified all three production Uyghur homepage previews decode at 640 × 400, Characters stays visible after the live English switch, and Uyghur English has a decoded preview with no overflow at the 390px mobile breakpoint.
- Existing article-page full-lint error and nonfatal workspace-root/redirect/Browserslist warnings remain separate from this fix.

**Next**
Spot-check the live directory on an actual phone; improve the underlying tools’ translations separately when needed.


### 2026-10-06 — Sozluk domain and redesigned preview

**Goal**
Move Uyghur Words for Kids from sozluk.tilim.net to sozluk.idirak.com in the Idirak directory, refresh its preview, and push the update.

**Completed**
- Inspected the existing catalogue, registry slug derivation, preview metadata, generated files, local project instructions, and bundled Next.js image/redirect guides.
- Kept stable tool ID 36 and its bilingual Education copy; updated its launch URL, link snapshot, and generated `public/llms.txt`.
- Migrated the derived preview key from `uyghur-words-for-kids` to `sozluk` and replaced the old JPEG with a real live-site 640 × 400 capture (cache hash `8881d750465c`).
- Verified HTTP 200 at the new domain. Recorded the English-led bilingual screenshot truthfully as `shotLanguage: en`; it remains visible in both directory languages.
- Preserved all 98 other preview entries, global capture timestamp, and totals; added tool 36's old slug to the existing permanent-redirect aliases.
- Passed all 208 tests, TypeScript, targeted ESLint, all prebuild gates, and `npm run build -- --webpack` (311 static pages).
- Browser checked the decoded/versioned preview and new launch URL in English and Uyghur homepage cards, plus tool 36 at 390px RTL with no horizontal overflow or console errors.
- HTTP-verified both `/tools/uyghur-words-for-kids` and `/tools/sozluk` return 308 redirects to the stable `/tools/36` detail route.

**Files Changed**
- `lib/constants.ts`, `next.config.ts`
- `public/project-health.json`, `public/llms.txt`
- `public/shots/sozluk.jpg`; removed the unreferenced `public/shots/uyghur-words-for-kids.jpg`
- `LINKS-LIST.MD`, `PROGRESS.md`

**Important Notes**
- Verification used an isolated copy at `/private/tmp/idirak-sozluk-update/worktree`, served at `http://127.0.0.1:3003` for review.
- Screenshot and browser proofs are under `/private/tmp/idirak-sozluk-update`; only the production JPEG is committed.
- The existing unrelated article-page lint issue, redirect-count warning, and old Browserslist data remain separate from this migration.
- Other tilim.net tools, descriptions, IDs, newsletter delivery, and dependencies are unchanged.
- Pushed feature commit `ba1e865b80fb8bf8f73d51b6391bfd642ce2ebb9` to `WarisWorks/idirak` main. Vercel reported deployment success: https://vercel.com/warisworks-projects/idirak/2keAn6wWfc5kRfbz5PuxqvUUfnWw.
- Verified production `/en`, `/ug`, and `/tools/36`: each launches `https://sozluk.idirak.com/` and displays the decoded 640 × 400 preview. Downloaded production JPEG bytes match committed SHA-256 prefix `8881d750465c`.

**Next**
- Spot-check the live Sozluk card on an actual phone; verify new destinations separately before migrating the four remaining tilim.net tools.


## 2026-10-10 — route SEO follow-up (draft review)

- Continued from current main `5711ca08`, after merged #105, in isolated branch `seo/route-content-20261010`; reused existing dependencies and preserved the primary checkout.
- Corrected the English brand article's document language, completed workspace/privacy social metadata with the existing PNG, and linked verified localized Ogen practice plus Lughet browse destinations.
- Removed duplicate extensionless locale article config redirects that collided with internal rewrites in the local production server; preserved public canonicals and legacy dotted paths.
- Baseline 210 tests/full lint passed; final 213 tests/full lint/typecheck and prebuild passed. Final local production HTML audit passed for 99 tool links, 22 categories, 85 bilingual guides, 45 articles and 178 sitemap URLs, including new metadata/cookie, link, redirect and 404 checks.
- Ordinary local Webpack build hit the existing Google Font loader failure; the complete local production build passed with real already-cached font files via a build-only fetch override. Ordinary provider preview builds still require independent verification.
- Supported Chrome checks covered the English article's language toggle, a 390 px mobile RTL tool guide without main-content overflow, mobile navigation, and English/Uyghur learning destinations. Further preview evidence is recorded in the PR/report.
- See `docs/SEO_ROUTE_FOLLOWUP_2026-10-10.md` for bounded ecosystem findings and release limitations. Mission 6 remains paused; no settings or production data were changed.


### 2026-10-10 — Website links list review

**Goal**
Update `LINKS-LIST.MD` to reflect the recent moves away from Vercel and Tilim subdomains.

**Completed**
- Read the project documentation, current catalogue and existing domain-migration decisions; confirmed the list already includes all six recent custom-domain moves.
- Matched all 99 list entries to the local catalogue and cross-checked the connected repository's current URL set.
- Checked every listed destination with redirect-following HTTP requests; all 99 returned HTTP 200.
- Updated the review date, added the 89-tool custom-domain summary, and identified all ten remaining external-domain entries.

**Files Changed**
- `LINKS-LIST.MD`
- `PROGRESS.md`

**Important Notes**
- The seven listed Vercel addresses and `www.tilim.net` still serve their corresponding projects. Their likely `idirak.com` replacements had no DNS records during the check, so no unverified URLs were substituted.
- The earlier decision to retain `www.tilim.net` for Tilim is recorded in the existing progress notes. Other Tilim-subdomain migrations are already in the list.
- Documentation-only update; application source, tool IDs, previews and deployment settings are unchanged. HTTP success checks availability, not complete application behavior.
- Check results are available locally at `/private/tmp/idirak-links-20261010-health.json`.

**Next**
- Confirm exact replacement domains for the remaining external entries before updating the shared catalogue and link snapshot.


### 2026-10-10 — Idirak domain consolidation

**Goal**
Use `idirak.com` as the primary domain, migrate Tilim, audit the remaining hosting URLs, and update only confirmed catalogue addresses without purchasing or renewing domains.

**Completed**
- Reviewed the existing catalogue, project memory, earlier migration policy and provider access. The owner's consolidation instruction supersedes the earlier decision to retain Tilim's separate domain.
- Attached `tilim.idirak.com` to Vercel's existing `tillar` production project and added its provider-returned DNS-only CNAME in Cloudflare. Verified authoritative/public DNS, Vercel domain verification/configuration and certificate-validated HTTP 200.
- Chrome loaded the new Uyghur homepage and Clerk sign-in modal. Old `www.tilim.net` still serves successfully during transition; no credentials were submitted and authenticated flows were not tested.
- Updated four exact hostname references in `WarisWorks/Tillar`, reviewed the diff and TypeScript parsing, passed the provider preview build, merged PR #2 and verified production deployment `dpl_9jmFRFDNdo34rHe4miRXLtWdyFDD` for commit `466795c1607d66870ccff06ac36424675ace0a33`. Live metadata, robots and all 25 generated sitemap locations use the new origin.
- Checked all seven Vercel project domain assignments and both Netlify Production domains panels. None of these nine applications has a custom domain configured; retained their working HTTPS hosting URLs and documented exact repository/provider mappings.
- Updated tool 18, the 99-row link snapshot and generated `public/llms.txt`. All 98 other tool URLs, IDs, names, ordering and previews remain stable; there are now 90 `idirak.com` subdomains and nine temporary hosting URLs.
- Passed all 216 tests, targeted ESLint, asset/SEO/catalogue/social-card prebuild gates, fresh-route TypeScript and whitespace/diff review.
- Published the directory update through merged [Idirak PR #111](https://github.com/WarisWorks/idirak/pull/111), merge commit `a3622babccb27d8eaed8eaedcc3b85b35ad57d96`, after both Vercel and Netlify preview builds passed for the exact feature commit. The workspace is synchronized with `main`.

**Files Changed**
- `lib/constants.ts`, `LINKS-LIST.MD`, `public/llms.txt`
- `PROJECT.md`, `PROGRESS.md`, `docs/DOMAIN_CONSOLIDATION_2026-10-10.md`
- In `WarisWorks/Tillar`: `app/layout.tsx`, `app/robots.ts`, `app/sitemap.ts`, `public/sitemap.xml`

**Important Notes**
- No domain was purchased or renewed. `tilim.net` renewal remains disabled, and its old assignments/redirect remain temporarily available.
- A local negative DNS cache persisted after provisioning; authoritative DNS and both public resolvers resolve correctly, certificate-validated requests to the confirmed Vercel address succeed, and Chrome works through normal DNS.
- The shared checkout's type check hit obsolete `.next` route declarations from an earlier architecture. Fresh `next typegen` and TypeScript pass in an isolated copy at `/private/tmp/idirak-domain-consolidation/worktree`, preserving the running development server/cache.
- Provider domain checks establish configuration and HTTP checks establish availability; they do not verify every authenticated application workflow.

**Next**
- Configure the nine remaining custom domains, verify their deployments/DNS/HTTPS, then update the catalogue and each app's canonical URLs. Add old Tilim redirects after the transition is stable.


### 2026-10-10 — Retire Danishmen AI from project links

**Goal**
Remove Danishmen AI from the project links and shared catalogue at the owner's request.

**Completed**
- Removed stable tool ID 20 from `lib/constants.ts` and its unused paused-status override. All 98 retained catalogue records, including IDs, order, names and URLs, are identical to the prior catalogue.
- Removed Danishmen AI from `LINKS-LIST.MD` and renumbered the 98 display rows. Updated the domain policy/report to 90 Idirak subdomains, six Vercel addresses and two Netlify addresses; eight custom-domain migrations remain.
- Regenerated `public/llms.txt`; the catalogue now has 98 tools across 21 categories because Technology had no other tools. Updated the two existing social-card category-count test expectations.
- Removed the retired health entry and its unreferenced JPEG, recalculating totals to 98 while preserving all retained capture metadata.
- Passed all 216 tests, changed-source/test ESLint, prebuild asset/SEO/catalogue/social-card checks and `git diff --check`. Fresh `next typegen` and TypeScript pass in an isolated copy, preserving the shared development cache.

**Files Changed**
- `LINKS-LIST.MD`, `lib/constants.ts`, `lib/project-registry.ts`
- `public/llms.txt`, `public/project-health.json`; removed `public/shots/danishmen-ai.jpg`
- `scripts/og-category.test.mjs`
- `PROJECT.md`, `PROGRESS.md`, `docs/DOMAIN_CONSOLIDATION_2026-10-10.md`

**Important Notes**
- Display row numbers are sequential; stable catalogue IDs remain unchanged and ID 20 is retired. Its detail route and the empty Technology category use the existing not-found behavior.
- Danishmen AI is no longer part of the domain-consolidation goal. Earlier session/audit notes are retained as history.

**Next**
- Configure and verify the eight remaining custom domains before changing their working hosting URLs.

### 2026-10-15 — Publish the missing Pütük article

**Goal**
Resolve the article URL's HTTP 404 and retry Google Search Console indexing after the user requested publication.

**Completed**
- Confirmed the Putuk property is verified with the HTML-file method and its sitemap shows Success with one discovered page.
- Google rejected the first article indexing request because its live smartphone fetch returned 404. Current main had tool 101 but no article with the requested slug.
- Added a source-backed Uyghur introduction and FAQs, bilingual index metadata, the existing landing-page image, and reciprocal article/tool links. Sitemap, search, canonical/social metadata and structured data use the existing article pipeline.
- Regenerated `public/llms.txt`; all 216 tests, full ESLint, TypeScript, asset checks, SEO/catalogue/social-card prebuild gates and the Webpack production build pass (370 static pages).
- The production-server SEO audit passes for 99 tools, 47 articles and 180 sitemap URLs. Chrome confirms the article's readable RTL rendering, Uyghur/English UI, exact canonical, `index, follow`, Article/BreadcrumbList/FAQPage schema, and tool 101 link.
- Both hosted preview builds passed; PR #116 merged as `c9e610e2db14fa41a339623c52f7fd9e80e3b505`. Vercel production deployment `3gQpwmced9KbC73W8ggbfv7oJTPW` succeeded.
- Verified production HTTP 200 for `/en`, `/ug`, the exact article URL, `/tools/101` and `/sitemap.xml`. The article has the correct canonical, indexing rules, official source and FAQ schema; article/tool links are reciprocal and the sitemap includes the article.
- Retried Request indexing in the verified `https://www.idirak.com/` property after deployment. Google confirmed “Indexing requested” and that the URL was added to its priority crawl queue. Actual indexing is pending.

**Files Changed**
- `lib/articles/content.ts`, `lib/articles/faq.ts`, `lib/tools/related.ts`
- `public/articles/index.json`, `public/llms.txt`
- `scripts/articles-refresh.test.mjs`, `PROGRESS.md`

**Important Notes**
- Work is isolated in branch `fix/putuk-article-20261015`, based on main `cd120a2`; other local checkouts are preserved.
- The article's product descriptions were checked against the live Pütük landing page and existing product documentation. No account creation, sign-in or private workspace changes were made.
- The automatic GitHub code review completed without findings. Existing nonfatal workspace-root and redirect-count warnings remain unchanged.
- The local preview server was stopped. Browser evidence is saved in this session's `outputs/` directory (`putuk-article-live.png`, `indexing-requested.png`); earlier verification and sitemap evidence is retained there as well.

**Next**
- Check Search Console after Google processes the queued URL. Do not resubmit repeatedly; the confirmation notes that repeated submissions do not change queue priority.


### 2026-10-20 — Resolve PR #98 conflicts with current main

- Updated the Atlas AI repair branch with current main, preserving newer articles, catalogue entries, domains and progress notes.
- Retained main's regenerated llms.txt and bilingual hub fix; removed the obsolete commented Atlas article mapping.
- Kept the hub catalogue-membership regression test. Targeted membership and generated-catalogue checks pass; hosted preview checks remain the release gate.
- PR #98 remains open for explicit merge approval.


### 2026-10-24 — Retire Snake (yilan.idirak.com) and list Teklimakan

**Goal**
Retire the Snake game at the owner's request and list the new Teklimakan site (`teklimakan.idirak.com`) in its place.

**Completed**
- Removed stable tool ID 45 (Snake, `WarisWorks/robo-snake-arcade`, Vercel project `yilan`) from `lib/constants.ts`, its bilingual guide from `lib/tools/content.ts`, its health entry and `public/shots/yilan.jpg`. ID 45 is retired; its detail route uses the existing not-found behaviour.
- Added Teklimakan as tool ID 102 (Culture, marked new) with a bilingual guide and FAQ covering the poplar, river, oasis and sand sections, the virtual plant-a-poplar grove and the Ask the desert guide. Descriptions were checked against the live Uyghur and English pages.
- Added a 640×400 landing-page thumbnail and its health-manifest entry. The capture script reported the page as still loading, so the thumbnail was taken after a longer settle with the same viewport, scale and JPEG quality.
- Regenerated `public/llms.txt`; replaced tool 45 with 102 in the bilingual-guide list of `scripts/check-seo-pages.mjs`; updated `LINKS-LIST.MD` (Snake removed, Teklimakan appended).
- The `yilan.idirak.com` CNAME was deleted from Cloudflare DNS on the same day; the Vercel project and GitHub repository were kept.

**Next**
- After merge, verify `/tools/102` in both languages and that `/tools/45` returns not-found.

