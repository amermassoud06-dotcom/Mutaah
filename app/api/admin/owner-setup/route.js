import { getPool } from "@/lib/db";
import { hashPassword, hashToken, jsonError } from "@/lib/auth";
export const dynamic = "force-dynamic";

export async function POST(request) {
  const ownerEmail = String(process.env.MUTAAH_OWNER_EMAIL || "").trim().toLowerCase();
  if (!ownerEmail) return jsonError("Owner setup is not configured.", 503, "OWNER_SETUP_NOT_CONFIGURED");
  const origin = request.headers.get("origin");
  if (origin && origin !== new URL(request.url).origin) return jsonError("Invalid request origin.", 403, "INVALID_ORIGIN");

  const payload = await request.json().catch(() => ({}));
  const email = String(payload?.email || "").trim().toLowerCase();
  const fullName = String(payload?.fullName || "").trim().slice(0, 160);
  const password = String(payload?.password || "");
  const activationToken = String(payload?.activationToken || "");

  if (email !== ownerEmail || !activationToken) return jsonError("رابط التهيئة غير صالح أو منتهي الصلاحية.", 403, "OWNER_SETUP_DENIED");
  if (!fullName || password.length < 14 || password.length > 200 || payload?.acceptedPolicies !== true) {
    return jsonError("أدخل الاسم وكلمة مرور من 14 حرفاً على الأقل، ووافق على شروط الاستخدام.");
  }

  const pool = getPool();
  if (!pool) return jsonError("The account database is not configured.", 503, "DATABASE_NOT_CONFIGURED");
  const passwordHash = await hashPassword(password);
  const client = await pool.connect();
  let userId;

  try {
    await client.query("BEGIN");
    const setup = await client.query("SELECT value FROM system_settings WHERE key='owner_setup_activation' FOR UPDATE");
    const activation = setup.rows[0]?.value || {};
    const validToken = activation.token_hash === hashToken(activationToken);
    const notExpired = activation.expires_at && new Date(activation.expires_at).getTime() > Date.now();
    const notUsed = !activation.consumed_at;
    if (!validToken || !notExpired || !notUsed) {
      await client.query("ROLLBACK");
      return jsonError("رابط التهيئة غير صالح أو انتهت صلاحيته. اطلب رابطاً جديداً.", 410, "OWNER_SETUP_LINK_EXPIRED");
    }

    const admins = await client.query("SELECT count(*)::int AS count FROM user_roles ur JOIN roles r ON r.id=ur.role_id WHERE r.code='super_admin'");
    if (admins.rows[0].count > 0) {
      await client.query("ROLLBACK");
      return jsonError("تم إعداد حساب المدير الرئيسي مسبقاً. لا يمكن استخدام رابط التهيئة مرة أخرى.", 409, "OWNER_ALREADY_SETUP");
    }

    const existing = await client.query("SELECT id FROM users WHERE lower(email)=$1 LIMIT 1", [email]);
    if (existing.rows[0]) {
      await client.query("ROLLBACK");
      return jsonError("يوجد حساب بهذا البريد بالفعل. تواصل مع الدعم لإكمال تفعيله.", 409, "OWNER_ACCOUNT_EXISTS");
    }

    const inserted = await client.query(
      "INSERT INTO users (email,password_hash,status,display_name,owner_bootstrap_at,email_verified_at) VALUES ($1,$2,'active',$3,now(),now()) RETURNING id",
      [email, passwordHash, fullName]
    );
    userId = inserted.rows[0].id;

    await client.query("INSERT INTO profiles (user_id,full_name,age_band,guardian_consent_status) VALUES ($1,$2,'not_provided','not_required')", [userId, fullName]);
    await client.query(
      "INSERT INTO user_consents (user_id,consent_type,policy_version,user_agent_hash) VALUES ($1,'terms_and_privacy','2026-12',$2)",
      [userId, hashToken(request.headers.get("user-agent") || "").slice(0, 32)]
    );

    const role = await client.query(
      "INSERT INTO user_roles (user_id, role_id) SELECT $1, id FROM roles WHERE code='super_admin' ON CONFLICT DO NOTHING",
      [userId]
    );
    if (!role.rowCount) throw new Error("SUPER_ADMIN_ROLE_NOT_AVAILABLE");

    await client.query(
      "INSERT INTO audit_logs (actor_user_id,action,entity_type,entity_id,after_state,metadata) VALUES ($1,'owner_account_created','user',$1,$2::jsonb,$3::jsonb)",
      [userId, JSON.stringify({ status: "active", age_band: "not_provided", role: "super_admin" }), JSON.stringify({ setup: "one_time_owner_link" })]
    );
    await client.query(
      "UPDATE system_settings SET value=jsonb_set(value,'{consumed_at}',to_jsonb($1::text),true),updated_at=now() WHERE key='owner_setup_activation'",
      [new Date().toISOString()]
    );
    await client.query("COMMIT");
  } catch (error) {
    await client.query("ROLLBACK").catch(() => {});
    console.error("MUTAAH owner setup failed", error?.code || error?.message || "unknown_error");
    return jsonError("تعذر إنشاء حساب المالك. حاول مرة أخرى أو تواصل مع الدعم.", 503, "OWNER_SETUP_FAILED");
  } finally {
    client.release();
  }

  return Response.json({
    ok: true,
    message: "تم إنشاء حسابك وتفعيل صلاحيات المالك والمدير الرئيسي بنجاح. يمكنك الآن تسجيل الدخول وإدارة المنصة بالكامل.",
    next: "/admin"
  }, { headers: { "Cache-Control": "no-store" } });
}
