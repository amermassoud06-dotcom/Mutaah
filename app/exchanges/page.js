import PageHero from "@/components/page-hero";
import { ExchangeGuide } from "@/components/open-launch-guides";
export const dynamic="force-dynamic";
export const metadata={title:"برامج التبادل الثقافي والأكاديمي"};
export default function Page(){return <><PageHero title="برامج التبادل الثقافي والأكاديمي" description="مسارات منفصلة لطلاب الجامعات والباحثين والمعلمين، مع روابط رسمية لليبيا." breadcrumbs={["الفرص","التبادل الثقافي"]}/><section className="section container"><ExchangeGuide/></section></>;}
