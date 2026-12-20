import PageHero from "@/components/page-hero";
import { LanguageHubGuide } from "@/components/language-learning-parity";

export const metadata={title:"مركز اللغات"};
export default function Page(){
 return <><PageHero title="مركز اللغات" description="مركز تعلم منظم للإنجليزية والألمانية والفرنسية، وفق مستويات CEFR، ويربط التعلم بالمراجع والاختبارات والأهداف الأكاديمية والمهنية." breadcrumbs={["مركز اللغات"]}/><section className="section container"><LanguageHubGuide/></section></>;
}
