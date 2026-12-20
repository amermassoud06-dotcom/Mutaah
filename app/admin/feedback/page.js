import PageHero from "@/components/page-hero";
import FeedbackInbox from "@/components/feedback-inbox";
export const metadata={title:"صندوق رسائل متاح",robots:{index:false,follow:false}};
export default function Page(){
 return <><PageHero title="صندوق رسائل متاح" description="الشكاوى والطلبات والملاحظات." breadcrumbs={["الإدارة","الرسائل"]}/><section className="section container"><a href="/admin">العودة إلى إدارة الفرص</a><FeedbackInbox/></section></>;
}
