import { notFound } from "next/navigation";
import ResearchCallGuide,{researchCallMetadata} from "@/components/research-call-guide";
import {calls} from "@/lib/data/research-calls";
export const dynamic="force-dynamic";
export async function generateMetadata({params}){
 const {slug,locale}=await params;
 return ["en","fr"].includes(locale)?researchCallMetadata(calls.find(call=>call.slug===slug),locale):{};
}
export default async function ResearchCall({params}){
 const {slug,locale}=await params;
 const item=calls.find(call=>call.slug===slug);
 if(!item||!["en","fr"].includes(locale))notFound();
 return <ResearchCallGuide item={item} locale={locale}/>;
}
