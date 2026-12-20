import LegalPublicCopy,{legalCopy} from "@/components/legal-public-copy";
import PublicHome from "@/components/public-home";
import CareerLanding,{careerLandingCopy} from "@/components/career-landing";
import SupportingDocumentsGuide,{supportingDocumentsTitle} from "@/components/supporting-documents-guide";
import {ResearchHub,ResearchSource} from "@/components/research-localized";
import {researchResourceList} from "@/lib/data/research-locales";
import AcademyContent,{academyResource,academyCopy} from "@/components/academy-content";
import OpportunityArticle,{opportunityMeta} from "@/components/opportunity-article";
import OpportunitiesCatalogue,{catalogueCopy} from "@/components/opportunities-catalogue";
import {aboutCopy, AboutContent} from "@/components/about-content";
import FrenchLearning from "@/components/language-study-extras";
import {localizedLanguageResource} from "@/lib/data/localized-language-resources";
import LocalizedCoreGuide,{CoreGuideInfo} from "@/components/localized-core-guides";
import RecipientGuideLanding,{recipientLandingTitle} from "@/components/recipient-guide-landing";
import {languageTests} from "@/lib/data/language-tests";
import LibyaHub from "@/components/libya-hub";
import { ExchangeGuide } from "@/components/open-launch-guides";
import {ApplicationGuide} from "@/components/application-lessons";
import FeedbackForm from "@/components/feedback-form";
import { notFound } from "next/navigation";
import Link from "next/link";
import {siteCopy} from "@/lib/data/international-copy";
import {getPublishedOpportunityBySlug} from "@/lib/opportunities-repository";

export const dynamic = "force-dynamic";

function Hero({ title, description }) {
  return <section className="page-hero"><div className="container page-hero-inner"><span className="eyebrow">MUTAAH</span><h1>{title}</h1><p>{description}</p></div></section>;
}

export async function generateMetadata({ params }) {
  const {locale,path=[]} = await params;
  const c = locale === "en" || locale === "fr" ? siteCopy[locale] : null;
  if (!c) return {};
  const section = path[0];
  if(section==="opportunities"&&path.length===2){const {item}=await getPublishedOpportunityBySlug(path[1]);return opportunityMeta(item,locale,path[1]);}
  const loc = path.length ? `/${path.join("/")}` : "";
  const careerTopic=section==="career" && ["cv","motivation-letter"].includes(path[1]) ? path[1] : null;
  const academyDetail=section==="academy"&&path.length===3&&path[1]==="resources"?academyResource(path[2],locale):null;
  const core=CoreGuideInfo(section==="languages"&&path[1]?path[1]:section,locale);
  const exam=section==="language-tests"?languageTests.find(x=>x.slug===path[1]):null;
  const resource=section==="languages"&&path[2]==="resources"&&path.length===4?localizedLanguageResource(path[1],path[3],locale):null;
  const researchDetail=section==="research"&&path[1]==="resources"?researchResourceList(locale).find(r=>r.slug===path[2]):null;
  const title = researchDetail?.title || academyDetail?.title || resource?.title || (section==="career"&&path[1]==="supporting-documents" ? supportingDocumentsTitle(locale) : section==="career"&&path[1]==="examples" ? recipientLandingTitle(locale) : exam?.title || core?.title || (careerTopic ? (careerTopic==="cv"?"CV":locale==="fr"?"Lettre de motivation":"Motivation letter") : section === "opportunities" ? c.opportunities : (Object.hasOwn(c.guides, section) ? c.guides[section].title : c.homeTitle)));
  return {title,description:c.tagline,alternates:{canonical:`/${locale}${loc}`,languages:{en:`/en${loc}`,fr:`/fr${loc}`,ar:loc||"/"}}};
}

