import PageHero from "@/components/page-hero";
import OpportunitiesCatalogue,{catalogueCopy} from "@/components/opportunities-catalogue";
export const metadata={title:catalogueCopy.ar[0]};
export const dynamic="force-dynamic";
export default function Opportunities({searchParams}){
 return <><PageHero title={catalogueCopy.ar[0]} description={catalogueCopy.ar[1]} breadcrumbs={["الفرص"]}/><OpportunitiesCatalogue searchParams={searchParams}/></>;
}
