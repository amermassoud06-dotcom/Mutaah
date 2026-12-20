import PageHero from "@/components/page-hero";
import AcademyContent,{academyCopy} from "@/components/academy-content";
export const metadata={title:academyCopy.ar[0]};
export default function Academy(){
 return <><PageHero title={academyCopy.ar[0]} description={academyCopy.ar[1]} breadcrumbs={["الأكاديمية"]}/><AcademyContent/></>;
}