export default async function InternationalPage({params,searchParams}) {
  const {locale:lang,path=[]} = await params;
  const c = lang === "en" || lang === "fr" ? siteCopy[lang] : null;
  if (!c) notFound();
  const [section, slug, ...rest] = path;
  if(section==="academy"&&!slug){const t=academyCopy[lang];return <><Hero title={t[0]} description={t[1]}/><AcademyContent locale={lang}/></>;}
  if(section==="academy"&&slug==="resources"&&rest.length===1){
    const r=academyResource(rest[0],lang);if(!r)notFound();
    return <><Hero title={r.title} description={r.description}/><AcademyContent locale={lang} resource={r}/></>;
  }
  if(section==="languages"&&rest[0]==="resources"){
    if(rest.length!==2)notFound();
    const resource=localizedLanguageResource(slug,rest[1],lang);
    if(!resource)notFound();
    return <><Hero title={resource.title} description={resource.description}/><section className="section container">
      <article className="detail-panel">
       <a className="button button-primary" href={resource.href} target="_blank" rel="noopener noreferrer">{lang==="fr"?"Ouvrir la source officielle":"Open the official resource"} ↗</a>
       <p><Link href={`/${lang}/languages/${slug}`}>{lang==="fr"?"Retour au guide":"Back to the language guide"}</Link></p>
      </article></section></>;
  }

  if(section==="research"&&slug==="resources"){
    if(rest.length!==1)notFound();
    const item=researchResourceList(lang).find(x=>x.slug===rest[0]);
    if(!item)notFound();
    return <ResearchSource locale={lang} item={item}/>;
  }
  const supportingDocuments=section==="career"&&slug==="supporting-documents";
  const careerTopic=section==="career" && ["cv","motivation-letter"].includes(slug) ? slug : null;
  const examples=section==="career"&&slug==="examples";
  const languageDetail=section==="languages"&&["english","german","french"].includes(slug);
  const exam=section==="language-tests"?languageTests.find(x=>x.slug===slug):null;
  if (rest.length || (slug && section !== "opportunities" && !careerTopic && !examples && !supportingDocuments && !languageDetail && !exam)) notFound();
  if(languageDetail&&slug==="french"){const guide=CoreGuideInfo("french",lang);return <><Hero title={guide.title} description={guide.lead}/><FrenchLearning locale={lang}/></>; }
  if(section==="about"&&!slug){const a=aboutCopy[lang];return <><Hero title={a.title} description={a.lead}/><AboutContent locale={lang}/></>;}
  if(examples)return <RecipientGuideLanding locale={lang}/>;
  if(supportingDocuments)return <SupportingDocumentsGuide locale={lang}/>;
  const localGuide=CoreGuideInfo(languageDetail?slug:section,lang);
  if(localGuide||exam)return <><Hero title={exam?.title||localGuide.title} description={exam? (lang==="fr"?"Consultez l’organisme officiel et les options de réservation.":"Check the official provider and booking options."):localGuide.lead}/><section className="section container"><LocalizedCoreGuide section={languageDetail?slug:section} locale={lang} examSlug={exam?.slug}/></section></>;
  if (careerTopic) return <ApplicationGuide locale={lang} topic={careerTopic}/>;

  if (section === "opportunities" && slug) {
    const {item}=await getPublishedOpportunityBySlug(slug);
    if(!item)notFound();
    return <OpportunityArticle item={item} locale={lang}/>;
  }

  if (section==="opportunities"){
    return <><Hero title={catalogueCopy[lang][0]} description={catalogueCopy[lang][1]}/><OpportunitiesCatalogue locale={lang} searchParams={searchParams}/></>;
  }

  if (section==="libya") return <LibyaHub locale={lang}/>;

  if(section==="privacy"||section==="terms"){
    const t=legalCopy(section,lang);
    return <><Hero title={t[0]} description={t[1]}/><LegalPublicCopy topic={section} locale={lang}/></>;
  }
  if(["contact","secondary","exchanges"].includes(section)){
    const f=lang==="fr",t=f?{contact:"Contacter MUTAAH",secondary:"Opportunités du secondaire",exchanges:"Échanges académiques et culturels"}:{contact:"Contact MUTAAH",secondary:"Secondary-school opportunities",exchanges:"Academic and cultural exchanges"};
    return <><Hero title={t[section]} description={section==="contact"?(f?"Réclamations, demandes, corrections et retours des enseignants. Aucun compte requis.":"Complaints, requests, corrections and teacher feedback. No account required."):(section==="secondary"?(f?"Bourses et échanges pour les élèves en Libye, avec les critères d’âge et l’état des candidatures.":"Scholarships and exchanges for school students in Libya, with age criteria and application status."):(f?"Parcours pour étudiants, chercheurs et enseignants, avec des liens officiels concernant la Libye.":"Routes for university students, researchers and educators, with official links for Libya."))}/>
    <section className="section container">{section==="contact"?<FeedbackForm locale={lang}/>:<ExchangeGuide locale={lang} secondary={section==="secondary"}/>}</section></>;
  }

  if (section==="career"){
    const t=careerLandingCopy[lang];
    return <><Hero title={t[0]} description={t[1]}/><CareerLanding locale={lang}/></>;
  }
  if(section==="research")return <ResearchHub locale={lang} params={await searchParams}/>;
  if (section) {
    const g = Object.hasOwn(c.guides, section) ? c.guides[section] : null;
    if (!g) notFound();
    return <><Hero title={g.title} description={g.lead} />
      <section className="section container intl-detail"><div className="detail-panel"><ul className="intl-guide-list">{g.links.map(([label,href]) => <li key={href}>{href.startsWith("https:") ? <a href={href} target="_blank" rel="noopener noreferrer">{label} ↗</a> : <a href={href}>{label} →</a>}</li>)}</ul></div></section></>;
  }

  return <PublicHome locale={lang}/>;
}
