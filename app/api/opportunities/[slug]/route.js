export const dynamic = "force-dynamic";

import { getPublishedOpportunityBySlug } from "@/lib/opportunities-repository";

export async function GET(_request, { params }) {
  const { slug } = await params;
  const result = await getPublishedOpportunityBySlug(slug);
  if (!result.configured) return Response.json({ error: "DATABASE_NOT_CONFIGURED" }, { status: 503 });
  if (result.error) return Response.json({ error: "OPPORTUNITY_UNAVAILABLE" }, { status: 503 });
  if (!result.item) return Response.json({ error: "NOT_FOUND" }, { status: 404 });
  return Response.json({ item: result.item }, { headers: { "Cache-Control": "no-store, max-age=0" } });
}
