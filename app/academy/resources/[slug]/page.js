import {notFound} from "next/navigation";
import PageHero from "@/components/page-hero";
import AcademyContent,{academyResource} from "@/components/academy-content";
import {learningResources} from "@/lib/data/learning-resources";
export function generateStaticParams(){return learningResources.map(({slug})=>({slug}));}
export async function generateMetadata({params}){const {slug}=await params;return {title:academyResource(slug,"ar")?.title};}
export default async function ResourcePage({params}){
 const {slug}=await params,r=academyResource(slug,"ar");if(!r)notFound();
 return <><PageHero title={r.title} description={r.description} breadcrumbs={["الأكاديمية",r.title]}/><AcademyContent resource={r}/></>;
}
