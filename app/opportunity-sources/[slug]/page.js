import { notFound } from "next/navigation";
import Link from "next/link";
import PageHero from "@/components/page-hero";
import Notice from "@/components/notice";
import { opportunitySources } from "@/lib/data/opportunity-sources";

export function generateStaticParams() {
  return opportunitySources.map((source) => ({ slug: source.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const source = opportunitySources.find((item) => item.slug === slug);
  return { title: source ? source.title : "مصدر الفرص" };
}

export default async function OpportunitySourcePage({ params }) {
  const { slug } = await params;
  const source = opportunitySources.find((item) => item.slug === slug);
  if (!source) notFound();

  return (
    <>
      <PageHero title={source.title} description={source.description} breadcrumbs={["مركز الفرص", source.title]} />
      <section className="section container detail-layout">
        <div className="detail-main">
          <div className="detail-panel"><span className="detail-label">الجهة / المصدر</span><h2>{source.organization}</h2><p>{source.description}</p></div>
          <div className="detail-panel"><span className="detail-label">نوع المصدر</span><h2>{source.type}</h2><p>النطاق الجغرافي: {source.scope}</p><p>الفئة المستهدفة: {source.audience}</p></div>
          <Notice tone="warning">{source.note}</Notice>
        </div>
        <aside className="detail-aside">
          <div className="detail-panel sticky-panel"><span className="detail-label">المصدر الخارجي</span><h3>الموقع الرسمي</h3><p>تنتقل إلى الموقع الأصلي للجهة للاطلاع على الإعلانات الحالية وشروطها.</p><a href={source.website} target="_blank" rel="noopener noreferrer" className="button button-primary button-full">فتح المصدر الرسمي ↗</a><Link href="/opportunities" className="back-link">← العودة إلى مركز الفرص</Link></div>
        </aside>
      </section>
    </>
  );
}
