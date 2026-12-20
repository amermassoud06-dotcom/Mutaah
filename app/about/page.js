import PageHero from "@/components/page-hero";
import {aboutCopy, AboutContent} from "@/components/about-content";
export const metadata = { title: aboutCopy.ar.title };
export default function AboutPage(){
 const c=aboutCopy.ar;
 return <><PageHero title={c.title} description={c.lead} breadcrumbs={[c.title]}/><AboutContent/></>;
}
