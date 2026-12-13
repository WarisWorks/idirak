import type { Tool } from "./constants";
import { searchContent } from "./search-content";
import { foldForSearch } from "./search-normalize";

type SearchTool = Pick<Tool, "id" | "name" | "description" | "category">;

// Ordered catalogue IDs are also the order of steps for multi-tool tasks.
// Match phrases, never a lone ambiguous noun such as "voice" or "text".
const tasks: [RegExp, number[]][] = [
  [/\b(?:pdf|document|scan|image|photo|book)\b.*\b(?:speech|audio|audiobook|aloud|voice)\b|\b(?:read|listen to)\b.*\b(?:document|pdf|book)\b|(?:ھۆججەت|رەسىم|كىتاب|pdf).*(?:ئاۋاز|ئوقۇپ|ئاڭلا)/, [68, 52]],
  [/\b(?:translate|translation)\b.*\b(?:scan|photo|image|pdf|document)\b|(?:رەسىم|ھۆججەت|pdf).*تەرجىمە/, [68, 27]],
  [/\b(?:transcribe|dictation|dictate|asr)\b|\b(?:speech|audio|voice|recording)\b.*\b(?:text|words|transcript)\b|(?:ئاۋاز|نۇتۇق|سۆزلىگەن).*تېكىست/, [50, 51]],
  [/\b(?:tts|read aloud|read .* aloud|voice ?over)\b|\b(?:text|article|writing|story)\b.*\b(?:speech|voice|audio)\b|(?:تېكىست|ماقالە|يېزىق).*(?:ئاۋاز|ئوقۇپ|ئاڭلا)/, [52]],
  [/\b(?:extract|recognize|scan|read|copy|get)\b.*\b(?:photo|image|scan|screenshot|picture|pdf)\b|\b(?:image|picture|pdf|photo) to text\b|(?:رەسىم|سۈرەت|ھۆججەت|pdf).*(?:خەت|تېكىست|يېزىق)/, [68, 49]],
  [/\b(?:check|fix|correct)\b.*\b(?:spelling|typos|mistakes)\b|\bspell ?check\b|ئىملا.*(?:تەكشۈر|خاتا|تۈزەت)/, [85]],
  [/\b(?:translate|translator)\b|تەرجىمە قىل/, [27]],
  [/\b(?:learn|study|practice|teach)\b.*\b(?:uyghur|uighur)\b|ئۇيغۇرچە.*ئۆگ|ئۇيغۇر تىلى.*ئۆگ/, [31, 72, 5]],
  [/\b(?:look up|meaning of|define)\b|سۆز.*مەنىسى/, [100]],
  [/\b(?:remove|erase|delete)\b.*\bbackground\b|تەگلىك.*ئۆچۈر/, [3]],
  [/\b(?:subtitle|caption)s?\b.*\bvideo\b|\bvideo\b.*\b(?:subtitle|caption)s?\b|سىن.*خەتلىك/, [105]],
];

// Fold keyboard alternatives identically on both sides, retaining regex syntax.
const intents = tasks.map(([pattern, ids]) => ({
  pattern: new RegExp(pattern.source.replace(/[\u0600-\u06ff]+/g, foldForSearch)), ids,
}));

export function searchTools<T extends SearchTool>(scope: readonly T[], query: string, limit = scope.length): T[] {
  const matches = searchContent(scope, query, tool => ({
    titles: [tool.name.uy, tool.name.en],
    details: [tool.description.uy, tool.description.en, tool.category.label.uy, tool.category.label.en],
  }), limit);
  const phrase = foldForSearch(query).replace(/[-–—]/g, " ");
  if (!phrase || phrase.length > 240 || limit < 1) return matches;
  const intent = intents.find(({ pattern }) => pattern.test(phrase));
  if (!intent || matches.some(tool => [tool.name.uy, tool.name.en].some(name => foldForSearch(name) === phrase))) return matches;
  const steps = intent.ids.flatMap(id => scope.filter(tool => tool.id === id));
  return [...new Set([...steps, ...matches])].slice(0, limit);
}
