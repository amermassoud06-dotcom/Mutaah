import { getSession, isAdmin, jsonError } from "@/lib/auth";
export const dynamic = "force-dynamic";
export async function GET(request) {
  try {
    const user = await getSession(request);
    if (!user || !(await isAdmin(user.id))) return jsonError("Not signed in.", 401, "UNAUTHENTICATED");
    return Response.json({ user: { ...user, can_publish: true } }, { headers: { "Cache-Control": "no-store" } });
  } catch (error) {
    console.error("MUTAAH session lookup failed", error?.code || "unknown_error");
    return jsonError("The account service is unavailable.", 503, "SESSION_UNAVAILABLE");
  }
}
