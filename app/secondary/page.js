import PageHero from "@/components/page-hero";
import { ExchangeGuide } from "@/components/open-launch-guides";
export const metadata={title:"فرص طلاب المرحلة الثانوية"};
export default function Page(){return <><PageHero title="فرص طلاب المرحلة الثانوية" description="منح وتبادل للطلاب في ليبيا، مع توضيح الأعمار وحالة التقديم." breadcrumbs={["الفرص","طلاب الثانوي"]}/><section className="section container"><ExchangeGuide secondary/></section></>;}
