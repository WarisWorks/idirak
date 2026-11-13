import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { pathToFileURL } from "node:url";
import ts from "typescript";

/**
 * Loads lib/admin/<name>.ts for tests. The admin modules import each other
 * with relative paths, which a data: URL module cannot resolve, so the whole
 * folder is transpiled side by side into a temporary directory (type-only
 * "@/…" imports disappear in the transpile).
 */
let dir;

export async function loadAdmin(name) {
  if (!dir) {
    dir = fs.mkdtempSync(path.join(os.tmpdir(), "idirak-admin-"));
    const source = new URL("../../lib/admin/", import.meta.url);
    for (const file of fs.readdirSync(source)) {
      if (!file.endsWith(".ts")) continue;
      const { outputText } = ts.transpileModule(fs.readFileSync(new URL(file, source), "utf8"), {
        compilerOptions: { module: ts.ModuleKind.ES2022, target: ts.ScriptTarget.ES2022 },
      });
      fs.writeFileSync(
        path.join(dir, file.replace(/\.ts$/, ".mjs")),
        outputText.replace(/from "\.\/([a-z-]+)"/g, 'from "./$1.mjs"'),
      );
    }
  }
  return import(pathToFileURL(path.join(dir, `${name}.mjs`)).href);
}
