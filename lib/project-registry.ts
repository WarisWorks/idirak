import type { Tool } from "./constants";
import { tools } from "./constants";
import { CANONICAL_SITE_ORIGIN } from "./seo";

export { CANONICAL_SITE_ORIGIN };
export const IDIRAK_ROOT_DOMAIN = "idirak.com";

export type ProjectLanguage = "ug" | "en";
export type ProjectStatus = "active" | "beta" | "paused" | "retired";
export type ProjectDeployment = "main-site" | "subdomain" | "external";

export interface ProjectRecord {
  id: number;
  name: Tool["name"];
  slug: string;
  canonicalUrl: string;
  description: Tool["description"];
  languages: readonly ProjectLanguage[];
  status: ProjectStatus;
  deployment: ProjectDeployment;
  /**
   * Controls whether the main website's directory page is in its sitemap.
   * A subdomain application's canonicalUrl belongs only in that host's sitemap.
   */
  includeInMainSitemap: boolean;
  directoryPath: `/tools/${number}`;
  icon: Tool["icon"];
  category: Tool["category"];
  isNew?: boolean;
}

const DIRECTORY_LANGUAGES = Object.freeze(["ug", "en"] as const);
const IDIRAK_SUBDOMAIN_SUFFIX = `.${IDIRAK_ROOT_DOMAIN}`;
const AI_OCR_PROJECT_ID = 68;
const AI_OCR_CANONICAL_URL = "https://aiocr.idirak.com/";
const MISSPELLED_ROOT_DOMAIN = ["idir", "ka.com"].join("");
const MISSPELLED_AI_OCR_HOST = ["ai", "cor.idirak.com"].join("");
const PROJECT_STATUS_OVERRIDES: Readonly<
  Partial<Record<number, ProjectStatus>>
> = Object.freeze({
  18: "beta",
  20: "paused",
  28: "beta",
});

function normalizeProjectUrl(rawUrl: string) {
  const url = new URL(rawUrl);

  if (url.protocol !== "https:") {
    throw new Error(`Project URL must use HTTPS: ${rawUrl}`);
  }
  if (url.username || url.password || url.search || url.hash) {
    throw new Error(`Project canonical URL must not contain credentials, a query, or a hash: ${rawUrl}`);
  }

  return url.toString();
}

function slugify(value: string) {
  return value
    .normalize("NFKD")
    .toLowerCase()
    .replace(/&/g, " and ")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function getDeployment(url: URL): ProjectDeployment {
  if (url.origin === CANONICAL_SITE_ORIGIN) return "main-site";
  if (url.hostname.endsWith(IDIRAK_SUBDOMAIN_SUFFIX)) return "subdomain";
  return "external";
}

function getProjectSlug(tool: Tool, url: URL) {
  if (url.hostname.endsWith(IDIRAK_SUBDOMAIN_SUFFIX)) {
    return url.hostname.slice(0, -IDIRAK_SUBDOMAIN_SUFFIX.length);
  }

  return slugify(tool.name.en) || `project-${tool.id}`;
}

function toProjectRecord(tool: Tool): ProjectRecord {
  const canonicalUrl = normalizeProjectUrl(tool.url);
  const url = new URL(canonicalUrl);
  const status = PROJECT_STATUS_OVERRIDES[tool.id] ?? "active";

  return Object.freeze({
    id: tool.id,
    name: tool.name,
    slug: getProjectSlug(tool, url),
    canonicalUrl,
    description: tool.description,
    languages: DIRECTORY_LANGUAGES,
    status,
    deployment: getDeployment(url),
    includeInMainSitemap: status === "active",
    directoryPath: `/tools/${tool.id}`,
    icon: tool.icon,
    category: tool.category,
    isNew: tool.isNew,
  });
}

export function validateProjectRegistry(projects: readonly ProjectRecord[]) {
  const ids = new Set<number>();
  const slugs = new Set<string>();
  const canonicalUrls = new Set<string>();
  const directoryPaths = new Set<string>();

  for (const project of projects) {
    const canonical = new URL(project.canonicalUrl);

    if (ids.has(project.id)) throw new Error(`Duplicate project id: ${project.id}`);
    if (slugs.has(project.slug)) throw new Error(`Duplicate project slug: ${project.slug}`);
    if (canonicalUrls.has(project.canonicalUrl)) {
      throw new Error(`Duplicate project canonical URL: ${project.canonicalUrl}`);
    }
    if (directoryPaths.has(project.directoryPath)) {
      throw new Error(`Duplicate project directory path: ${project.directoryPath}`);
    }

    ids.add(project.id);
    slugs.add(project.slug);
    canonicalUrls.add(project.canonicalUrl);
    directoryPaths.add(project.directoryPath);

    if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(project.slug)) {
      throw new Error(`Invalid project slug: ${project.slug}`);
    }
    if (canonical.protocol !== "https:") {
      throw new Error(`Project URL must use HTTPS: ${project.canonicalUrl}`);
    }
    if (canonical.hostname === IDIRAK_ROOT_DOMAIN) {
      throw new Error(`Project URL must not use the redirecting apex host: ${project.canonicalUrl}`);
    }
    if (
      canonical.hostname === MISSPELLED_AI_OCR_HOST ||
      canonical.hostname === MISSPELLED_ROOT_DOMAIN ||
      canonical.hostname.endsWith(`.${MISSPELLED_ROOT_DOMAIN}`)
    ) {
      throw new Error(`Forbidden project hostname: ${canonical.hostname}`);
    }
    if (
      project.deployment === "subdomain" &&
      !canonical.hostname.endsWith(IDIRAK_SUBDOMAIN_SUFFIX)
    ) {
      throw new Error(`Subdomain project is outside idirak.com: ${project.canonicalUrl}`);
    }
    if (project.deployment === "main-site" && canonical.origin !== CANONICAL_SITE_ORIGIN) {
      throw new Error(`Main-site project has the wrong origin: ${project.canonicalUrl}`);
    }
    if (project.includeInMainSitemap && project.status !== "active") {
      throw new Error(`Only active projects may enter the main sitemap: ${project.slug}`);
    }
    if (project.directoryPath !== `/tools/${project.id}`) {
      throw new Error(`Project directory path does not match id ${project.id}`);
    }
  }

  const aiOcr = projects.find((project) => project.id === AI_OCR_PROJECT_ID);
  if (
    !aiOcr ||
    aiOcr.slug !== "aiocr" ||
    aiOcr.canonicalUrl !== AI_OCR_CANONICAL_URL ||
    aiOcr.deployment !== "subdomain"
  ) {
    throw new Error(
      `Project ${AI_OCR_PROJECT_ID} must resolve to ${AI_OCR_CANONICAL_URL} with slug "aiocr"`,
    );
  }
}

export const projectRegistry: readonly ProjectRecord[] = Object.freeze(
  tools.map(toProjectRecord),
);

validateProjectRegistry(projectRegistry);

const projectsBySlug = new Map(
  projectRegistry.map((project) => [project.slug, project]),
);

/**
 * Canonical URL for a project, looked up by its slug (the subdomain label for
 * projects hosted under idirak.com). Prefer this over writing a project URL by
 * hand: a hand-written copy skips every check in `validateProjectRegistry` and
 * silently drifts — usually into a missing trailing slash, which costs a
 * redirect on every click — when the project moves.
 */
export function projectUrl(slug: string): string {
  const project = projectsBySlug.get(slug);
  if (!project) {
    throw new Error(`Unknown project slug: ${slug}`);
  }
  return project.canonicalUrl;
}
