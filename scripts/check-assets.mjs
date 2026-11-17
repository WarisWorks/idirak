import { existsSync, readFileSync, readdirSync } from "node:fs";
import path from "node:path";

// Check local asset URLs, including imports, CSS, metadata and JSON manifests.
// This reports missing files; it never deletes files based on a static scan.
const root = process.cwd();
const textExtensions = /\.(?:[cm]?[jt]sx?|css|json|svg|xml)$/;
const assetUrl = /["'`(]\s*(?:@\/public|\/public)?(\/[\w./-]+\.(?:png|jpe?g|webp|avif|gif|svg|ico|mp4|webm|mp3|wav|ogg|woff2?|ttf|otf|json|css|js|xml))(?:\?[^"'`\s)]*)?["'`)]/g;

function walk(directory) {
  return readdirSync(path.join(root, directory), { withFileTypes: true })
    .flatMap((entry) => {
      const file = path.join(directory, entry.name);
      return entry.isDirectory() ? walk(file) : textExtensions.test(file) ? [file] : [];
    });
}

const references = new Map();
function add(url, source) {
  const sources = references.get(url) ?? new Set();
  sources.add(source);
  references.set(url, sources);
}

for (const file of ["app", "components", "lib", "public"].flatMap(walk)) {
  const source = readFileSync(path.join(root, file), "utf8");
  for (const [, url] of source.matchAll(assetUrl)) add(url, file);
}

// AIVideos derives each poster from its video's basename at runtime.
for (const [url, sources] of [...references]) {
  if (/^\/assets\/ai-v\/v-\d+\.mp4$/.test(url)) {
    add(url.replace(/\.mp4$/, "-poster.jpg"), `${[...sources].join(", ")} (derived poster)`);
  }
}

const missing = [];
for (const [url, sources] of references) {
  // Next.js serves these file-based metadata assets from app/.
  const appMetadata = ["/favicon.ico", "/icon.svg"].includes(url)
    && existsSync(path.join(root, "app", url.slice(1)));
  // A route handler such as app/feed.xml/route.ts serves its URL itself.
  const routeHandler = existsSync(path.join(root, "app", url.slice(1), "route.ts"));
  if (!appMetadata && !routeHandler && !existsSync(path.join(root, "public", url.slice(1)))) {
    missing.push(`${url} — ${[...sources].join(", ")}`);
  }
}

if (missing.length) {
  console.error(`Missing local assets:\n${missing.join("\n")}`);
  process.exitCode = 1;
} else {
  console.log(`Asset check passed: ${references.size} local URLs, including generated video posters.`);
}
