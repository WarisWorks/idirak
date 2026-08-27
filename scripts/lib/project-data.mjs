import fs from "node:fs";
import path from "node:path";
import process from "node:process";
import ts from "typescript";

/**
 * Reads the project list straight out of `lib/constants.ts` with the TypeScript
 * AST, so plain Node scripts can use it without a TS pipeline or pulling
 * lucide-react's React components into a CLI process.
 */

export const ROOT_DOMAIN = "idirak.com";

function objectProperty(node, name) {
  if (!ts.isObjectLiteralExpression(node)) return undefined;
  return node.properties.find(
    (property) =>
      ts.isPropertyAssignment(property) &&
      (ts.isIdentifier(property.name) ||
        ts.isStringLiteral(property.name) ||
        ts.isNumericLiteral(property.name)) &&
      property.name.text === name,
  );
}

function literalValue(node) {
  if (ts.isStringLiteral(node) || ts.isNumericLiteral(node)) return node.text;
  return undefined;
}

export function slugify(value) {
  return value
    .normalize("NFKD")
    .toLowerCase()
    .replace(/&/g, " and ")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

/** Mirrors `getProjectSlug` in lib/project-registry.ts. */
export function projectSlug(project, url) {
  const suffix = `.${ROOT_DOMAIN}`;
  return url.hostname.endsWith(suffix)
    ? url.hostname.slice(0, -suffix.length)
    : slugify(project.englishName) || `project-${project.id}`;
}

/**
 * @param {(message: string) => void} [onError] called per malformed entry;
 *   defaults to throwing so a careless caller cannot silently get a short list.
 */
export function parseTools(onError) {
  const report =
    onError ??
    ((message) => {
      throw new Error(message);
    });

  const filePath = path.join(process.cwd(), "lib/constants.ts");
  const source = ts.createSourceFile(
    "lib/constants.ts",
    fs.readFileSync(filePath, "utf8"),
    ts.ScriptTarget.Latest,
    true,
    ts.ScriptKind.TS,
  );

  let toolsArray;
  for (const statement of source.statements) {
    if (!ts.isVariableStatement(statement)) continue;
    for (const declaration of statement.declarationList.declarations) {
      if (
        ts.isIdentifier(declaration.name) &&
        declaration.name.text === "tools" &&
        declaration.initializer &&
        ts.isArrayLiteralExpression(declaration.initializer)
      ) {
        toolsArray = declaration.initializer;
      }
    }
  }

  if (!toolsArray) {
    report("lib/constants.ts must export tools as an array literal");
    return [];
  }

  return toolsArray.elements.flatMap((element, index) => {
    if (!ts.isObjectLiteralExpression(element)) {
      report(`Tool entry ${index} must be an object literal`);
      return [];
    }

    const idProperty = objectProperty(element, "id");
    const urlProperty = objectProperty(element, "url");
    const nameProperty = objectProperty(element, "name");
    const idText = idProperty && literalValue(idProperty.initializer);
    const rawUrl = urlProperty && literalValue(urlProperty.initializer);
    let englishName;

    if (nameProperty && ts.isObjectLiteralExpression(nameProperty.initializer)) {
      const englishNameProperty = objectProperty(nameProperty.initializer, "en");
      englishName =
        englishNameProperty && literalValue(englishNameProperty.initializer);
    }

    if (!idText || !rawUrl || !englishName) {
      report(
        `Tool entry ${index} must have literal id, name.en, and url fields`,
      );
      return [];
    }

    return [{ id: Number(idText), englishName, rawUrl }];
  });
}

/** Projects as `{id, name, url, slug}`, ready for a capture or link run. */
export function readProjectTargets() {
  return parseTools().map((project) => {
    const url = new URL(project.rawUrl);
    return {
      id: project.id,
      name: project.englishName,
      url: project.rawUrl,
      slug: projectSlug(project, url),
    };
  });
}
