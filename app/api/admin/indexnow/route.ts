import { errorResponse, json, readJson, requireAdmin } from "@/lib/admin/server";
import { readIndexNowKey, siteUrl, submitIndexNow } from "@/lib/admin/indexnow";

/**
 * After a publish, the admin page calls this every ~20 seconds. It checks
 * that every URL is live (HTTP 200, i.e. Vercel finished deploying) and only
 * then notifies IndexNow (Bing and partners), once.
 */
export async function POST(request: Request) {
  const admin = await requireAdmin(request);
  if (admin instanceof Response) return admin;
  try {
    const { urls } = await readJson<{ urls: string[] }>(request);
    const list = (Array.isArray(urls) ? urls : []).map(siteUrl);
    if (!list.length || list.length > 10 || list.some((url) => url === null)) {
      return json({ error: "Only https://www.idirak.com page URLs can be submitted." }, 400);
    }
    const valid = list as string[];
    const statuses = await Promise.all(
      valid.map(async (url) => {
        try {
          const response = await fetch(url, { method: "GET", cache: "no-store", redirect: "manual" });
          return response.status;
        } catch {
          return 0;
        }
      }),
    );
    if (statuses.some((status) => status !== 200)) {
      return json({ live: false, statuses, submitted: false });
    }
    const key = readIndexNowKey();
    if (!key) return json({ live: true, statuses, submitted: false, error: "No IndexNow key file found." });
    const result = await submitIndexNow(valid, key);
    return json({ live: true, statuses, submitted: result.ok, indexNowStatus: result.status });
  } catch (error) {
    return errorResponse(error);
  }
}
