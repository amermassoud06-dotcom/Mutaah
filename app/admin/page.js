import PageHero from "@/components/page-hero";
import AdminConsole from "@/components/admin-console";

export const dynamic = "force-dynamic";
export const metadata = { title: "MUTAAH Administration | إدارة متاح", robots: { index: false, follow: false } };

export default function AdminPage() {
  return <>
    <PageHero title="إدارة MUTAAH" description="لوحة التحكم الخاصة بإدارة الفرص والمحتوى المنشور." breadcrumbs={["لوحة الإدارة"]} />
    <section className="section container"><p><a href="/admin/feedback">صندوق الرسائل والملاحظات</a></p><AdminConsole /></section>
  </>;
}
