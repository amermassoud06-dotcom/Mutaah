import PageHero from "@/components/page-hero";
import { EnglishGermanGuide } from "@/components/language-learning-parity";

export const metadata={title:"اللغة الإنجليزية"};
export default function Page(){
 return <><PageHero title="تعلّم الإنجليزية" description="ابدأ بتحديد مستواك، ثم اختر تدريبات الاستماع والممارسة المناسبة لك. الكتب والامتحانات في أقسام منفصلة." breadcrumbs={["مركز اللغات","الإنجليزية"]}/><section className="section container"><EnglishGermanGuide language="english"/></section></>;
}
