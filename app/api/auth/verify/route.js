import { hashToken } from "@/lib/auth";
import { dbQuery } from "@/lib/db";
export const dynamic = "force-dynamic";

export async function GET(request) {
  const token = new URL(request.url).searchParams.get("token");
  if (!token) return Response.redirect(new URL("/account?verified=invalid", request.url), 302);
  try {
    const result = await dbQuery(
      "SELECT id, user_id FROM email_verification_tokens WHERE token_hash=$1 AND consumed_at IS NULL AND expires_at>now() LIMIT 1",
      [hashToken(token)]
    );
    const row = result.rows[0];
    if (!row) return Response.redirect(new URL("/account?verified=expired", request.url), 302);
    await dbQuery("UPDATE users SET email_verified_at=now(), status='active' WHERE id=$1 AND status='pending'", [row.user_id]);
    await dbQuery("UPDATE email_verification_tokens SET consumed_at=now() WHERE id=$1", [row.id]);
    return Response.redirect(new URL("/account?verified=success", request.url), 302);
  } catch (error) {
    console.error("MUTAAH email verification failed", error?.code || "unknown_error");
    return Response.redirect(new URL("/account?verified=error", request.url), 302);
  }
}
