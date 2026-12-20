import Link from "next/link";
import HomePathways from "@/components/home-pathways";
import {LibyaFeature} from "@/components/libya-hub";
import {PublicOpportunityCard} from "@/components/opportunities-catalogue";
import {getPublishedOpportunities} from "@/lib/opportunities-repository";

const text={
 ar:["فرصتك تبدأ هنا","منصة مستقلة انطلقت من ليبيا. اكتشف الفرص، تعلّم، وجهّز طلبك من غير حساب.","أقرب مواعيد التقديم","تصفّح الفرص","تعذّر تحميل المواعيد حاليًا.","لا توجد مواعيد قريبة للفرص المنشورة.","استعد للتقديم","جهّز سيرتك الذاتية وخطاب الدافع وتدرّب على اللغة.","مختبر التقديم","نعرض فرصًا تقبل الليبيين حسب الشروط الرسمية. قد يلزم ترشيح أو استيفاء شروط إضافية."],
 en:["Your next opportunity starts here","An independent platform founded in Libya. Discover opportunities, learn and prepare to apply without an account.","Upcoming deadlines","Browse opportunities","Deadlines could not be loaded.","There are no upcoming deadlines for published listings.","Prepare to apply","Prepare your CV and motivation letter, and practise the language.","Application Lab","We list opportunities that accept Libyan applicants under official rules. Nomination or other requirements may apply."],
 fr:["Votre prochaine opportunité commence ici","Une plateforme indépendante née en Libye. Découvrez les opportunités, apprenez et préparez votre candidature sans compte.","Prochaines dates limites","Voir les opportunités","Impossible de charger les dates limites.","Aucune échéance prochaine pour les annonces publiées.","Préparez votre candidature","Préparez votre CV et votre lettre de motivation, et pratiquez la langue.","Atelier de candidature","Nous publions des opportunités accessibles aux candidats libyens selon les règles officielles. Une nomination ou d’autres conditions peuvent s’appliquer."],
};
export default async function PublicHome({locale="ar"}){
 const t=text[locale],p=locale==="ar"?"":"/"+locale;
 const upcoming=await getPublishedOpportunities({limit:3,hasUpcomingDeadline:true});
 return <>
 <section className="page-hero"><div className="container page-hero-inner"><span className="eyebrow">MUTAAH | متاح</span><h1>{t[0]}</h1><p>{t[1]}</p></div></section>
 {locale==="ar"?<HomePathways locale={locale}/>:null}
 <section className="section container intl-home" aria-labelledby="upcoming-deadlines" data-shared-content="home">
  <div className="intl-section-heading"><h2 id="upcoming-deadlines">{t[2]}</h2><Link className="button button-primary" href={p+"/opportunities"}>{t[3]}</Link></div>
  {!upcoming.configured||upcoming.error?<p>{t[4]}</p>:!upcoming.items.length?<p>{t[5]}</p>:<div className="resource-grid intl-opportunities">{upcoming.items.map(item=><PublicOpportunityCard key={item.id} item={item} locale={locale}/>)}</div>}
  <div className="inline-cta intl-prep"><div><h3>{t[6]}</h3><p>{t[7]}</p></div><Link className="button button-outline" href={p+"/career"}>{t[8]}</Link></div>
  <p className="intl-note">{t[9]}</p>
 </section><LibyaFeature locale={locale}/>{locale!=="ar"?<HomePathways locale={locale}/>:null}
 </>;
}
