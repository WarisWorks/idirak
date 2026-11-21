/**
 * Which Idirak tools put a glossary term to work: the OCR scanner for "OCR",
 * the speech tools for "ASR" and "TTS", and so on.
 *
 * Each term's page (/word/<id>) lists its tools, and each of those tool pages
 * links back to the term, so a reader (and a search engine) can move between
 * "what is this?" and "where can I use it?" in both directions.
 *
 * Picked by hand on purpose, like lib/tools/related.ts: matching words
 * automatically would tie "Model" to every tool that mentions a model.
 * Keys are glossary ids (`glossarySlug` of the English term) and values are
 * tool ids from lib/constants.ts; scripts/glossary-tools.test.mjs checks both.
 *
 * No imports, so tests can load it directly.
 */
export const GLOSSARY_TOOLS: Readonly<Record<string, readonly number[]>> = Object.freeze({
  "artificial-intelligence": [13, 70, 12],
  "large-language-model": [70, 12, 28],
  model: [70],
  "local-model": [70],
  training: [70],
  "fine-tuning": [70],
  inference: [70],
  rag: [12],
  "similarity-search": [12],
  hallucination: [12],
  agent: [71],
  "tool-use": [71],
  prompt: [59],
  "prompt-engineering": [59],
  "diffusion-model": [59],
  ocr: [68, 49, 13],
  "computer-vision": [68, 49],
  asr: [51, 50, 13],
  tts: [52, 13],
  multimodal: [13],
});

/** Tool ids for a glossary term, best match first. */
export function toolIdsForWord(wordId: string): readonly number[] {
  return GLOSSARY_TOOLS[wordId] ?? [];
}

/** Glossary ids whose term a tool puts to work, in glossary-map order. */
export function wordIdsForTool(toolId: number): string[] {
  return Object.entries(GLOSSARY_TOOLS)
    .filter(([, toolIds]) => toolIds.includes(toolId))
    .map(([wordId]) => wordId);
}
