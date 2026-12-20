import Link from "next/link";
import OpportunityCover from "@/components/opportunity-cover";
import OpportunityGuideText from "@/components/opportunity-guide-text";
import {titleFor,placeFor} from "@/lib/data/international-copy";
import {translatedType} from "@/components/opportunities-catalogue";
import {opportunityTranslation} from "@/lib/data/opportunity-translations";

const labels={
 ar:["ركن الفرص","أقسام الفرصة","الدولة المستضيفة","نوع الفرصة","المستوى الدراسي","آخر موعد","غير محدد","عن الفرصة","مكان الانعقاد","موعد الفعالية","مجالات الدراسة","ملخص التمويل","التمويل والمزايا","أهلية الليبيين","أهلية الليبيين مؤكدة وفق الإعلان","أهلية الليبيين مشروطة بالترشيح","الأهلية لا تضمن القبول. القرار النهائي للجهة المنظمة.","شروط القبول","العمر حسب السجل","خطوات التقديم","المستندات المطلوبة","أدوات تساعدك على التحضير","السيرة الذاتية","خطاب الدافع","مستندات أخرى","الأسئلة الشائعة","ملاحظة الموعد","انتهت فترة التقديم المسجلة. راجع الجهة إذا أعلنت تمديدًا.","المصادر الرسمية","الإعلان الرسمي","بوابة التقديم","آخر مراجعة","رابط التقديم غير متوفر في السجل.","العودة إلى ركن الفرص","النص الأصلي بالعربية مميّز عند عدم توفر ترجمة."],
 en:["Opportunity directory","Listing sections","Host country","Opportunity type","Study level","Deadline","Not specified","About the opportunity","Venue","Event dates","Fields of study","Funding summary","Funding and benefits","Eligibility for Libyans","Libyan applicants are eligible under the official rules","Libyan applicants require a nomination","Eligibility does not guarantee admission. The organiser makes the final decision.","Entry requirements","Age in the listing","Application steps","Required documents","Application preparation resources","CV","Motivation letter","Other documents","Frequently asked questions","Deadline note","The published deadline has passed. Check with the organiser for any extension.","Official sources","Official announcement","Application portal","Last reviewed","No application link is recorded.","Back to the opportunity directory","Original Arabic text is marked where a translation is not available."],
 fr:["Répertoire des opportunités","Sections de l’annonce","Pays d’accueil","Type d’opportunité","Niveau d’études","Date limite","Non précisée","À propos de l’opportunité","Lieu","Dates de l’événement","Domaines d’études","Résumé du financement","Financement et avantages","Admissibilité des candidats libyens","Les candidats libyens sont admissibles selon les conditions officielles","Les candidats libyens doivent être nommés","L’admissibilité ne garantit pas l’admission. L’organisme prend la décision finale.","Conditions d’admission","Âge indiqué","Étapes de candidature","Pièces à fournir","Ressources pour préparer sa candidature","CV","Lettre de motivation","Autres pièces","Questions fréquentes","Précision sur la date limite","La date limite est passée. Vérifiez auprès de l’organisme si elle a été prolongée.","Sources officielles","Annonce officielle","Portail de candidature","Dernière vérification","Aucun lien de candidature n’est enregistré.","Retour au répertoire des opportunités","Le texte original en arabe est signalé lorsqu’aucune traduction n’est disponible."],
};

