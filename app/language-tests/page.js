import PageHero from "@/components/page-hero";
import { LanguageExamGuide } from "@/components/language-learning-parity";

export const metadata={title:"اختبارات اللغة"};
export default function Page(){
 return <><PageHero title="دليل اختبارات اللغة" description="افهم الفرق بين أدوات تحديد المستوى والاختبارات الرسمية قبل أن تختار اختباراً أو تدفع رسوم التسجيل." breadcrumbs={["مركز اللغات","اختبارات اللغة"]}/><section className="section container"><LanguageExamGuide/></section></>;
}
