import { errorResponse, json, requireAdmin } from "@/lib/admin/server";
import { readArticle } from "@/lib/admin/operations";

export async function GET(request: Request) {
  const admin = await requireAdmin(request);
  if (admin instanceof Response) return admin;
  const params = new URL(request.url).searchParams;
  try {
    return json(await readArticle(admin.github, params.get("id") ?? "", params.get("draft") === "1"));
  } catch (error) {
    return errorResponse(error);
  }
}
