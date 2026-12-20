import Link from "next/link";
import SectionArt from "@/components/section-art";
import {callDate,callExpired} from "@/lib/data/research-calls";

export function researchCallMetadata(item,locale){
 if(!item)return {};
 const links=Object.fromEntries(["ar","en","fr"].map(l=>[l,(l==="ar"?"":"/"+l)+"/research/calls/"+item.slug]));
 return {title:item.title,description:item.info[{ar:0,en:1,fr:2}[locale]],alternates:{canonical:links[locale],languages:links}};
}

export default function ResearchCallGuide({item,locale}){
 const i={ar:0,en:1,fr:2}[locale],l=(...x)=>x[i];
 const root=(locale==="ar"?"":"/"+locale)+"/research";
 const step=item.type==="abstract"?l("راجع التخصص ومواصفات الملخص والرسوم في الإعلان الرسمي.","Check the research track, abstract format and fees in the official call.","Vérifiez la session, le format du résumé et les frais dans l’appel officiel."):
 l("راجع أهلية المرحلة الأكاديمية والجهة المضيفة والمستندات المطلوبة قبل تجهيز طلبك.","Check the career-stage, host and document requirements before preparing your application.","Vérifiez les critères de carrière, d’accueil et de pièces à fournir avant de préparer votre candidature.");
 return <>
  <section className="page-hero"><div className="container page-hero-inner"><Link href={root+"#research-opportunities"}>{l("فرص الباحثين","Research opportunities","Opportunités de recherche")}</Link><h1 lang="en">{item.title}</h1></div></section>
  <section className="section container detail-layout">
   <div className="detail-main"><SectionArt name="research" className="guide-cover"/>
    <article className="detail-panel"><h2>{l("عن الفرصة وشروطها","About the call and eligibility","Présentation et admissibilité")}</h2><p>{item.info[i]}</p></article>
    <article className="detail-panel"><h2>{l("موعد التقديم","Deadline","Date limite")}</h2><p>{callDate(item,locale)}{item.display?l(" بتوقيت طرابلس"," Tripoli time"," heure de Tripoli"):null}</p>
    {callExpired(item)?<p>{l("انتهى الموعد المنشور. راجع الجهة للدورة التالية.","The published deadline has passed. Check the organiser for the next round.","La date publiée est passée. Consultez l’organisme pour la prochaine session.")}</p>:null}</article>
    <article className="detail-panel"><h2>{l("الخطوة التالية","Next step","Prochaine étape")}</h2><p>{step}</p></article>
   </div>
   <aside className="detail-aside"><div className="detail-panel sticky-panel"><a className="button button-primary" href={item.href} target="_blank" rel="noopener noreferrer">{l("الإعلان الرسمي","Official call","Appel officiel")} ↗</a></div></aside>
  </section>
 </>;
}
