import { dbQuery } from "@/lib/db";
import { clearSessionCookie, hashToken, jsonError, readSessionToken } from "@/lib/auth";
export const dynamic = "force-dynamic";
export async function POST(request) {
  const token = readSessionToken(request);
  if (token) {
    try { await dbQuery(`UPDATE auth_sessions SET revoked_at = now() WHERE token_hash = $1 AND revoked_at IS NULL`, [hashToken(token)]); }
    catch (error) { console.error("MUTAAH logout revoke failed", error?.code || "unknown_error"); }
  }
  return Response.json({ ok: true }, { headers: { "Set-Cookie": clearSessionCookie(), "Cache-Control": "no-store" } });
}
