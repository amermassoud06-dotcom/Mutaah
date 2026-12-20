import PageHero from "@/components/page-hero";
import { EnglishGermanGuide } from "@/components/language-learning-parity";

export const metadata={title:"اللغة الألمانية"};
export default function Page(){
 return <><PageHero title="تعلم اللغة الألمانية" description="اختر مستواك من A1 إلى C1 وابدأ بمواد دويتشه فيله. نماذج الامتحانات في دليل منفصل." breadcrumbs={["مركز اللغات","الألمانية"]}/><section className="section container"><EnglishGermanGuide language="german"/></section></>;
}
