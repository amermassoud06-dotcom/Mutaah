import {AusbildungGuide,EnglishGermanGuide,LanguageExamDetailGuide,LanguageExamGuide,LanguageHubGuide} from "@/components/language-learning-parity";
import Link from "next/link";
import {languageTests} from "@/lib/data/language-tests";

const entries={
 languages:["Language centre","Centre de langues","Learn English, German or French with CEFR-aligned resources and separate exam guides.","Apprenez l’anglais, l’allemand ou le français avec des ressources classées selon le CECR et des guides d’examens distincts."],
 "language-tests":["Language exam guide","Guide des examens de langue","Understand the difference between placement tools and official exams before choosing or paying.","Comprenez la différence entre les tests de positionnement et les examens officiels avant de choisir ou de payer."],
 about:["About MUTAAH","À propos de MUTAAH", "An open platform founded in Libya to help learners and researchers find opportunities and prepare to apply.","Une plateforme ouverte née en Libye pour repérer des opportunités et préparer sa candidature."],
 academy:["MUTAAH Academy","Académie MUTAAH","Learn in short practical lessons. No MUTAAH account is required.","Des exercices courts et pratiques, sans compte MUTAAH."],
 english:["Learn English","Apprendre l’anglais","Practise listening and reading at a level you can use.","Exercez-vous à écouter et à lire à votre niveau."],
 french:["Learn French","Apprendre le français","Practice French from A1 to C1 with TV5MONDE, Busuu, and selected videos.","Pratiquez le français de A1 à C1 avec TV5MONDE, Busuu et des vidéos sélectionnées."],
 german:["Learn German","Apprendre l’allemand","Choose practice from A1 to C1. Check the required level with the programme or employer.","Choisissez des exercices du niveau A1 au C1. Vérifiez le niveau exigé auprès du programme ou de l’employeur."],
 ausbildung:["Vocational training in Germany","Formation professionnelle en Allemagne","Find an apprenticeship, check language requirements and confirm visa conditions.","Trouvez une formation, vérifiez le niveau de langue et les conditions de visa."],
};
export function CoreGuideInfo(section,lang){
 const b=Object.hasOwn(entries,section)?entries[section]:null;return b?{title:b[lang==="fr"?1:0],lead:b[lang==="fr"?3:2]}:null;
}
export default function LocalizedCoreGuide({section,locale,examSlug}){
 const fr=locale==="fr", l=(en,f)=>fr?f:en,p="/"+locale;
 if(section==="about")return <div className="launch-guide-grid">
  <article className="detail-panel"><h2>{l("What we do","Notre rôle")}</h2><p>{l("We help students and researchers find official calls and prepare stronger applications. Public resources are open without accounts.","Nous aidons les étudiants et les chercheurs à trouver les appels officiels et à préparer leur candidature. Les ressources publiques sont en accès libre.")}</p></article>
  <article className="detail-panel"><h2>{l("How we check listings","Comment nous vérifions les annonces")}</h2><p>{l("We distinguish confirmed, conditional and unverified eligibility for Libyan applicants. The organiser’s rules are authoritative.","Nous distinguons l’admissibilité confirmée, conditionnelle et non vérifiée pour les candidats libyens. Les règles de l’organisme font foi.")}</p><Link className="card-action" href={p+"/contact"}>{l("Suggest a correction","Proposer une correction")} →</Link></article>
 </div>;
 if(section==="academy")return <div className="launch-guide-grid">{[
  ["/languages/english",l("Daily English practice","Pratique quotidienne de l’anglais"),l("Read, listen and review vocabulary with a short routine.","Lisez, écoutez et révisez le vocabulaire avec une routine courte.")],
  ["/career/cv",l("Scholarship CV","CV pour une bourse"),l("Use a worked example to make your experience concrete.","Présentez concrètement votre expérience à partir d’un exemple.")],
  ["/career/motivation-letter",l("Motivation letter","Lettre de motivation"),l("Turn your experience into a focused argument for the programme.","Reliez précisément votre expérience au programme.")],
  ["/research",l("Research skills","Compétences de recherche"),l("Build a searchable question and assess published sources.","Formulez une question et évaluez les sources publiées.")]
 ].map(([href,title,desc])=><article key={href} className="detail-panel"><h2>{title}</h2><p>{desc}</p><Link className="card-action" href={p+href}>{l("Open lesson","Ouvrir le cours")} →</Link></article>)}</div>;
 if(section==="languages")return <LanguageHubGuide locale={locale}/>;
 if(section==="english"||section==="german")return <EnglishGermanGuide language={section} locale={locale}/>;
 if(section==="ausbildung")return <AusbildungGuide locale={locale}/>;
 if(section==="language-tests"){
  const exam=languageTests.find(e=>e.slug===examSlug);
  return exam?<LanguageExamDetailGuide exam={exam} locale={locale}/>:<LanguageExamGuide locale={locale}/>;
 }
 return null;
}
