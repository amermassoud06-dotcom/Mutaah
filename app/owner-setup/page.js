import PageHero from "@/components/page-hero";
import OwnerSetupForm from "@/components/owner-setup-form";
export const dynamic = "force-dynamic";
export const metadata = { title: "MUTAAH Owner Account", robots: { index: false, follow: false } };

export default async function OwnerSetupPage({ searchParams }) {
  const ownerEmail = String(process.env.MUTAAH_OWNER_EMAIL || "").trim().toLowerCase();
  const params = await searchParams;
  const activationToken = String(params?.token || "");
  return <>
    <PageHero title="تهيئة حساب إدارة MUTAAH" description="أنشئ حسابك الرئيسي لتتولى إدارة المنصة بالكامل." breadcrumbs={["إدارة المنصة"]} />
    <section className="section container">
      <div className="account-auth-wrap">
        {ownerEmail && activationToken.length >= 32
          ? <OwnerSetupForm ownerEmail={ownerEmail} activationToken={activationToken} />
          : <div className="admin-gate"><h2>رابط التهيئة غير صالح</h2><p>افتح رابط التهيئة الخاص المرسل إلى بريد المالك المسجل.</p></div>}
        <aside className="account-privacy-note">
          <strong>حماية الحساب</strong>
          <span>رابط التهيئة يستخدم مرة واحدة. حساب المالك مستقل عن تسجيل المستخدمين، ولا يتطلب بريد ولي أمر أو موافقة خارجية لإنشاء حساب المنصة.</span>
        </aside>
      </div>
    </section>
  </>;
}
