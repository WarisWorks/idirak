import fs from "node:fs";
import path from "node:path";

/**
 * IndexNow for the admin's "notify search engines" step. Same host, key file
 * and endpoint as scripts/indexnow.mjs (which the routines run from a shell).
 */
export const INDEXNOW_HOST = "www.idirak.com";
export const SITE_ORIGIN = `https://${INDEXNOW_HOST}`;
const ENDPOINT = "https://api.indexnow.org/indexnow";

export function readIndexNowKey(): string | null {
  const fromEnv = process.env.INDEXNOW_KEY?.trim();
  if (fromEnv) return fromEnv;
  try {
    // Paths stay statically scoped to public/ so the server bundle traces only
    // that folder instead of the whole project.
    for (const name of fs.readdirSync(path.join(process.cwd(), "public"))) {
      if (!/^[a-f0-9]{32}\.txt$/i.test(name)) continue;
      const key = name.slice(0, -4);
      if (fs.readFileSync(path.join(process.cwd(), "public", name), "utf8").trim() === key) return key;
    }
  } catch {
    // no public folder in this bundle
  }
  return null;
}

/** Only live idirak.com page URLs may be submitted. */
export function siteUrl(raw: string): string | null {
  try {
    const url = new URL(raw);
    if (url.protocol !== "https:" || url.hostname !== INDEXNOW_HOST || url.search || url.hash) return null;
    return url.toString().replace(/\/$/, "") || SITE_ORIGIN;
  } catch {
    return null;
  }
}

export async function submitIndexNow(urlList: string[], key: string, fetchImpl: typeof fetch = fetch) {
  const response = await fetchImpl(ENDPOINT, {
    method: "POST",
    headers: { "Content-Type": "application/json; charset=utf-8" },
    body: JSON.stringify({ host: INDEXNOW_HOST, key, keyLocation: `${SITE_ORIGIN}/${key}.txt`, urlList }),
  });
  return { ok: response.ok || response.status === 202, status: response.status };
}
