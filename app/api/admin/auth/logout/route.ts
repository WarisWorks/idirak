import { json } from "@/lib/admin/server";
import { isSameOrigin } from "@/lib/admin/origin";
import { SESSION_COOKIE } from "@/lib/admin/session";
import { cookies } from "next/headers";

export async function POST(request: Request) {
  if (!isSameOrigin(request)) return json({ error: "Cross-site request refused." }, 403);
  (await cookies()).delete({ name: SESSION_COOKIE, path: "/" });
  return json({ ok: true });
}
