import { publicJson } from "@/lib/api/public-json";
import { projectRegistry } from "@/lib/project-registry";
import { englishAddress } from "@/lib/i18n/routes";
import { absoluteUrl } from "@/lib/seo";

// Built once per deploy: the catalogue only changes with the code.
export const dynamic = "force-static";

/** Every active Idirak tool, in both languages. */
export function GET() {
  const tools = projectRegistry
    .filter((project) => project.status === "active")
    .map((project) => ({
      id: project.id,
      slug: project.slug,
      name: project.name,
      description: project.description,
      category: { key: project.category.key, label: project.category.label },
      url: project.canonicalUrl,
      page: {
        ug: absoluteUrl(project.directoryPath),
        en: absoluteUrl(englishAddress(project.directoryPath) ?? project.directoryPath),
      },
      isNew: Boolean(project.isNew),
    }));
  return publicJson({ count: tools.length, tools });
}
