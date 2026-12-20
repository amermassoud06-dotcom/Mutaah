import Link from "next/link";
import { opportunityGuideParts } from "@/lib/opportunity-guide-links";

function guideHref(href,locale) {
  const direct={"/career#cv":"/career/cv","/career#europass":"/career/cv#europass","/career#motivation-letter":"/career/motivation-letter"};
  if(direct[href])return (locale==="ar"?"":"/"+locale)+direct[href];
  return locale!=="ar" && (href.startsWith("/career#") || href.startsWith("/languages/") || href.startsWith("/language-tests")) ? "/"+locale+href : href;
}
export default function OpportunityGuideText({ value, locale="ar" }) {
  return opportunityGuideParts(value).map(({value:text,href}, index) => href ?
    <Link className="opportunity-guide-link" href={guideHref(href,locale)} key={index}>{text}</Link> : text);
}
