import { hashToken, hashPassword, jsonError } from "@/lib/auth";
import { dbQuery } from "@/lib/db";
export const dynamic = "force-dynamic";
export async function GET(request) {
  const token = new URL(request.url).searchParams.get("token");
  return Response.redirect(new URL(token ? `/reset-password?token=${encodeURIComponent(token)}` : "/reset-password?status=invalid", request.url), 302);
}
export async function POST(request) {
  const payload = await request.json().catch(() => ({}));
  const token = String(payload?.token || "");
  const password = String(payload?.password || "");
  if (password.length < 12 || password.length > 200) return jsonError("Choose a password of at least 12 characters.");
  try {
    const result = await dbQuery(`SELECT id,user_id FROM password_reset_tokens WHERE token_hash=$1 AND consumed_at IS NULL AND expires_at>now() LIMIT 1`, [hashToken(token)]);
    const row = result.rows[0];
    if (!row) return jsonError("This reset link is invalid or has expired.", 410, "RESET_LINK_EXPIRED");
    const passwordHash = await hashPassword(password);
    await dbQuery(`UPDATE users SET password_hash=$1,failed_login_count=0,locked_until=NULL,updated_at=now() WHERE id=$2`, [passwordHash,row.user_id]);
    await dbQuery(`UPDATE auth_sessions SET revoked_at=now() WHERE user_id=$1 AND revoked_at IS NULL`, [row.user_id]);
    await dbQuery(`UPDATE password_reset_tokens SET consumed_at=now() WHERE id=$1`, [row.id]);
    return Response.json({ ok: true, message: "Your password has been reset. Sign in using your new password." }, { headers: { "Cache-Control": "no-store" } });
  } catch (error) { console.error("MUTAAH password reset failed", error?.code || "unknown_error"); return jsonError("The password could not be reset.", 503, "RESET_FAILED"); }
}
