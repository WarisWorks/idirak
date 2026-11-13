import { errorResponse, json, readJson, requireAdmin } from "@/lib/admin/server";
import { deleteDraft } from "@/lib/admin/operations";

export async function POST(request: Request) {
  const admin = await requireAdmin(request);
  if (admin instanceof Response) return admin;
  try {
    const { kind, name } = await readJson<{ kind: "news" | "article"; name: string }>(request);
    return json(await deleteDraft(admin.github, kind === "news" ? "news" : "article", name));
  } catch (error) {
    return errorResponse(error);
  }
}
