import PageHero from "@/components/page-hero";
import CareerLanding,{careerLandingCopy} from "@/components/career-landing";
const t=careerLandingCopy.ar;
export const metadata={title:t[0]};
export default function CareerPage(){return <><PageHero title={t[0]} description={t[1]} breadcrumbs={[t[0]]}/><CareerLanding/></>;}
