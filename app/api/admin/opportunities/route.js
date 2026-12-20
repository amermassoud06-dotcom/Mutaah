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

export async function GET(request) {
  try {
    const user = await getSession(request);
    if (!user || !(await isAdmin(user.id))) return jsonError("Administrator access is required.", 403, "ADMIN_REQUIRED");
    const result = await dbQuery(`SELECT id, slug, title, organization, opportunity_type, geographic_scope, country, city, study_level, field_of_study,
      description, official_announcement_url, application_url, application_open_at, deadline_at, deadline_timezone, deadline_note,
      funding_summary, eligibility_summary, image_url, image_alt, image_credit, nationality_eligibility_status, eligibility_note,
      libya_eligibility_status, libya_eligibility_basis, eligibility_checked_at, detail_content,
      publication_status, verification_status, last_verified_at, created_at, updated_at
      FROM opportunities ORDER BY created_at DESC LIMIT 250`);
    return Response.json({ items: result.rows }, { headers: { "Cache-Control": "no-store" } });
  } catch (error) {
    console.error("MUTAAH admin opportunity list failed", error?.code || "unknown_error");
    return jsonError("The opportunity manager is unavailable.", 503, "ADMIN_DATA_UNAVAILABLE");
  }
}

export async function POST(request) {
  try {
    const user = await getSession(request);
    if (!user || !(await isAdmin(user.id))) return jsonError("Administrator access is required.", 403, "ADMIN_REQUIRED");
    const p = await request.json();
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
    const baseSlug = String(p?.slug || title).toLowerCase().normalize("NFKD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 90) || `opportunity-${Date.now()}`;
    const result = await dbQuery(
      `INSERT INTO opportunities (
        slug,title,organization,opportunity_type,geographic_scope,country,city,study_level,field_of_study,
        funding_summary,eligibility_summary,description,official_announcement_url,application_url,application_open_at,deadline_at,
        deadline_timezone,deadline_note,image_url,image_alt,image_credit,nationality_eligibility_status,eligibility_note,
        libya_eligibility_status,libya_eligibility_basis,detail_content,publication_status,verification_status,created_by
      ) VALUES (
        $1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,$14,$15,$16,$17,$18,$19,$20,$21,$22,$23,$24,$25,$26::jsonb,'draft','unverified',$27
      ) RETURNING id,slug,title,publication_status,verification_status`,
      [baseSlug,title,organization,String(p?.opportunityType||"scholarship"),geographicScope,p?.country||null,p?.city||null,p?.studyLevel||null,p?.fieldOfStudy||null,
       p?.fundingSummary||null,p?.eligibilitySummary||null,description,officialUrl,p?.applicationUrl||null,p?.applicationOpenAt||null,p?.deadlineAt||null,
       p?.deadlineTimezone||"Africa/Tripoli",p?.deadlineNote||null,imageUrl||null,p?.imageAlt||null,p?.imageCredit||null,legacyEligibility(libyaStatus),p?.eligibilityNote||null,
       libyaStatus,p?.libyaEligibilityBasis||p?.eligibilityNote||null,JSON.stringify(detailContent),user.id]
    );
    await dbQuery(`INSERT INTO audit_logs (actor_user_id,action,entity_type,entity_id,after_state) VALUES ($1,'create_opportunity_draft','opportunity',$2,$3::jsonb)`, [user.id,result.rows[0].id,JSON.stringify({slug:baseSlug,title,publication_status:"draft",verification_status:"unverified"})]);
    return Response.json({ item: result.rows[0] }, { status: 201, headers: { "Cache-Control": "no-store" } });
  } catch (error) {
    if (error?.code === "23505") return jsonError("An opportunity with this URL slug already exists. Use a different slug.", 409, "SLUG_EXISTS");
    console.error("MUTAAH admin opportunity create failed", error?.code || "unknown_error");
    return jsonError("The opportunity draft could not be created.", 503, "OPPORTUNITY_CREATE_FAILED");
  }
}
