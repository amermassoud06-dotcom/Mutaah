export const dynamic = "force-dynamic";

import { getPublishedOpportunities } from "@/lib/opportunities-repository";

export async function GET(request) {
  const url = new URL(request.url);
  const result = await getPublishedOpportunities({
    q: url.searchParams.get("q") || "",
    category: url.searchParams.get("category") || "all",
    scope: url.searchParams.get("scope") || "all",
    level: url.searchParams.get("level") || "",
    destination: url.searchParams.get("destination") || "",
    limit: Number(url.searchParams.get("limit") || 60),
  });
  if (!result.configured) return Response.json({ error: "DATABASE_NOT_CONFIGURED", items: [] }, { status: 503 });
  if (result.error) return Response.json({ error: "OPPORTUNITIES_UNAVAILABLE", items: [] }, { status: 503 });
  return Response.json({ items: result.items, count: result.items.length }, { headers: { "Cache-Control": "no-store, max-age=0" } });
}
