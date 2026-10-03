export type Bilingual = { uy: string; en: string };

export type LearningStep = {
  n: number;
  id: string;
  label: Bilingual;
  /** A second article that belongs to the same step, such as OCR beside speech. */
  also?: string;
};

/** The order a new reader should follow. Titles come from the article index. */
export const LEARNING_PATH: readonly LearningStep[] = [
  { n: 1, id: "ai-encyclopedia", label: { uy: "AI نېمە", en: "What AI is" } },
  {
    n: 2,
    id: "how-a-language-model-answers",
    label: { uy: "قانداق جاۋاب بېرىدۇ", en: "How a model answers" },
  },
  { n: 3, id: "uyghur-ai-glossary", label: { uy: "ئاتالغۇلار", en: "The glossary" } },
  {
    n: 4,
    id: "prompt-engineering",
    label: { uy: "تەلەپ يېزىش", en: "How to write a prompt" },
    also: "uyghur-prompting",
  },
  { n: 5, id: "rag-ai-algorithms", label: { uy: "RAG", en: "RAG" } },
  { n: 6, id: "ai-agents", label: { uy: "ئاگېنت", en: "Agents" } },
  {
    n: 7,
    id: "speech-ai-asr-tts",
    label: { uy: "ئاۋاز ۋە OCR", en: "Uyghur speech and OCR" },
    also: "ocr-text-recognition",
  },
];

export type PathLink = { id: string; title: Bilingual };

export type PathNav = {
  index: number;
  total: number;
  label: Bilingual;
  prev: PathLink | null;
  next: PathLink | null;
  sibling: PathLink | null;
};

export function pathNavFor(
  articleId: string,
  titleOf: (id: string) => Bilingual | undefined,
): PathNav | null {
  const index = LEARNING_PATH.findIndex(
    (step) => step.id === articleId || step.also === articleId,
  );
  if (index < 0) return null;

  const step = LEARNING_PATH[index];
  const siblingId =
    step.also && step.id === articleId
      ? step.also
      : step.id !== articleId
        ? step.id
        : null;

  const link = (id: string | undefined): PathLink | null => {
    if (!id) return null;
    const title = titleOf(id);
    return title ? { id, title } : null;
  };

  return {
    index,
    total: LEARNING_PATH.length,
    label: step.label,
    prev: link(LEARNING_PATH[index - 1]?.id),
    next: link(LEARNING_PATH[index + 1]?.id),
    sibling: link(siblingId ?? undefined),
  };
}
