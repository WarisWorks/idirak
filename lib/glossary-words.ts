import glossaryContent from "@/content/articles/uyghur-ai-glossary.json";
import { glossarySlug } from "@/lib/articles/glossary";
import {
  readGlossaryWords,
  tokyoDay,
  wordForDay,
  type GlossaryBlock,
  type GlossaryWord,
} from "@/lib/word-of-the-day";

export * from "@/lib/word-of-the-day";

/** Every row of the AI glossary, in glossary order (lib/word-of-the-day.ts). */
export const glossaryWords: readonly GlossaryWord[] = Object.freeze(
  readGlossaryWords((glossaryContent as { blocks: GlossaryBlock[] }).blocks, glossarySlug),
);

export function getWord(id: string): GlossaryWord | undefined {
  return glossaryWords.find((word) => word.id === id);
}

/** Today's word, by the Tokyo calendar. */
export function wordOfTheDay(now: Date = new Date()): GlossaryWord {
  return wordForDay(tokyoDay(now), glossaryWords);
}
