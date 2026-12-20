import { notFound } from "next/navigation";
import PageHero from "@/components/page-hero";
import { LanguageExamDetailGuide } from "@/components/language-learning-parity";
import { languageTests } from "@/lib/data/language-tests";
export function generateStaticParams(){return languageTests.map(x=>({slug:x.slug}));}
export async function generateMetadata({params}){const {slug}=await params;const x=languageTests.find(y=>y.slug===slug);return {title:x?.title||"اختبار لغة"};}
export default async function LanguageTestPage({params}){const {slug}=await params;const x=languageTests.find(y=>y.slug===slug);if(!x)notFound();return <><PageHero title={x.title} description={x.description} breadcrumbs={["مركز اللغات","اختبارات اللغة",x.title]}/><section className="section container"><LanguageExamDetailGuide exam={x}/></section></>;}
