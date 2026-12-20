import {publicLibyaEligibilitySql} from "@/lib/public-eligibility";
import {addStudyLevelFilter} from "@/lib/study-levels";
import {addDestinationFilter} from "@/lib/destination-groups";
import { dbQuery, getPool } from "@/lib/db";

export async function getPublishedOpportunities({ q = "", category = "all", scope = "all", destination = "", level = "", hasUpcomingDeadline = false, limit = 60 } = {}) {
  if (!getPool()) return { configured: false, items: [], error: false };
  const clauses = ["publication_status = 'published'", "verification_status = 'verified'", publicLibyaEligibilitySql];
  const values = [];
  if (hasUpcomingDeadline) {
    clauses.push("deadline_at > CURRENT_TIMESTAMP", "(application_open_at IS NULL OR application_open_at <= CURRENT_TIMESTAMP)");
  }
  if (q) {
    values.push(`%${q}%`);
    const index = values.length;
    clauses.push(`(title ILIKE $${index} OR organization ILIKE $${index} OR description ILIKE $${index} OR country ILIKE $${index} OR city ILIKE $${index})`);
  }
  const scopes = ["local", "international", "remote"];
  const effectiveScope = scopes.includes(scope) ? scope : scopes.includes(category) ? category : null;
  if (effectiveScope) {
    values.push(effectiveScope);
    clauses.push(`geographic_scope = $${values.length}`);
  }
  if (category && category !== "all" && !scopes.includes(category)) {
    values.push(category);
    clauses.push(`opportunity_type = $${values.length}`);
  }
  addDestinationFilter(clauses,values,destination);
  addStudyLevelFilter(clauses,values,level);
  values.push(Math.min(Math.max(Number(limit) || 60, 1), 100));
  try {
    const result = await dbQuery(
      `SELECT id, slug, title, organization, opportunity_type, geographic_scope, country, city, study_level, deadline_at,
              image_url, image_alt, image_credit, nationality_eligibility_status, eligibility_note,
              libya_eligibility_status, libya_eligibility_basis, eligibility_checked_at, deadline_note,
              CASE WHEN deadline_at IS NOT NULL AND deadline_at <= CURRENT_TIMESTAMP THEN TRUE ELSE FALSE END AS is_expired,
              description, official_announcement_url, application_url, last_verified_at
       FROM opportunities
       WHERE ${clauses.join(" AND ")}
       ORDER BY CASE WHEN deadline_at IS NOT NULL AND deadline_at <= CURRENT_TIMESTAMP THEN 1 ELSE 0 END ASC,
                deadline_at ASC NULLS LAST, created_at DESC
       LIMIT $${values.length}`,
      values
    );
    return { configured: true, items: result.rows, error: false };
  } catch (error) {
    console.error("MUTAAH opportunity query failed", error?.code || error?.message);
    return { configured: true, items: [], error: true };
  }
}

export async function getPublishedOpportunityBySlug(slug) {
  if (!getPool()) return { configured: false, item: null, error: false };
  try {
    const result = await dbQuery(
      `SELECT id, slug, title, organization, opportunity_type, geographic_scope, country, city, study_level, field_of_study,
              funding_summary, eligibility_summary, eligibility_note, age_min, age_max, nationality_eligibility_status,
              libya_eligibility_status, libya_eligibility_basis, eligibility_checked_at,
              deadline_timezone, deadline_note, detail_content,
              image_url, image_alt, image_credit, description, official_announcement_url, application_url,
              application_open_at, deadline_at,
              CASE WHEN deadline_at IS NOT NULL AND deadline_at <= CURRENT_TIMESTAMP THEN TRUE ELSE FALSE END AS is_expired,
              last_verified_at
       FROM opportunities
       WHERE slug = $1 AND publication_status = 'published' AND verification_status = 'verified' AND ${publicLibyaEligibilitySql}
       LIMIT 1`,
      [slug]
    );
    return { configured: true, item: result.rows[0] || null, error: false };
  } catch (error) {
    console.error("MUTAAH opportunity detail query failed", error?.code || error?.message);
    return { configured: true, item: null, error: true };
  }
}
