// Run from the repository root. Only the recordings matching the public text
// are copied. Keep the input project (which may contain private drafts) outside Git.
import { createHash } from "node:crypto";
import { mkdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { loadTypeScript } from "./lib/load-typescript.mjs";
import { parseTools } from "./lib/project-data.mjs";

const [key, file] = process.argv.slice(2);
if (!/^(article|tool|word)\/[a-z0-9-]+$/.test(key) || !file) {
  throw Error("Usage: node scripts/stage-narration.mjs <article/slug|tool/id|word/slug> <approved.awaz-project.json>");
}
const [kind, id] = key.split("/");
const read = path => JSON.parse(readFileSync(path, "utf8"));
const { spokenArticle, matchingTakes } = await loadTypeScript("lib/awaz.ts");
function articleText() {
  const article = read("public/articles/index.json").find(item => item.id === id);
  if (article) return spokenArticle(article.title.uy, read(`content/articles/${id}.json`).blocks);
}
async function wordText() {
  const { readGlossaryWords } = await loadTypeScript("lib/word-of-the-day.ts");
  const { glossarySlug } = await loadTypeScript("lib/articles/glossary.ts");
  const glossary = read("content/articles/uyghur-ai-glossary.json");
  const word = readGlossaryWords(glossary.blocks, glossarySlug).find(word => word.id === id);
  if (word) return word.uy + ". " + word.definition;
}
const text = kind === "article" ? articleText() : kind === "word" ? await wordText()
  : parseTools(message => { throw Error(message); }).find(tool => String(tool.id) === id)?.uyghurDescription;
if (!text) throw Error("Unknown page or empty narration");
if (statSync(file).size > 40 * 1024 * 1024) throw Error("Project exceeds 40 MB");
const clips = matchingTakes(read(file), text);
if (!clips.length) throw Error("No complete set of takes for the current Uyghur text");
const files = await Promise.all(clips.map(async blob => {
  const bytes = Buffer.from(await blob.arrayBuffer());
  const ext = blob.type === "audio/wav" ? "wav" : blob.type === "audio/mpeg" ? "mp3" : "ogg";
  const magic = bytes.toString("ascii", 0, 4);
  const valid = ext === "wav" ? magic === "RIFF" && bytes.toString("ascii", 8, 12) === "WAVE"
    : ext === "ogg" ? magic === "OggS" : magic.startsWith("ID3") || (bytes[0] === 255 && (bytes[1] & 224) === 224);
  if (!valid) throw Error("Unexpected audio format");
  const digest = createHash("sha256").update(bytes).digest("hex").slice(0, 24);
  return { path: `/narrations/${digest}.${ext}`, bytes };
}));
const manifest = read("content/narrations.json");
mkdirSync("public/narrations", { recursive: true });
for (const clip of files) writeFileSync("public" + clip.path, clip.bytes);
manifest[key] = files.map(clip => clip.path);
writeFileSync("content/narrations.json", JSON.stringify(manifest, null, 2) + "\n");
console.log(`Prepared ${files.length} clip(s) for ${key}. Check the audio before committing.`);
