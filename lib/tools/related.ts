import { tools } from "@/lib/constants";

/**
 * Hand-curated links between a tool and the articles that genuinely explain the
 * technology behind it.
 *
 * The mapping is written in one direction only — tool to articles — and the
 * reverse is derived below, so an edge can never exist on one page and be
 * missing on the other.
 *
 * Entries are added by hand on purpose. Matching on keywords would happily pair
 * the Uyghur names dictionary with the RAG article because both mention
 * "search", and a reader who follows that link learns nothing. A tool with no
 * genuinely related article simply has no entry; that is the expected state for
 * most of the games, design and lifestyle tools.
 *
 * Both sides are validated by scripts/validate-seo.mjs: every key must be a real
 * tool id and every value a real article id.
 */
export const toolArticleLinks: Readonly<Record<number, readonly string[]>> =
  Object.freeze({
    // Oghuz AI — a Turkic-language assistant, so the open-model landscape is
    // the relevant background.
    10: ["uyghur-nlp-low-resource", "open-source-llms", "ai-encyclopedia", "uyghur-prompting"],
    // Idirak search portal — an AI answer engine.
    12: ["ai-search-engines", "perplexity-ai"],
    // Idrak AI searches a Uyghur cultural corpus. RAG is the lookup path;
    // an LLM wiki is the compiled-knowledge alternative over the same kind of
    // curated sources.
    13: ["ai-search-engines", "rag-ai-algorithms", "llm-wiki"],
    16: ["ai-encyclopedia", "ai-search-engines"],
    // Writing stories with AI assistance is prompt work.
    19: ["prompt-engineering", "uyghur-prompting"],
    24: ["python-ai", "vibe-coding", "docker-containers"],
    // A collection of Uyghur dictionaries and a glossary of AI terms are the
    // same kind of reference work, in the same language.
    36: ["uyghur-ai-glossary"],
    // A spell checker lives or dies on the script and orthography problems the
    // low-resource article is about.
    85: ["uyghur-nlp-low-resource"],
    27: ["uyghur-nlp-low-resource", "openai-chatgpt", "google-gemini", "uyghur-prompting"],
    28: ["openai-chatgpt", "anthropic-claude", "ai-models-2026-comparison", "how-a-language-model-answers", "reasoning-models-chain-of-thought", "context-window", "ai-hallucinations", "ai-chat-privacy"],
    49: ["ocr-text-recognition", "object-detection"],
    50: ["speech-ai-asr-tts", "ai-encyclopedia"],
    // Adapting a speech model to Uyghur audio is a fine-tuning problem.
    51: ["speech-ai-asr-tts", "fine-tuning"],
    // Synthetic speech is also what voice-clone scams are made of.
    52: ["speech-ai-asr-tts", "ai-deepfakes"],
    // A speed test is what a reader reaches for while reading about VPNs.
    53: ["vpn-virtual-private-network"],
    60: ["ai-image-video-generation", "prompt-engineering", "ai-deepfakes"],
    68: ["ocr-text-recognition", "object-detection", "detection-models-yolo"],
    70: [
      "uyghur-nlp-low-resource",
      "open-source-llms",
      "ollama-local-llm",
      "huggingface",
      "ai-models-2026-comparison",
      "how-a-language-model-answers",
    ],
    71: ["ai-agents", "ai-agents-compare", "build-your-own-agent", "mcp-model-context-protocol", "langchain", "llm-wiki"],
    81: ["vibe-coding", "hosting-platforms"],
    101: ["putuk-uyghur-workspace"],
  });

/**
 * A hub article such as the AI encyclopedia is related to nine tools, and
 * printing all of them turns a useful section into a link dump. Six is the
 * point where the block still reads as a recommendation.
 */
const MAX_TOOLS_PER_ARTICLE = 6;

const reverseIndex: ReadonlyMap<string, readonly number[]> = (() => {
  const index = new Map<string, number[]>();

  for (const [toolId, articleIds] of Object.entries(toolArticleLinks)) {
    for (const articleId of articleIds) {
      const bucket = index.get(articleId);
      if (bucket) {
        bucket.push(Number(toolId));
      } else {
        index.set(articleId, [Number(toolId)]);
      }
    }
  }

  // Sorting keeps the rendered order stable no matter how the map is edited.
  for (const bucket of index.values()) bucket.sort((a, b) => a - b);

  return index;
})();

export function articleIdsForTool(toolId: number): readonly string[] {
  return toolArticleLinks[toolId] ?? [];
}

export function toolsForArticle(articleId: string) {
  const ids = reverseIndex.get(articleId) ?? [];
  return ids
    .slice(0, MAX_TOOLS_PER_ARTICLE)
    .map((id) => tools.find((tool) => tool.id === id))
    .filter((tool): tool is (typeof tools)[number] => Boolean(tool));
}
