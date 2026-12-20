import {opportunityTranslation} from "@/lib/data/opportunity-translations";
import OpportunityCoverMedia from "@/components/opportunity-cover-media";

const officialLogoHosts={
 "kth-scholarship-2027":"https://www.kth.se/",
 "france-excellence-eiffel-2027":"https://www.turquie.campusfrance.org/",
 "cybersure-erasmus-mundus-2027":"https://cybersure-master.eu/",
};
export default function OpportunityCover({item,detail=false,locale="ar"}) {
  const logoSource=Object.hasOwn(officialLogoHosts,item.slug)?officialLogoHosts[item.slug]:null;
  const imageMode=logoSource&&item.image_url?.startsWith(logoSource)?"identity":"editorial";
  return <OpportunityCoverMedia imageMode={imageMode} imageUrl={item.image_url} imageAlt={opportunityTranslation(item.image_alt,locale).text} imageCredit={detail ? item.image_credit : undefined} type={item.opportunity_type} detail={detail} locale={locale} />;
}
