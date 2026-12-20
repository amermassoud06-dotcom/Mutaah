import { notFound } from "next/navigation";
import { ResearchSource } from "@/components/research-localized";
import { researchResourceList } from "@/lib/data/research-locales";
export function generateStaticParams(){return researchResourceList().map(item=>({slug:item.slug}));}
export async function generateMetadata({params}){const {slug}=await params;const x=researchResourceList().find(item=>item.slug===slug);return {title:x?.title||"مصدر بحثي",description:x?.description};}
export default async function ResearchResourcePage({params}){const {slug}=await params;const x=researchResourceList().find(item=>item.slug===slug);if(!x)notFound();return <ResearchSource item={x}/>;}
