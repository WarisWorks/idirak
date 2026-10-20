import { createHash } from "node:crypto";

/**
 * Cache-busting versions for the social cards this app renders itself.
 *
 * Next appends a content hash to the images it wires up through the
 * `opengraph-image` file convention — `?2e3fcf886a1062ce` on the project
 * cards — so a changed picture is served under a changed URL. Social crawlers
 * keep images by URL, and a category page names its own image so it can give
 * each card alt text of its own, which means it has to supply that version
 * itself or a shared link would keep showing the old bitmap after a label, a
 * count, or the card design changed.
 *
 * Server-only: `node:crypto` must not reach the browser bundle.
 */

/**
 * Fingerprint of everything that decides how a card looks rather than what it
 * says: the card component, the shared palette, the text ordering rules, and
 * the font it is drawn in.
 *
 * It is written down rather than computed because those sources are not on
 * disk at runtime — `output: standalone` ships the build, not the tree.
 * `npm run check:og-version` hashes the same files and fails with the value to
 * paste here if any of them changes. It runs in `prebuild`, so a redesign
 * shipped without a bump fails the deploy rather than silently keeping the old
 * URLs; a unit test asserts the same thing for anyone running the suite.
 *
 * Text the card renders through a helper — the tool-count phrase — is passed
 * to `ogCardVersion` as rendered text instead of being fingerprinted here, so
 * rewording it moves the URL without dragging the whole project registry into
 * this value.
 */
export const OG_CARD_DESIGN_VERSION = "4edc7213f2c4598b";

/**
 * A stable, short version for one card, covering both what it says and the
 * design it is drawn with. The same inputs always give the same string, so a
 * rebuild that changes nothing leaves every URL exactly where it was.
 */
export function ogCardVersion(inputs: readonly (string | number)[]): string {
  return createHash("sha256")
    .update([OG_CARD_DESIGN_VERSION, ...inputs].join(" "))
    .digest("hex")
    .slice(0, 16);
}
