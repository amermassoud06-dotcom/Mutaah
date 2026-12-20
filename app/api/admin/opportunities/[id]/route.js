import {isPublicLibyaEligible,publicLibyaEligibilitySql} from "@/lib/public-eligibility";
import { isValidOpportunityCover } from "@/lib/opportunity-cover";
import {studyLevelKey} from "@/lib/study-levels";
import {destinationKey} from "@/lib/destination-groups";
import { dbQuery } from "@/lib/db";
import { getSession, isAdmin, jsonError } from "@/lib/auth";
export const dynamic = "force-dynamic";

const libyaStatuses = new Set(["confirmed_eligible", "conditional", "not_confirmed", "ineligible", "unverified"]);
function normaliseDetailContent(value) {
  const source = value && typeof value === "object" && !Array.isArray(value) ? value : {};
  const list = (key, max = 40) => Array.isArray(source[key])
    ? source[key].slice(0, max).map((entry) => typeof entry === "string" ? entry.trim().slice(0, 2000) : entry).filter(Boolean)
    : [];
  return {
    education_level: studyLevelKey(source.education_level),
    destination_group: destinationKey(source.destination_group),
    overview: String(source.overview || "").trim().slice(0, 12000),
    event_dates: String(source.event_dates || "").trim().slice(0, 160),
    venue: String(source.venue || "").trim().slice(0, 250),
    benefits: list("benefits"),
    eligibility: list("eligibility"),
    application_steps: list("application_steps"),
    documents: list("documents"),
    faqs: list("faqs"),
    sources: list("sources"),
  };
}
function legacyEligibility(status) {
  if (status === "conditional") return "nomination";
  if (status === "ineligible") return "ineligible";
  if (status === "unverified") return "unknown";
  return "open";
}

