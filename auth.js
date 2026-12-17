import { createHash, randomBytes, scrypt as scryptCallback, timingSafeEqual } from "node:crypto";
import { promisify } from "node:util";
import { dbQuery, getPool } from "@/lib/db";

const scrypt = promisify(scryptCallback);
const SESSION_COOKIE = "mutaah_session";
const SESSION_DAYS = 14;

export function hashToken(token) {
  return createHash("sha256").update(String(token)).digest("hex");
}

export async function hashPassword(password) {
  const salt = randomBytes(16);
  const key = await scrypt(password, salt, 64);
  return `scrypt$${salt.toString("base64url")}$${Buffer.from(key).toString("base64url")}`;
}

export async function verifyPassword(password, stored) {
  try {
    const [scheme, saltText, hashText] = String(stored || "").split("$");
    if (scheme !== "scrypt" || !saltText || !hashText) return false;
    const expected = Buffer.from(hashText, "base64url");
    const actual = Buffer.from(await scrypt(password, Buffer.from(saltText, "base64url"), expected.length));
    return actual.length === expected.length && timingSafeEqual(actual, expected);
  } catch { return false; }
}

export function readSessionToken(request) {
  const cookie = request.headers.get("cookie") || "";
  const part = cookie.split(";").map((value) => value.trim()).find((value) => value.startsWith(`${SESSION_COOKIE}=`));
  return part ? decodeURIComponent(part.slice(SESSION_COOKIE.length + 1)) : null;
}

export async function createSession(userId, request) {
  const token = randomBytes(32).toString("base64url");
  const tokenHash = hashToken(token);
  const expiresAt = new Date(Date.now() + SESSION_DAYS * 24 * 60 * 60 * 1000);
  const userAgent = request.headers.get("user-agent") || "";
  await dbQuery(
    `INSERT INTO auth_sessions (user_id, token_hash, expires_at, user_agent_hash)
     VALUES ($1, $2, $3, $4)`,
    [userId, tokenHash, expiresAt.toISOString(), hashToken(userAgent).slice(0, 32)]
  );
  return token;
}

export function sessionCookie(token) {
  const secure = process.env.NODE_ENV === "production" ? "; Secure" : "";
  return `${SESSION_COOKIE}=${encodeURIComponent(token)}; HttpOnly; SameSite=Lax; Path=/; Max-Age=${SESSION_DAYS * 24 * 60 * 60}${secure}`;
}

export function clearSessionCookie() {
  const secure = process.env.NODE_ENV === "production" ? "; Secure" : "";
  return `${SESSION_COOKIE}=; HttpOnly; SameSite=Lax; Path=/; Max-Age=0${secure}`;
}

export async function getSession(request) {
  if (!getPool()) return null;
  const token = readSessionToken(request);
  if (!token) return null;
  const result = await dbQuery(
    `SELECT u.id, u.email, u.display_name, u.status, p.full_name, p.nationality, p.city,
            p.education_level, p.field_of_study, p.age_band, s.id AS session_id
     FROM auth_sessions s
     JOIN users u ON u.id = s.user_id
     LEFT JOIN profiles p ON p.user_id = u.id
     WHERE s.token_hash = $1 AND s.revoked_at IS NULL AND s.expires_at > now()
       AND u.status = 'active'
       AND (u.email_verified_at IS NOT NULL OR (u.owner_bootstrap_at IS NOT NULL AND lower(u.email) = lower($2)))
     LIMIT 1`,
    [hashToken(token), String(process.env.MUTAAH_OWNER_EMAIL || '').trim().toLowerCase()]
  );
  return result.rows[0] || null;
}

export async function isAdmin(userId) {
  if (!userId) return false;
  const result = await dbQuery(
    `SELECT 1 FROM user_roles ur JOIN roles r ON r.id = ur.role_id
     WHERE ur.user_id = $1 AND r.code IN ('super_admin','platform_admin') LIMIT 1`,
    [userId]
  );
  return result.rowCount > 0;
}

export async function sendVerificationEmail(email, token) {
  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.EMAIL_FROM;
  const baseUrl = process.env.NEXT_PUBLIC_APP_URL || (process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : "");
  if (!apiKey || !from || !baseUrl) return { configured: false, sent: false };
  const verifyUrl = `${baseUrl.replace(/\/$/, "")}/api/auth/verify?token=${encodeURIComponent(token)}`;
  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from,
      to: [email],
      subject: "Verify your MUTAAH account",
      html: `<div style="font-family:Arial,sans-serif;max-width:560px;margin:auto;color:#102b40"><h2>Welcome to MUTAAH</h2><p>Confirm your email address to activate your account.</p><p><a href="${verifyUrl}" style="display:inline-block;padding:12px 18px;background:#017f7b;color:#fff;text-decoration:none;border-radius:8px">Verify email</a></p><p>This link expires in 24 hours. If you did not create this account, you can ignore this message.</p></div>`,
    }),
  });
  return { configured: true, sent: response.ok };
}


export async function sendGuardianConsentEmail(email, token) {
  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.EMAIL_FROM;
  const baseUrl = process.env.NEXT_PUBLIC_APP_URL || (process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : "");
  if (!apiKey || !from || !baseUrl) return { configured: false, sent: false };
  const consentUrl = `${baseUrl.replace(/\/$/, "")}/api/auth/guardian-consent?token=${encodeURIComponent(token)}`;
  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from,
      to: [email],
      subject: "Guardian consent requested for a MUTAAH account",
      html: `<div style="font-family:Arial,sans-serif;max-width:560px;margin:auto;color:#102b40"><h2>Guardian consent request</h2><p>A young person has requested a MUTAAH account and listed you as their parent or guardian. Please review the platform's privacy information and consent only if you are their authorised parent or guardian.</p><p><a href="${consentUrl}" style="display:inline-block;padding:12px 18px;background:#017f7b;color:#fff;text-decoration:none;border-radius:8px">Review and confirm consent</a></p><p>This link expires in 24 hours. If you did not expect this request, ignore this email.</p></div>`,
    }),
  });
  return { configured: true, sent: response.ok };
}


export async function sendPasswordResetEmail(email, token) {
  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.EMAIL_FROM;
  const baseUrl = process.env.NEXT_PUBLIC_APP_URL || (process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : "");
  if (!apiKey || !from || !baseUrl) return { configured: false, sent: false };
  const resetUrl = `${baseUrl.replace(/\/$/, "")}/reset-password?token=${encodeURIComponent(token)}`;
  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from, to: [email], subject: "Reset your MUTAAH password",
      html: `<div style="font-family:Arial,sans-serif;max-width:560px;margin:auto;color:#102b40"><h2>Password reset</h2><p>Use the link below to choose a new password. The link expires in 30 minutes and can be used once.</p><p><a href="${resetUrl}" style="display:inline-block;padding:12px 18px;background:#017f7b;color:#fff;text-decoration:none;border-radius:8px">Reset password</a></p><p>If you did not request this, ignore this email.</p></div>`,
    }),
  });
  return { configured: true, sent: response.ok };
}

export function jsonError(message, status = 400, code = "REQUEST_ERROR") {
  return Response.json({ error: code, message }, { status, headers: { "Cache-Control": "no-store" } });
}
