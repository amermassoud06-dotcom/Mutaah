import { notFound } from "next/navigation";
import ProgrammeGuide,{programmeMetadata} from "@/components/programme-guide";
import { getProgrammeGuide,publicProgrammeGuides } from "@/lib/data/programme-guides";

export const generateStaticParams=()=>Object.keys(publicProgrammeGuides).map(slug=>({slug}));
export async function generateMetadata({params}) {
 const {slug}=await params;
 return programmeMetadata(getProgrammeGuide(slug),"ar",slug);
}
export default async function Page({params}) {
 const {slug}=await params;
 const guide=getProgrammeGuide(slug);
 if(!guide)notFound();
 return <ProgrammeGuide guide={guide} locale="ar"/>;
}
