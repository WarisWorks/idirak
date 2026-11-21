import { projectRegistry } from "@/lib/project-registry";
import { englishAddress } from "@/lib/i18n/routes";
import { CANONICAL_SITE_ORIGIN } from "@/lib/seo";
import { networkScriptSource, type NetworkEntry } from "@/lib/network-embed";

// Built once per deploy: the catalogue only changes with the code.
export const dynamic = "force-static";

/** The Idirak network bar every app embeds (lib/network-embed.ts). */
export function GET() {
  const entries: NetworkEntry[] = projectRegistry
    .filter((project) => project.status === "active")
    .map((project) => ({
      i: project.id,
      n: project.name.uy,
      e: project.name.en,
      u: project.canonicalUrl,
      c: project.category.key,
      p: project.directoryPath,
      q: englishAddress(project.directoryPath) ?? project.directoryPath,
    }));
  return new Response(networkScriptSource(entries, CANONICAL_SITE_ORIGIN), {
    headers: {
      "content-type": "text/javascript; charset=utf-8",
      // Caching and CORS come from the /embed/* rule in next.config.ts (and
      // netlify.toml), shared with the word widget.
    },
  });
}
