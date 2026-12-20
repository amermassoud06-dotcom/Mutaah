import {notFound} from "next/navigation";
import OpportunityArticle,{opportunityMeta} from "@/components/opportunity-article";
import {getPublishedOpportunityBySlug} from "@/lib/opportunities-repository";
export const dynamic="force-dynamic";
export async function generateMetadata({params}){
 const {slug}=await params;
 const {item}=await getPublishedOpportunityBySlug(slug);
 return opportunityMeta(item,"ar",slug);
}
export default async function OpportunityDetailPage({params}){
 const {slug}=await params,{item}=await getPublishedOpportunityBySlug(slug);
 if(!item)notFound();
 return <OpportunityArticle item={item}/>;
}
