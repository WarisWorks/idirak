import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";

// Source Code Pro and Space Grotesk have no Arabic letters. A rule that names
// one of them alone hands Uyghur labels to whatever font the device has.
test("Latin-only font stacks name the Uyghur font first", () => {
  for (const dir of ["app", "components"]) {
    for (const file of readdirSync(dir, { recursive: true })) {
      if (!String(file).endsWith(".css")) continue;
      assert.doesNotMatch(
        readFileSync(`${dir}/${file}`, "utf8"),
        /font-family:\s*var\(--font-(?:code|grotesk)/,
        `${dir}/${file}`,
      );
    }
  }
});
