import { notFound } from "next/navigation";
import ResearchCallGuide,{researchCallMetadata} from "@/components/research-call-guide";
import {calls} from "@/lib/data/research-calls";
export const dynamic="force-dynamic";
export async function generateMetadata({params}){
 const {slug}=await params;
 return researchCallMetadata(calls.find(call=>call.slug===slug),"ar");
}
export default async function ResearchCall({params}){
 const {slug}=await params;
 const item=calls.find(call=>call.slug===slug);
 if(!item)notFound();
 return <ResearchCallGuide item={item} locale="ar"/>;
}
