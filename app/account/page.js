import PageHero from "@/components/page-hero";
import OwnerLogin from "@/components/owner-login";
export const metadata = { title: "Publishing sign-in | MUTAAH", robots:{index:false,follow:false} };
export default function AccountPage() {
  return <><PageHero title="دخول الإدارة" description="هذا الدخول مخصص لفريق النشر. لا يحتاج الزوّار إلى حساب." breadcrumbs={["الإدارة"]}/><section className="section container"><OwnerLogin/></section></>;
}
