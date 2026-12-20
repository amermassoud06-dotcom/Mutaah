import { dbQuery, getPool } from "@/lib/db";

export const dynamic = "force-dynamic";
export async function GET() {
  if (!getPool()) return Response.json({ service: "MUTAAH", status: "degraded", release: "0.2.4", database: "not-configured" }, { status: 503 });
  try {
    const result = await dbQuery(`SELECT
      (SELECT COUNT(*)::int FROM public.opportunities) AS total_opportunities,
      (SELECT COUNT(*)::int FROM public.opportunities WHERE publication_status='published' AND verification_status='verified') AS published_opportunities,
      (SELECT COUNT(*)::int FROM public.opportunities WHERE publication_status='draft') AS draft_opportunities,
      EXISTS (SELECT 1 FROM information_schema.columns WHERE table_schema='public' AND table_name='opportunities' AND column_name='detail_content') AS has_article_details`);
    const row = result.rows[0] || {};
    return Response.json({
      service: "MUTAAH", status: "ok", release: "0.2.4", database: "connected",
      opportunity_corner: {
        total: row.total_opportunities ?? 0,
        published: row.published_opportunities ?? 0,
        drafts: row.draft_opportunities ?? 0,
        article_details_ready: row.has_article_details === true,
      },
    }, { headers: { "Cache-Control": "no-store" } });
  } catch (error) {
    console.error("MUTAAH health check failed", error?.code || "unknown_error");
    return Response.json({ service: "MUTAAH", status: "degraded", release: "0.2.4", database: "connection-error" }, { status: 503 });
  }
}
