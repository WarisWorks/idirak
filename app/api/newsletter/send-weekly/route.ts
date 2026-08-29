import { getCronAuthorizationStatus } from "@/lib/newsletter/cron-auth.mjs";
import { sendWeeklyNewsletter } from "@/lib/newsletter/send-weekly";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

function jsonResponse(
  body: { ok: boolean; status?: string; broadcastId?: string },
  status = 200,
) {
  return Response.json(body, {
    status,
    headers: { "Cache-Control": "no-store" },
  });
}

export async function GET(request: Request) {
  const authorization = getCronAuthorizationStatus(request);

  if (authorization === "misconfigured") {
    console.error("Weekly newsletter cron is missing CRON_SECRET.");
    return jsonResponse({ ok: false, status: "misconfigured" }, 503);
  }

  if (authorization !== "authorized") {
    return jsonResponse({ ok: false, status: "unauthorized" }, 401);
  }

  try {
    const result = await sendWeeklyNewsletter();
    return jsonResponse({ ok: true, ...result });
  } catch (error) {
    console.error("Weekly newsletter failed", error);
    return jsonResponse({ ok: false, status: "failed" }, 500);
  }
}
