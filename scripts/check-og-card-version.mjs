#!/usr/bin/env node
import {
  CARD_DESIGN_SOURCES,
  DESIGN_VERSION_SOURCE,
  fingerprintCardDesign,
  readRecordedDesignVersion,
} from "./lib/og-card-fingerprint.mjs";

/**
 * Build-time guard: the recorded card design version must match the files that
 * draw the card.
 *
 * A unit test asserts the same thing, but nothing runs the test suite on the
 * way to production — `prebuild` is the only hook the deploy goes through — so
 * a redesign shipped without one would keep the old version and every shared
 * category link would go on showing the old picture. This runs in `prebuild`,
 * beside the llms.txt freshness check, and fails the build instead.
 */

const expected = fingerprintCardDesign();
const recorded = readRecordedDesignVersion();

if (recorded === expected) {
  console.log(`Category card design version is current (${recorded}).`);
  process.exit(0);
}

console.error(
  [
    "The category card design changed but its version did not.",
    "",
    `  recorded: ${recorded}`,
    `  expected: ${expected}`,
    "",
    `Set OG_CARD_DESIGN_VERSION in ${DESIGN_VERSION_SOURCE} to "${expected}".`,
    "Without it the cards keep their old URLs and shared links keep showing",
    "the old picture.",
    "",
    "Fingerprinted files:",
    ...CARD_DESIGN_SOURCES.map((file) => `  ${file}`),
  ].join("\n"),
);
process.exit(1);
