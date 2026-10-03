import { searchArticleIds } from "@/lib/articles/search";

export async function GET(request: Request) {
  const query = new URL(request.url).searchParams.get("q") ?? "";
  return Response.json({ ids: searchArticleIds(query) });
}
