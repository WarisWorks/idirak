import { checkAllTools } from "@/lib/status-check";

export const runtime = "nodejs";
// Run on request, never at build: a cached handler would be pre-run during
// every deploy, sending a request to every tool from the build machine.
export const dynamic = "force-dynamic";
export const maxDuration = 60;

/**
 * Live status of every active Idirak tool. The CDN keeps one answer for five
 * minutes, so however many people open /status, each tool is asked at most
 * about once per five minutes. Public and read-only; CORS is open so other
 * sites can show it.
 */
export async function GET() {
  const report = await checkAllTools();
  return Response.json(report, {
    headers: {
      "Cache-Control": "public, max-age=60, s-maxage=300, stale-while-revalidate=600",
      "Access-Control-Allow-Origin": "*",
    },
  });
}