const https=value=>typeof value==="string"&&/^https:\/\//i.test(value);
function list(value){return Array.isArray(value)?value.map(x=>typeof x==="string"?x:x?.title||x?.name||x?.text).filter(Boolean):[];}
function date(value,locale,timeZone="Africa/Tripoli"){
 if(!value||Number.isNaN(new Date(value).valueOf()))return labels[locale][6];
 try{return new Intl.DateTimeFormat({ar:"ar-LY",en:"en-GB",fr:"fr-FR"}[locale],{dateStyle:"long",timeStyle:"short",timeZone}).format(new Date(value));}
 catch{return date(value,locale);}
}
function Text({value,locale}){
 const l=opportunityTranslation(value,locale);
 if(!l.text)return null;
 return <span lang={l.lang} dir="auto"><OpportunityGuideText locale={locale} value={l.text}/></span>;
}
function Rows({rows,locale,ordered=false}){
 const Tag=ordered?"ol":"ul";
 return <Tag className="article-list">{rows.map((value,i)=><li key={i}><Text value={value} locale={locale}/></li>)}</Tag>;
}
function Panel({id,title,children}){
 return <section id={id} className="detail-panel article-section"><h2>{title}</h2>{children}</section>;
}
function Sources({item,locale}){
 const t=labels[locale], links=new Map();
 if(https(item.official_announcement_url))links.set(item.official_announcement_url,t[29]);
 if(!item.is_expired&&https(item.application_url))links.set(item.application_url,t[30]);
 for(const s of item.detail_content?.sources||[]){
  if(https(s?.url)&&!links.has(s.url)&&(!item.is_expired||s.url!==item.application_url))links.set(s.url,s.label||t[28]);
 }
 return <ul className="article-source-list">{[...links.entries()].map(([url,label])=><li key={url}><a href={url} target="_blank" rel="noopener noreferrer"><Text value={label} locale={locale}/> ↗</a></li>)}</ul>;
}
export function opportunityMeta(item,locale,slug){
 if(!item)return {title:labels[locale][0]};
 const href=lang=>(lang==="ar"?"":"/"+lang)+"/opportunities/"+slug;
 return {title:titleFor(item,locale),description:opportunityTranslation(item.description,locale).text,alternates:{canonical:href(locale),languages:Object.fromEntries(["ar","en","fr"].map(lang=>[lang,href(lang)]))}};
}

