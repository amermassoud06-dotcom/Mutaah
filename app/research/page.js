import { ResearchHub } from "@/components/research-localized";
export const metadata = { title: "بوابة الباحثين" };
export default async function ResearchPage({searchParams}) {
 return <ResearchHub params={await searchParams}/>;
}
