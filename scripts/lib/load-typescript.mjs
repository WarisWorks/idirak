import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import ts from "typescript";

/** Load standalone TypeScript helpers in tests on Node 20, without type stripping.
 * Data URL modules support built-in imports; relative imports are not supported.
 */
export async function loadTypeScript(sourceUrl) {
  const { outputText } = ts.transpileModule(readFileSync(sourceUrl, "utf8"), {
    fileName: fileURLToPath(sourceUrl),
    compilerOptions: {
      module: ts.ModuleKind.ES2022,
      target: ts.ScriptTarget.ES2022,
    },
  });

  return import(`data:text/javascript;base64,${Buffer.from(outputText).toString("base64")}`);
}
