import PageHero from "@/components/page-hero";
import FrenchLearning from "@/components/language-study-extras";
export const metadata={title:"تعلّم الفرنسية",alternates:{canonical:"/languages/french",languages:{ar:"/languages/french",en:"/en/languages/french",fr:"/fr/languages/french"}}};
export default function FrenchPage(){
 return <><PageHero title="تعلّم الفرنسية" description="مسار من A1 إلى C1، بتمارين TV5MONDE وBusuu وفيديوهات بشرح عربي." breadcrumbs={["مركز اللغات","الفرنسية"]}/><FrenchLearning/></>;
}
