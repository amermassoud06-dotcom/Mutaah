import { dbQuery, getPool } from "@/lib/db";
import { createSession, isAdmin, jsonError, sessionCookie, verifyPassword } from "@/lib/auth";
export const dynamic = "force-dynamic";

export async function POST(request) {
  if (!getPool()) return jsonError("The account database is not configured.", 503, "DATABASE_NOT_CONFIGURED");
  const payload = await request.json().catch(() => null);
  const email = String(payload?.email || "").trim().toLowerCase();
  const password = String(payload?.password || "");
  if (!email || !password) return jsonError("Enter your email and password.");
  try {
    const result = await dbQuery(
      "SELECT id, password_hash, status, email_verified_at, failed_login_count, locked_until FROM users WHERE lower(email)=$1 LIMIT 1",
      [email]
    );
    const user = result.rows[0];
    if (!user || (user.locked_until && new Date(user.locked_until).getTime() > Date.now())) {
      return jsonError("Email or password is incorrect, or the account is temporarily locked.", 401, "INVALID_CREDENTIALS");
    }
    const valid = await verifyPassword(password, user.password_hash);
    if (!valid) {
      await dbQuery(
        "UPDATE users SET failed_login_count=failed_login_count+1, locked_until=CASE WHEN failed_login_count+1>=5 THEN now()+interval '15 minutes' ELSE locked_until END WHERE id=$1",
        [user.id]
      );
      return jsonError("Email or password is incorrect.", 401, "INVALID_CREDENTIALS");
    }
    if (!(await isAdmin(user.id))) return jsonError("Email or password is incorrect.", 401, "INVALID_CREDENTIALS");
    if (user.status !== "active" || !user.email_verified_at) {
      return jsonError("Verify your email address before signing in.", 403, "EMAIL_NOT_VERIFIED");
    }
    await dbQuery("UPDATE users SET failed_login_count=0, locked_until=NULL, last_login_at=now() WHERE id=$1", [user.id]);
    const token = await createSession(user.id, request);
    return Response.json({ ok: true }, {
      headers: { "Set-Cookie": sessionCookie(token), "Cache-Control": "no-store" }
    });
  } catch (error) {
    console.error("MUTAAH login failed", error?.code || "unknown_error");
    return jsonError("The sign-in service is temporarily unavailable.", 503, "LOGIN_UNAVAILABLE");
  }
}
