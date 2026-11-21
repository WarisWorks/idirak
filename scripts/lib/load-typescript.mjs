import { existsSync, readFileSync } from "node:fs";
import { fileURLToPath, pathToFileURL } from "node:url";
import ts from "typescript";

const projectRoot = new URL("../../", import.meta.url);

/**
 * Where a module specifier inside a loaded file points: `@/…` (the project
 * root, as in tsconfig) or `./…` / `../…`, as a .ts/.tsx file or index.
 * Anything else (node: built-ins, packages) is left to Node.
 */
function resolveLocal(specifier, fromUrl) {
  let base;
  if (specifier.startsWith("@/")) base = new URL(specifier.slice(2), projectRoot);
  else if (specifier.startsWith("./") || specifier.startsWith("../")) base = new URL(specifier, fromUrl);
  else return null;
  for (const candidate of ["", ".ts", ".tsx", "/index.ts", "/index.tsx"]) {
    const url = new URL(base.href + candidate);
    if (/\.tsx?$/.test(url.pathname) && existsSync(fileURLToPath(url))) return url;
  }
  return null;
}

/** Transpiles one file to a data: URL, after doing the same for its local imports. */
function toDataUrl(sourceUrl, seen) {
  const key = sourceUrl.href;
  if (seen.has(key)) return seen.get(key);
  const { outputText } = ts.transpileModule(readFileSync(sourceUrl, "utf8"), {
    fileName: fileURLToPath(sourceUrl),
    compilerOptions: {
      module: ts.ModuleKind.ES2022,
      target: ts.ScriptTarget.ES2022,
      jsx: ts.JsxEmit.ReactJSX,
    },
  });
  const linked = outputText.replace(
    /(\bfrom\s*|\bimport\s*\(\s*|\bimport\s+)(["'])([^"']+)\2/g,
    (match, lead, quote, specifier) => {
      const target = resolveLocal(specifier, sourceUrl);
      return target ? `${lead}${quote}${toDataUrl(target, seen)}${quote}` : match;
    },
  );
  const url = `data:text/javascript;base64,${Buffer.from(linked).toString("base64")}`;
  seen.set(key, url);
  return url;
}

/**
 * Load TypeScript helpers in tests on Node 20, without type stripping.
 *
 * Local .ts imports (`@/lib/…`, `./…`) are transpiled and linked as well, so
 * a helper may import another helper. JSON and package imports from inside a
 * loaded file are not supported: keep helpers that tests load free of them.
 */
export async function loadTypeScript(sourceUrl) {
  const url = sourceUrl instanceof URL ? sourceUrl : pathToFileURL(sourceUrl);
  return import(toDataUrl(url, new Map()));
}
