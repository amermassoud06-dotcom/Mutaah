import { randomBytes } from "node:crypto";
import { dbQuery, getPool } from "@/lib/db";
import { hashToken, jsonError, sendVerificationEmail } from "@/lib/auth";
export const dynamic = "force-dynamic";

export async function POST(request) {
  if (!getPool()) return jsonError("The account database is not configured.", 503, "DATABASE_NOT_CONFIGURED");
  const email = String((await request.json().catch(() => ({})))?.email || "").trim().toLowerCase();
  if (!email) return jsonError("Enter your email address.");
  try {
    const result = await dbQuery("SELECT id, status FROM users WHERE lower(email)=$1 LIMIT 1", [email]);
    const user = result.rows[0];
    if (!user || user.status === "active") {
      return Response.json({ ok: true, message: "If verification is needed, a message will be sent." }, {
        headers: { "Cache-Control": "no-store" }
      });
    }
    const token = randomBytes(32).toString("base64url");
    await dbQuery(
      "INSERT INTO email_verification_tokens (user_id,token_hash,expires_at) VALUES ($1,$2,now()+interval '24 hours')",
      [user.id, hashToken(token)]
    );
    const sent = await sendVerificationEmail(email, token);
    if (!sent.sent) return jsonError("The verification email could not be sent.", 502, "EMAIL_SEND_FAILED");
    return Response.json({ ok: true, message: "A new verification email has been sent." }, {
      headers: { "Cache-Control": "no-store" }
    });
  } catch (error) {
    console.error("MUTAAH resend verification failed", error?.code || "unknown_error");
    return jsonError("Could not send the verification email.", 503, "EMAIL_UNAVAILABLE");
  }
}
