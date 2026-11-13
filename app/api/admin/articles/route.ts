import { errorResponse, json, readJson, requireAdmin } from "@/lib/admin/server";
import { listArticles, saveArticle, type SaveArticleInput } from "@/lib/admin/operations";

export async function GET(request: Request) {
  const admin = await requireAdmin(request);
  if (admin instanceof Response) return admin;
  try {
    return json(await listArticles(admin.github));
  } catch (error) {
    return errorResponse(error);
  }
}

/** Saves an article as a draft or publishes it (one commit to the branch). */
export async function POST(request: Request) {
  const admin = await requireAdmin(request);
  if (admin instanceof Response) return admin;
  try {
    return json(await saveArticle(admin.github, await readJson<SaveArticleInput>(request)));
  } catch (error) {
    return errorResponse(error);
  }
}
