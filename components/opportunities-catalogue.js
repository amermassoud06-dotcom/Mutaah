import Link from "next/link";
import {studyLevels,studyLevelKey} from "@/lib/study-levels";
import {destinations,destinationKey} from "@/lib/destination-groups";
import {getPublishedOpportunities} from "@/lib/opportunities-repository";
import OpportunityCover from "@/components/opportunity-cover";
import {siteCopy,titleFor,placeFor} from "@/lib/data/international-copy";
import {opportunityTranslation} from "@/lib/data/opportunity-translations";

const copy={
 ar:["ركن الفرص","نعرض فقط الفرص التي تؤكد مصادرها الرسمية أن الليبيين يقدروا يتقدموا لها. راجع الشروط الأخرى وطريقة التقديم في صفحة كل فرصة.","ابحث باسم الفرصة أو الجهة أو الدولة","بحث","نوع الفرصة","المستوى الدراسي","كل المستويات","المكان","الوجهة","كل الوجهات","إزالة الفلاتر","فرص داخل ليبيا","فرص طلاب الثانوي","التبادل الثقافي","فرص الباحثين","الفرص المتاحة","تعذّر تحميل الفرص حاليًا.","لا توجد فرص مطابقة حاليًا.","آخر موعد بتوقيت ليبيا","غير محدد","تفاصيل الفرصة","انتهى التقديم","ترشيح مطلوب"],
 en:["Opportunity directory","We list only opportunities whose official rules allow Libyan applicants. Check the other requirements and application steps in each listing.","Search by opportunity, organiser or country","Search","Opportunity type","Study level","All levels","Location","Destination","All destinations","Clear filters","Opportunities in Libya","Secondary-school programmes","Cultural exchanges","Research opportunities","Available listings","The listings could not be loaded.","No opportunities match those filters.","Deadline in Tripoli time","Not specified","View details","Deadline passed","Nomination required"],
 fr:["Répertoire des opportunités","Nous publions uniquement les opportunités dont les conditions officielles admettent les candidats libyens. Consultez les autres critères et la procédure dans chaque fiche.","Rechercher par opportunité, organisme ou pays","Rechercher","Type d’opportunité","Niveau d’études","Tous les niveaux","Lieu","Destination","Toutes les destinations","Effacer les filtres","Opportunités en Libye","Programmes du secondaire","Échanges culturels","Opportunités de recherche","Annonces disponibles","Impossible de charger les annonces.","Aucune opportunité ne correspond aux filtres.","Date limite, heure de Tripoli","Non précisée","Voir les détails","Date limite dépassée","Nomination requise"],
};
const categories=[
 ["all","كل الفرص"],["scholarship","منحة دراسية"],["fellowship","زمالة"],["summer_program","برنامج صيفي"],["volunteering","تطوع"],["conference","مؤتمر"],["training","تدريب"],["research","بحث"],["competition","مسابقة"],["exchange","برنامج تبادل"],
];
const scopes=[["all","كل الأماكن"],["local","داخل ليبيا"],["international","خارج ليبيا"],["remote","عن بُعد"]];
const localeNumber={ar:1,en:2,fr:3};
export const catalogueCopy=copy;
export const translatedType=(key,locale)=>locale==="ar"?categories.find(([k])=>k===key)?.[1]||"فرصة":key==="research"?siteCopy[locale].researchType:key==="exchange"?(locale==="en"?"Exchange programme":"Programme d’échange"):siteCopy[locale][key]|| (locale==="en"?"Opportunity":"Opportunité");

