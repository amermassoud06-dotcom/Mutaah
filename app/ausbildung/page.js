import PageHero from "@/components/page-hero";
import { AusbildungGuide } from "@/components/language-learning-parity";

export const metadata={title:"الأوسبيلدونغ | التدريب المهني في ألمانيا"};
export default function Page(){
 return <><PageHero title="الأوسبيلدونغ: التدريب المهني في ألمانيا" description="دليل مختصر للبحث عن فرصة تدريب والاستعداد باللغة ومراجعة إجراءات التأشيرة من المصادر الرسمية." breadcrumbs={["الأوسبيلدونغ"]}/><section className="section container"><AusbildungGuide/></section></>;
}
