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

    // Optional extras. Callers that only need identity ignore them; the
    // llms.txt generator needs the prose and the grouping.
    const localized = (property, language) => {
      if (!property || !ts.isObjectLiteralExpression(property.initializer)) {
        return undefined;
      }
      const value = objectProperty(property.initializer, language);
      return value && literalValue(value.initializer);
    };

    const descriptionProperty = objectProperty(element, "description");
    const categoryProperty = objectProperty(element, "category");

    let categoryKey;
    let categoryLabel;
    let categoryLabelUy;
    if (categoryProperty && ts.isObjectLiteralExpression(categoryProperty.initializer)) {
      const keyProperty = objectProperty(categoryProperty.initializer, "key");
      categoryKey = keyProperty && literalValue(keyProperty.initializer);
      const labelProperty = objectProperty(categoryProperty.initializer, "label");
      categoryLabel = localized(labelProperty, "en");
      categoryLabelUy = localized(labelProperty, "uy");
    }

    return [
      {
        id: Number(idText),
        englishName,
        rawUrl,
        uyghurName: localized(nameProperty, "uy"),
        description: localized(descriptionProperty, "en"),
        uyghurDescription: localized(descriptionProperty, "uy"),
        categoryKey,
        categoryLabel,
        categoryLabelUy,
      },
    ];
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

/** Everything the llms.txt generator needs about a project, in registry order. */
export function readProjectCatalogue() {
  return parseTools().map((project) => {
    const url = new URL(project.rawUrl);
    return {
      id: project.id,
      name: project.englishName,
      uyghurName: project.uyghurName ?? "",
      description: project.description ?? "",
      url: project.rawUrl,
      host: url.hostname,
      slug: projectSlug(project, url),
      categoryKey: project.categoryKey ?? "other",
      categoryLabel: project.categoryLabel ?? "Other",
      // The Uyghur label is what the category card actually renders, so the
      // layout guards must measure this one rather than the English label.
      categoryLabelUy: project.categoryLabelUy ?? "",
    };
  });
}

/**
 * The canonical visitor-facing social profiles, read from lib/seo.ts so
 * llms.txt and the footer cannot drift apart. Organization JSON-LD may include
 * additional official identity profiles.
 */
export function readSocialProfiles() {
  const source = ts.createSourceFile(
    "lib/seo.ts",
    fs.readFileSync(path.join(process.cwd(), "lib/seo.ts"), "utf8"),
    ts.ScriptTarget.Latest,
    true,
    ts.ScriptKind.TS,
  );

  const profiles = {};
  for (const statement of source.statements) {
    if (!ts.isVariableStatement(statement)) continue;
    for (const declaration of statement.declarationList.declarations) {
      if (
        !ts.isIdentifier(declaration.name) ||
        declaration.name.text !== "SOCIAL_PROFILES" ||
        !declaration.initializer
      ) {
        continue;
      }
      // `{...} as const` wraps the object literal in an assertion.
      const literal = ts.isAsExpression(declaration.initializer)
        ? declaration.initializer.expression
        : declaration.initializer;
      if (!ts.isObjectLiteralExpression(literal)) continue;
      for (const property of literal.properties) {
        if (!ts.isPropertyAssignment(property) || !ts.isIdentifier(property.name)) {
          continue;
        }
        const value = literalValue(property.initializer);
        if (value) profiles[property.name.text] = value;
      }
    }
  }

  if (!Object.keys(profiles).length) {
    throw new Error("Could not read SOCIAL_PROFILES from lib/seo.ts");
  }
  return profiles;
}
