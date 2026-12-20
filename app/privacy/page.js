import PageHero from "@/components/page-hero";
import LegalPublicCopy,{legalCopy} from "@/components/legal-public-copy";
const data=legalCopy("privacy","ar");
export const metadata={title:data[0]};
export default function Page(){
 return <><PageHero title={data[0]} description={data[1]} breadcrumbs={[data[0]]}/><LegalPublicCopy topic="privacy"/></>;
}
