import { randomBytes } from "node:crypto";
import { dbQuery, getPool } from "@/lib/db";
import { hashToken, jsonError, sendPasswordResetEmail } from "@/lib/auth";
export const dynamic = "force-dynamic";
export async function POST(request) {
  if (!getPool()) return jsonError("The account database is unavailable.", 503, "DATABASE_NOT_CONFIGURED");
  const email = String((await request.json().catch(() => ({})))?.email || "").trim().toLowerCase();
  if (!/^\S+@\S+\.\S+$/.test(email)) return jsonError("Enter a valid email address.");
  try {
    const result = await dbQuery(`SELECT id,status FROM users WHERE lower(email)=$1 AND status='active' LIMIT 1`, [email]);
    if (result.rows[0]) {
      const token = randomBytes(32).toString("base64url");
      await dbQuery(`INSERT INTO password_reset_tokens (user_id,token_hash,expires_at) VALUES ($1,$2,now()+interval '30 minutes')`, [result.rows[0].id,hashToken(token)]);
      await sendPasswordResetEmail(email,token);
    }
    return Response.json({ ok: true, message: "If an active account exists for that address, a password-reset email will be sent." }, { headers: { "Cache-Control": "no-store" } });
  } catch (error) { console.error("MUTAAH password reset request failed", error?.code || "unknown_error"); return jsonError("The password-reset service is temporarily unavailable.", 503, "RESET_UNAVAILABLE"); }
}
