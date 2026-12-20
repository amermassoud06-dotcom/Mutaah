import { timingSafeEqual } from "node:crypto";
import { dbQuery } from "@/lib/db";
import { jsonError } from "@/lib/auth";
export const dynamic = "force-dynamic";

export async function POST(request) {
  const expected = process.env.MUTAAH_BOOTSTRAP_SECRET;
  const ownerEmail = String(process.env.MUTAAH_OWNER_EMAIL || "").trim().toLowerCase();
  if (!expected || !ownerEmail) return jsonError("Admin bootstrap is not configured.", 503, "BOOTSTRAP_NOT_CONFIGURED");
  const payload = await request.json().catch(() => ({}));
  const email = String(payload?.email || "").trim().toLowerCase();
  const supplied = Buffer.from(String(payload?.secret || ""));
  const expectedBytes = Buffer.from(expected);
  if (email !== ownerEmail || supplied.length !== expectedBytes.length || !timingSafeEqual(supplied, expectedBytes)) {
    return jsonError("The setup details are incorrect.", 403, "BOOTSTRAP_DENIED");
  }
  try {
    const admins = await dbQuery("SELECT count(*)::int AS count FROM user_roles ur JOIN roles r ON r.id=ur.role_id WHERE r.code='super_admin'");
    if (admins.rows[0].count > 0) return jsonError("An initial administrator has already been assigned.", 409, "BOOTSTRAP_ALREADY_USED");
    const user = await dbQuery(
      "SELECT u.id FROM users u WHERE lower(u.email)=$1 AND u.status='active' AND u.owner_bootstrap_at IS NOT NULL LIMIT 1",
      [email]
    );
    if (!user.rows[0]) return jsonError("The owner account must be created through the one-time owner setup before administrator access can be assigned.", 404, "OWNER_ACCOUNT_NOT_READY");
    await dbQuery("INSERT INTO user_roles (user_id, role_id) SELECT $1, id FROM roles WHERE code='super_admin' ON CONFLICT DO NOTHING", [user.rows[0].id]);
    await dbQuery(
      "INSERT INTO audit_logs (actor_user_id,action,entity_type,entity_id,after_state) VALUES ($1,'bootstrap_super_admin','user',$1,$2::jsonb)",
      [user.rows[0].id, JSON.stringify({ role: "super_admin" })]
    );
    return Response.json({ ok: true, message: "The first platform administrator has been assigned." }, {
      headers: { "Cache-Control": "no-store" }
    });
  } catch (error) {
    console.error("MUTAAH admin bootstrap failed", error?.code || "unknown_error");
    return jsonError("Administrator setup could not be completed.", 503, "BOOTSTRAP_FAILED");
  }
}
