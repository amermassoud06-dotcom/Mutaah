import PageHero from "@/components/page-hero";
import FeedbackForm from "@/components/feedback-form";
export const metadata={title:"تواصل مع متاح"};
export default function Contact(){
 return <><PageHero title="تواصل مع متاح" description="أرسل شكوى أو طلباً أو مقترحاً أو ملاحظاتك كمعلم. لا تحتاج إلى حساب." breadcrumbs={["تواصل معنا"]}/><section className="section container"><FeedbackForm/></section></>;
}