export default function OpportunityArticle({item,locale="ar"}){
 const t=labels[locale],p=locale==="ar"?"":"/"+locale, d=item.detail_content||{};
 const benefits=list(d.benefits),requirements=list(d.eligibility),steps=list(d.application_steps),docs=list(d.documents);
 const faqs=Array.isArray(d.faqs)?d.faqs.filter(x=>x?.question&&x?.answer):[];
 const hasRequirements=item.eligibility_summary||requirements.length||item.age_min||item.age_max;
 const expired=item.is_expired===true, conditional=item.libya_eligibility_status==="conditional";
 const deadline=date(item.deadline_at,locale,item.deadline_timezone||"Africa/Tripoli");
 const description=opportunityTranslation(item.description,locale);
 const overview=d.overview?.trim?.();
 const needsSourceNote=locale!=="ar"&&[item.description,overview,item.field_of_study,item.funding_summary,item.libya_eligibility_basis,item.eligibility_summary,item.deadline_note,...benefits,...requirements,...steps,...docs,...faqs.flatMap(f=>[f.question,f.answer])].some(x=>opportunityTranslation(x,locale).lang==="ar");
 const facts=[[t[2],placeFor(item,locale)],[t[3],translatedType(item.opportunity_type,locale)],[t[4],<Text value={item.study_level} locale={locale}/>],[t[5],deadline]];
 return <>
  <section className="page-hero"><div className="container page-hero-inner"><Link href={p+"/opportunities"}>{t[0]}</Link><h1 dir="auto">{titleFor(item,locale)}</h1><p lang={description.lang} dir="auto"><OpportunityGuideText locale={locale} value={description.text}/></p></div></section>
  <nav className="container opportunity-jump" aria-label={t[1]}>{[["libya-eligibility",t[13],true],["requirements",t[17],hasRequirements],["application-steps",t[19],steps.length],["documents",t[20],docs.length],["official-sources",t[28],true]].filter(x=>x[2]).map(([id,label])=><a key={id} href={"#"+id}>{label}</a>)}</nav>
  <section className="section container opportunity-article-layout" data-shared-content="opportunity">
  <div className="opportunity-article-main">
   <OpportunityCover item={item} detail locale={locale}/>
   {needsSourceNote?<p className="small-muted">{t[34]}</p>:null}
   <div className="opportunity-facts-grid">{facts.map(([label,value],index)=>value&&(index!==2||item.study_level)?<div className="opportunity-fact" key={label}><span>{label}</span><strong>{value}</strong></div>:null)}</div>
   {overview||item.city||d.venue||d.event_dates||item.field_of_study||item.funding_summary?<Panel id="about-opportunity" title={t[7]}>
    {overview&&overview!==item.description?.trim()?<p style={{whiteSpace:"pre-line"}}><Text value={overview} locale={locale}/></p>:null}
    {item.city||d.venue?<p><strong>{t[8]}:</strong> <Text value={[item.city,d.venue].filter(Boolean).join(" · ")} locale={locale}/></p>:null}
    {d.event_dates?<p><strong>{t[9]}:</strong> <Text value={d.event_dates} locale={locale}/></p>:null}
    {item.field_of_study?<p><strong>{t[10]}:</strong> <Text value={item.field_of_study} locale={locale}/></p>:null}
    {item.funding_summary?<p><strong>{t[11]}:</strong> <Text value={item.funding_summary} locale={locale}/></p>:null}
   </Panel>:null}
   {benefits.length?<Panel id="benefits" title={t[12]}><Rows rows={benefits} locale={locale}/></Panel>:null}
   <Panel id="libya-eligibility" title={t[13]}><div className={"eligibility-status eligibility-status-"+(conditional?"info":"success")}><strong>{t[conditional?15:14]}</strong></div>
    <p><Text value={item.libya_eligibility_basis||item.eligibility_note} locale={locale}/></p><p className="small-muted">{t[16]}</p>
   </Panel>
   {hasRequirements?<Panel id="requirements" title={t[17]}>
    {item.eligibility_summary?<p><Text value={item.eligibility_summary} locale={locale}/></p>:null}
    {requirements.length?<Rows rows={requirements} locale={locale}/>:null}
    {item.age_min||item.age_max?<p>{t[18]}: {[item.age_min,item.age_max].filter(Boolean).join("–")}</p>:null}
   </Panel>:null}
   {steps.length?<Panel id="application-steps" title={t[19]}><Rows rows={steps} locale={locale} ordered/></Panel>:null}
   {docs.length?<Panel id="documents" title={t[20]}><Rows rows={docs} locale={locale}/>
    <details className="guide-fold"><summary>{t[21]}</summary><div className="learning-links">
     {["/career/cv","/career/motivation-letter","/career/supporting-documents"].map((href,i)=><Link key={href} href={p+href}>{t[22+i]}</Link>)}
    </div></details>
   </Panel>:null}
   {faqs.length?<Panel id="faq" title={t[25]}><div className="opportunity-faq-list">{faqs.map((x,i)=><details key={i}><summary><Text value={x.question} locale={locale}/></summary><p><Text value={x.answer} locale={locale}/></p></details>)}</div></Panel>:null}
   {item.deadline_note?<p className="detail-panel"><strong>{t[26]}:</strong> <Text value={item.deadline_note} locale={locale}/></p>:null}
   {expired?<p className="detail-panel">{t[27]}</p>:null}
   <Panel id="official-sources" title={t[28]}><Sources item={item} locale={locale}/><p className="small-muted">{t[31]}: {date(item.last_verified_at,locale)}</p></Panel>
  </div>
  <aside className="opportunity-article-aside"><div className="detail-panel sticky-panel"><h2>{t[5]}</h2><p className="deadline-large">{deadline}</p>
   {expired?<p>{t[27]}</p>:https(item.application_url)?<a className="button button-primary button-full" href={item.application_url} target="_blank" rel="noopener noreferrer">{t[30]} ↗</a>:<p>{t[32]}</p>}
   {https(item.official_announcement_url)?<a className="back-link" href={item.official_announcement_url} target="_blank" rel="noopener noreferrer">{t[29]} ↗</a>:null}
   <Link className="back-link" href={p+"/opportunities"}>{t[33]}</Link>
  </div></aside>
  </section>
 </>;
}
