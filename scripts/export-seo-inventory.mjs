import { readProjectCatalogue } from "./lib/project-data.mjs";

const ROOT = "www.idirak.com";
const projects = readProjectCatalogue();
const headers = [
  "id", "name", "uyghur_name", "deployment", "directory_url",
  "application_url", "host", "robots_checked", "sitemap_checked",
  "canonical_checked", "indexing_checked", "notes"
];

function csv(value) {
  const text = String(value ?? "");
  return '"' + text.replaceAll('"', '""') + '"';
}

const rows = projects.map((project) => {
  const url = new URL(project.url);
  const deployment = url.hostname === ROOT
    ? "main-site"
    : url.hostname.endsWith(".idirak.com")
      ? "subdomain"
      : "external";
  return [
    project.id, project.name, project.uyghurName, deployment,
    `https://${ROOT}/tools/${project.id}`,
    project.url, url.hostname, "pending", "pending", "pending", "pending",
    "Manual verification required; do not assume application indexing."
  ];
});

console.log(headers.map(csv).join(","));
for (const row of rows) console.log(row.map(csv).join(","));
