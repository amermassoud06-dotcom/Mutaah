import { notFound } from "next/navigation";
import ProgrammeGuide,{programmeMetadata} from "@/components/programme-guide";
import { getProgrammeGuide,publicProgrammeGuides } from "@/lib/data/programme-guides";

export const generateStaticParams=()=>["en","fr"].flatMap(locale=>Object.keys(publicProgrammeGuides).map(slug=>({locale,slug})));
export async function generateMetadata({params}) {
 const {locale,slug}=await params;
 return ["en","fr"].includes(locale)?programmeMetadata(getProgrammeGuide(slug),locale,slug):{};
}
export default async function Page({params}) {
 const {locale,slug}=await params;
 const guide=getProgrammeGuide(slug);
 if(!guide||!["en","fr"].includes(locale))notFound();
 return <ProgrammeGuide guide={guide} locale={locale}/>;
}
