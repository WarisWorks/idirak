import { errorResponse, json, readJson, requireAdmin } from "@/lib/admin/server";
import { listNews, saveNews, type SaveNewsInput } from "@/lib/admin/operations";

export async function GET(request: Request) {
  const admin = await requireAdmin(request);
  if (admin instanceof Response) return admin;
  try {
    return json(await listNews(admin.github));
  } catch (error) {
    return errorResponse(error);
  }
}

/** Saves a news post as a draft or publishes it (one commit to the branch). */
export async function POST(request: Request) {
  const admin = await requireAdmin(request);
  if (admin instanceof Response) return admin;
  try {
    return json(await saveNews(admin.github, await readJson<SaveNewsInput>(request)));
  } catch (error) {
    return errorResponse(error);
  }
}
