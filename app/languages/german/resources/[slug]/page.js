import { notFound } from "next/navigation";
import Link from "next/link";
import PageHero from "@/components/page-hero";
import Notice from "@/components/notice";
import { germanResources } from "@/lib/data/language-resources";
export function generateStaticParams(){return germanResources.map(x=>({slug:x.slug}));}
export async function generateMetadata({params}){const {slug}=await params;const x=germanResources.find(y=>y.slug===slug);return {title:x?.title||"مصدر ألماني"};}
export default async function GermanResourcePage({params}){const {slug}=await params;const x=germanResources.find(y=>y.slug===slug);if(!x)notFound();return <><PageHero title={x.title} description={x.description} breadcrumbs={["مركز اللغات","الألمانية",x.title]}/><section className="section container detail-layout"><div className="detail-main"><div className="detail-panel"><span className="detail-label">التصنيف</span><h2>{x.kind}</h2><p>{x.description}</p></div><Notice tone="info">{x.note}</Notice></div><aside className="detail-aside"><div className="detail-panel sticky-panel"><span className="detail-label">المصدر الأصلي</span><h3>الموقع الرسمي</h3><p>تنتقل إلى الموقع الخارجي لمراجعة الموارد والتفاصيل الحالية.</p><a className="button button-primary button-full" href={x.website} target="_blank" rel="noopener noreferrer">فتح المصدر الرسمي ↗</a><Link className="back-link" href="/languages/german">← العودة إلى الألمانية</Link></div></aside></section></>}
