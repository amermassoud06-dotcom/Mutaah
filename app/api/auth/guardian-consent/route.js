import { jsonError } from "@/lib/auth";
export const dynamic = "force-dynamic";
export async function GET(request) {
  return Response.redirect(new URL("/account?guardian=not-required", request.url), 302);
}
export async function POST() {
  return jsonError("Guardian approval is not a general prerequisite for creating a MUTAAH account. Opportunity-specific eligibility requirements may still apply.", 410, "GUARDIAN_APPROVAL_RETIRED");
}
