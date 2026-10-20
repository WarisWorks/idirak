import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import ts from "typescript";
import { parseTools } from "./lib/project-data.mjs";

test("the Uyghur AI hub only lists tools in the current catalogue", () => {
  const toolIds = new Set(parseTools().map((tool) => tool.id));
  const source = ts.createSourceFile(
    "uyghur-ai-hub.ts",
    fs.readFileSync(new URL("../lib/uyghur-ai-hub.ts", import.meta.url), "utf8"),
    ts.ScriptTarget.Latest,
    true,
  );
  let groups = 0;

  function visit(node) {
    if (ts.isPropertyAssignment(node) && node.name.getText(source) === "toolIds") {
      assert.ok(ts.isArrayLiteralExpression(node.initializer));
      assert.ok(node.initializer.elements.length > 0);
      groups++;
      for (const id of node.initializer.elements) {
        assert.ok(ts.isNumericLiteral(id));
        assert.ok(toolIds.has(Number(id.text)), `Hub lists unknown tool ${id.text}`);
      }
    }
    ts.forEachChild(node, visit);
  }

  visit(source);
  assert.ok(groups > 0, "The hub must contain tool groups");
});