export async function PATCH(request, { params }) {
  try {
    const user = await getSession(request);
    if (!user || !(await isAdmin(user.id))) return jsonError("Administrator access is required.", 403, "ADMIN_REQUIRED");
    const { id } = await params;
    const payload = await request.json();
    const action = String(payload?.action || "");
    const current = await dbQuery(`SELECT id,slug,title,publication_status,verification_status,official_announcement_url,image_url,libya_eligibility_status,libya_eligibility_basis FROM opportunities WHERE id=$1 LIMIT 1`, [id]);
    const item = current.rows[0];
    if (!item) return jsonError("Opportunity not found.", 404, "OPPORTUNITY_NOT_FOUND");
    if (item.publication_status === "archived" && action !== "restore") return jsonError("استعد الفرصة من السلة أولاً.",409,"RESTORE_REQUIRED");
    if (action === "restore" && item.publication_status !== "archived") return jsonError("الفرصة ليست في السلة.",409,"NOT_IN_TRASH");
    let updated;

    if (!action) {
      const p = payload;
      const title = String(p?.title || "").trim().slice(0, 250);
      const organization = String(p?.organization || "").trim().slice(0, 200);
      const description = String(p?.description || "").trim().slice(0, 5000);
      const officialUrl = String(p?.officialAnnouncementUrl || "").trim();
      const imageUrl = String(p?.imageUrl || "").trim();
      const geographicScope = p?.geographicScope;
      if (!["local", "international", "remote"].includes(geographicScope)) return jsonError("اختر مكان تنفيذ الفرصة.", 400, "INVALID_GEOGRAPHIC_SCOPE");
      const libyaStatus = libyaStatuses.has(p?.libyaEligibilityStatus) ? p.libyaEligibilityStatus : "unverified";
      const detailContent = normaliseDetailContent(p?.detailContent);
    if (geographicScope !== "international") detailContent.destination_group = "";
      if (imageUrl && !isValidOpportunityCover(imageUrl)) return jsonError("أضف رابط صورة غلاف صالحًا يبدأ بـ HTTPS.",400,"INVALID_COVER");
      if (!title || !organization || !description || !/^https:\/\//i.test(officialUrl)) return jsonError("Title, organisation, description and an official HTTPS announcement URL are required.");
      updated = await dbQuery(
        `UPDATE opportunities SET title=$2,organization=$3,opportunity_type=$4,geographic_scope=$5,country=$6,city=$7,
          study_level=$8,field_of_study=$9,funding_summary=$10,eligibility_summary=$11,description=$12,
          official_announcement_url=$13,application_url=$14,application_open_at=$15,deadline_at=$16,deadline_timezone=$17,
          deadline_note=$18,image_url=$19,image_alt=$20,image_credit=$21,nationality_eligibility_status=$22,
          eligibility_note=$23,libya_eligibility_status=$24,libya_eligibility_basis=$25,detail_content=$26::jsonb,
          verification_status='needs_review',
          publication_status=CASE WHEN publication_status='published' THEN 'in_review' ELSE publication_status END,
          updated_at=now()
         WHERE id=$1 AND publication_status<>'archived'
         RETURNING id,slug,title,publication_status,verification_status`,
        [id,title,organization,String(p?.opportunityType||"scholarship"),geographicScope,p?.country||null,p?.city||null,
         p?.studyLevel||null,p?.fieldOfStudy||null,p?.fundingSummary||null,p?.eligibilitySummary||null,description,
         officialUrl,p?.applicationUrl||null,p?.applicationOpenAt||null,p?.deadlineAt||null,p?.deadlineTimezone||"Africa/Tripoli",
         p?.deadlineNote||null,imageUrl||null,p?.imageAlt||null,p?.imageCredit||null,legacyEligibility(libyaStatus),p?.eligibilityNote||null,
         libyaStatus,p?.libyaEligibilityBasis||p?.eligibilityNote||null,JSON.stringify(detailContent)]
      );
      if (!updated.rows[0]) return jsonError("حالة الفرصة تغيّرت. حدّث الصفحة.",409,"STATE_CHANGED");
      await dbQuery(`INSERT INTO audit_logs (actor_user_id,action,entity_type,entity_id,before_state,after_state) VALUES ($1,'update_opportunity_details','opportunity',$2,$3::jsonb,$4::jsonb)`, [user.id,id,JSON.stringify(item),JSON.stringify(updated.rows[0])]);
      return Response.json({ item: updated.rows[0], requires_reverification: true }, { headers: { "Cache-Control": "no-store" } });
    }

    if (action === "verify") {
      if (!/^https:\/\//i.test(item.official_announcement_url || "")) return jsonError("An official HTTPS announcement URL is required before verification.");
      updated = await dbQuery(`UPDATE opportunities SET verification_status='verified', verified_by=$1, last_verified_at=now(), last_reviewed_at=now(), eligibility_checked_at=now() WHERE id=$2 AND publication_status<>'archived' RETURNING id,slug,title,publication_status,verification_status`, [user.id,id]);
      if (!updated.rows[0]) return jsonError("حالة الفرصة تغيّرت. حدّث الصفحة.",409,"STATE_CHANGED");
      await dbQuery(`INSERT INTO opportunity_verification_logs (opportunity_id,reviewer_id,check_type,result,evidence_url,notes) VALUES ($1,$2,'official_announcement','verified',$3,$4)`, [id,user.id,item.official_announcement_url,String(payload?.notes||"Reviewed against the official announcement and current eligibility rules.").slice(0,2000)]);
    } else if (action === "publish") {
      if (item.verification_status !== "verified") return jsonError("Verify the official source before publishing this opportunity.", 409, "VERIFICATION_REQUIRED");
      if (!isPublicLibyaEligible(item)) return jsonError("أكد أهلية الليبيين وأضف الدليل الرسمي قبل النشر. يمكن إبقاء الفرصة في المسودة.",409,"LIBYA_ELIGIBILITY_REQUIRED");
      if (!isValidOpportunityCover(item.image_url)) return jsonError("أضف صورة غلاف قبل النشر. يمكنك حفظ الفرصة كمسودة من دون صورة.",409,"COVER_REQUIRED");
      updated = await dbQuery(`UPDATE opportunities SET publication_status='published',published_at=now(),updated_at=now() WHERE id=$1 AND publication_status<>'archived' AND verification_status='verified' AND image_url=$2 AND ${publicLibyaEligibilitySql} RETURNING id,slug,title,publication_status,verification_status`, [id,item.image_url]);
    } else if (action === "close") {
      updated = await dbQuery(`UPDATE opportunities SET publication_status='closed',closed_at=now() WHERE id=$1 AND publication_status<>'archived' RETURNING id,slug,title,publication_status,verification_status`, [id]);
    } else if (action === "archive") {
      updated = await dbQuery(`UPDATE opportunities SET publication_status='archived',updated_at=now() WHERE id=$1 AND publication_status<>'archived' RETURNING id,slug,title,publication_status,verification_status`, [id]);
    } else if (action === "restore") {
      updated = await dbQuery(`UPDATE opportunities SET publication_status='draft',verification_status='needs_review',published_at=NULL,closed_at=NULL,updated_at=now() WHERE id=$1 AND publication_status='archived' RETURNING id,slug,title,publication_status,verification_status`, [id]);
    } else if (action === "suspend") {
      updated = await dbQuery(`UPDATE opportunities SET publication_status='suspended' WHERE id=$1 AND publication_status<>'archived' RETURNING id,slug,title,publication_status,verification_status`, [id]);
    } else {
      return jsonError("Unsupported opportunity action.");
    }
    if (!updated.rows[0]) return jsonError("حالة الفرصة تغيّرت. حدّث الصفحة.",409,"STATE_CHANGED");
    await dbQuery(`INSERT INTO audit_logs (actor_user_id,action,entity_type,entity_id,before_state,after_state) VALUES ($1,$2,'opportunity',$3,$4::jsonb,$5::jsonb)`, [user.id,`opportunity_${action}`,id,JSON.stringify(item),JSON.stringify(updated.rows[0])]);
    return Response.json({ item: updated.rows[0] }, { headers: { "Cache-Control": "no-store" } });
  } catch (error) {
    console.error("MUTAAH admin opportunity update failed", error?.code || "unknown_error");
    return jsonError("The opportunity could not be updated.", 503, "OPPORTUNITY_UPDATE_FAILED");
  }
}
