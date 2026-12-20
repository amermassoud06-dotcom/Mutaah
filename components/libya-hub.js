import Link from "next/link";
import SectionArt from "@/components/section-art";
import {getPublishedOpportunities} from "@/lib/opportunities-repository";
import {PublicOpportunityCard} from "@/components/opportunities-catalogue";

const labels={
 ar:["فرص داخل ليبيا","فرص تنفّذ داخل ليبيا: منح وتدريب وتطوع وبرامج محلية.","نراجع أهلية المتقدمين من ليبيا","ننشر فقط ما تؤكّد مصادره الرسمية أهلية الليبيين، ونوضح شروط الإقامة والترشيح إن وُجدت. الأهلية لا تضمن القبول.","فرص مؤكدة الأهلية لليبيين في كل الأماكن","الفرص المحلية المنشورة","لا توجد فرص محلية منشورة حالياً. لن نعرض فرصة غير مؤكدة على أنها مفتوحة.","تعذّر تحميل الفرص المحلية الآن.","اقرأ التفاصيل","أهلية الليبيين مؤكدة وفق الإعلان","راجع شروط الأهلية"],
 en:["Opportunities in Libya","Scholarships, training, volunteering and other programmes hosted in Libya.","We check eligibility for Libyans","We show only opportunities whose official rules allow Libyan applicants and explain any residence or nomination requirements. Eligibility does not guarantee admission.","Browse confirmed opportunities for Libyans worldwide","Published opportunities inside Libya","No local opportunities are published right now. We don’t present unverified calls as open.","Local opportunities could not be loaded.","Read details","Eligibility confirmed in the official call","Check the eligibility criteria"],
 fr:["Opportunités en Libye","Bourses, formations, bénévolat et autres programmes organisés en Libye.","Vérification de l’admissibilité des candidats libyens","Nous publions uniquement les opportunités dont les règles admettent les candidats libyens. Les éventuelles conditions de résidence et de nomination sont précisées ; l’admission n’est pas garantie.","Voir les offres confirmées pour les Libyens dans le monde","Opportunités publiées en Libye","Aucune opportunité locale n’est publiée pour le moment. Un appel non vérifié n’est pas présenté comme ouvert.","Impossible de charger les opportunités locales.","Voir les détails","Admissibilité confirmée dans l’appel officiel","Vérifier les conditions"],
};
export async function LibyaFeature({locale="ar"}){
 const t=labels[locale]??labels.ar;const prefix=locale==="ar"?"":"/"+locale;
 return <section className="section container" id="libya-opportunities"><div className="libya-feature"><div><span className="launch-eyebrow">{locale==="ar"?"متاح · ليبيا":locale==="fr"?"MUTAAH · LIBYE":"MUTAAH · LIBYA"}</span>
  <Link className="libya-illustrated-link" href={prefix+"/libya"}><SectionArt name="libya"/><h2>{t[0]}</h2></Link><p>{t[1]}</p></div>
  <div><strong>{t[2]}</strong><p>{t[3]}</p><Link className="button button-primary" href={prefix+"/libya"}>{t[5]} →</Link><br/><Link className="card-action" href={prefix+"/opportunities"}>{t[4]} →</Link></div>
 </div></section>;
}
export default async function LibyaHub({locale="ar"}){
 const t=labels[locale]??labels.ar,prefix=locale==="ar"?"":"/"+locale;
 const r=await getPublishedOpportunities({scope:"local",limit:60});
 return <>
  <section className="page-hero"><div className="container page-hero-inner"><span className="eyebrow">{locale==="ar"?"متاح · ليبيا":locale==="fr"?"MUTAAH · LIBYE":"MUTAAH · LIBYA"}</span><h1>{t[0]}</h1><p>{t[1]}</p></div></section>
  <section className="section container"><h2>{t[5]}</h2>
    {!r.configured||r.error ? <p className="detail-panel">{t[7]}</p> : r.items.length===0?<p className="detail-panel">{t[6]}</p>:
     <div className="resource-grid intl-opportunities">{r.items.map(item=><PublicOpportunityCard key={item.id} item={item} locale={locale}/>)}</div>}
    <div className="detail-panel mt-large"><h2>{t[2]}</h2><p>{t[3]}</p><Link className="card-action" href={prefix+"/opportunities"}>{t[4]} →</Link></div>
  </section>
 </>;
}