export function PublicOpportunityCard({item,locale="ar"}){
 const t=copy[locale],prefix=locale==="ar"?"":"/"+locale;
 const date=item.deadline_at?new Intl.DateTimeFormat({ar:"ar-LY",en:"en-GB",fr:"fr-FR"}[locale],{dateStyle:"medium",timeStyle:"short",timeZone:"Africa/Tripoli"}).format(new Date(item.deadline_at)):t[19];
 return <article className="detail-panel intl-opportunity" data-opportunity={item.slug}>
  <Link className="opportunity-visual-link" href={prefix+"/opportunities/"+item.slug}>
   <OpportunityCover item={item} locale={locale}/>
   <div className="intl-opportunity-tags"><span>{translatedType(item.opportunity_type,locale)}</span>{item.country?<bdi>{placeFor(item,locale)}</bdi>:null}</div>
   <h3><bdi>{titleFor(item,locale)}</bdi></h3>
   <p lang={opportunityTranslation(item.description,locale).lang} dir="auto">{opportunityTranslation(item.description,locale).text}</p>
   <p><strong>{t[18]}:</strong> {date}</p>
   {item.libya_eligibility_status==="conditional"?<small>{t[22]}</small>:null}
   {item.is_expired?<small>{t[21]}</small>:null}
   <span className="card-action">{t[20]} {locale==="ar"?"←":"→"}</span>
  </Link>
 </article>;
}
export default async function OpportunitiesCatalogue({locale="ar",searchParams}){
 const t=copy[locale],prefix=locale==="ar"?"":"/"+locale,href=prefix+"/opportunities",i=localeNumber[locale];
 const p=await searchParams;
 const q=typeof p?.q==="string"?p.q.trim().slice(0,100):"";
 const category=categories.some(([k])=>p?.category===k)?p.category:"all";
 const scope=scopes.some(([k])=>p?.scope===k)?p.scope:scopes.some(([k])=>p?.category===k)?p.category:"all";
 const destination=destinationKey(p?.destination),level=studyLevelKey(p?.level);
 const result=await getPublishedOpportunities({category,scope,destination,level,limit:100});
 const lower=value=>String(value??"").normalize("NFKD").replace(/\p{M}/gu,"").toLowerCase();
 const items=result.items.filter(item=>!q||[item.title,item.country,item.city,item.organization,item.description,...["en","fr"].flatMap(l=>[titleFor(item,l),placeFor(item,l),opportunityTranslation(item.description,l).text])].some(x=>lower(x).includes(lower(q))));
 return <section className="section container" data-shared-content="opportunities">
  <form action={href} className="launch-search" role="search"><label>{t[2]}<input name="q" type="search" maxLength={100} defaultValue={q}/></label>
  <div className="launch-search-filters">
    <label>{t[4]}<select name="category" defaultValue={category}>{categories.map(([k,ar])=><option key={k} value={k}>{locale==="ar"?ar:k==="all"?siteCopy[locale].all:translatedType(k,locale)}</option>)}</select></label>
    <label>{t[5]}<select name="level" defaultValue={level}><option value="">{t[6]}</option>{studyLevels.map(row=><option key={row[0]} value={row[0]}>{row[i]}</option>)}</select></label>
    <label>{t[7]}<select name="scope" defaultValue={scope}>{scopes.map(([k,ar])=><option key={k} value={k}>{locale==="ar"?ar:siteCopy[locale][k==="all"?"allPlaces":k]}</option>)}</select></label>
    <label>{t[8]}<select name="destination" defaultValue={destination}><option value="">{t[9]}</option>{destinations.map(row=><option key={row[0]} value={row[0]}>{row[i]}</option>)}</select></label>
    <button className="button button-primary" type="submit">{t[3]}</button>{q||category!=="all"||scope!=="all"||destination||level?<Link href={href}>{t[10]}</Link>:null}
  </div></form>
  <div className="learning-links launch-related">{["/libya","/secondary","/exchanges","/research#research-opportunities"].map((path,i)=><Link key={path} href={prefix+path}>{t[11+i]}</Link>)}</div>
  <h2>{t[15]} <small className="result-count">{items.length}</small></h2>
  {!result.configured||result.error?<p>{t[16]}</p>:!items.length?<p>{t[17]}</p>:<div className="resource-grid intl-opportunities">{items.map(item=><PublicOpportunityCard key={item.id} item={item} locale={locale}/>)}</div>}
 </section>;
}
