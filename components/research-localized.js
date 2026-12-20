import Link from "next/link";
import PageHero from "@/components/page-hero";
import ResourceCard from "@/components/resource-card";
import { ResearchLaunch } from "@/components/open-launch-guides";
import ResearchArabicStarter from "@/components/research-arabic-starter";
import { researchLabels, researchResourceList } from "@/lib/data/research-locales";

const guide={
 en: {
  headings:["Start your research in three steps","Where should I start?","Choose the right tool","Before collecting data or reusing material"],
  steps:[["Narrow your question.","Instead of “language and students,” ask: What makes English-language research articles hard to read for first-year students?"],["Turn your question into search terms.","If there are too few results, remove one constraint and try again."],["Compare before you cite.","Read the methods, not only the abstract. Who was studied, how was reading difficulty measured, and does the evidence apply to your group? Record the title, date you searched, and DOI if available."]],
  choices:[["I have a topic but no specific question.","Read two review articles, note recurring concepts, then choose one population and an observable outcome."],["I have a question and need prior studies.","Split the question into two or three concepts, try synonyms, and screen the first ten results for relevance."],["I found a study but am unsure whether to cite it.","Check the publisher’s record and compare the study sample to your own question. A study of graduate students is not direct evidence about first-year students."]],
  tools:[["Discover early studies:","Start with a broad scholarly search engine, then use a subject database."],["Find an accessible copy:","Check your library or institutional repositories for a copy shared with permission."],["Verify a reference:","Match the title, authors and year against the publisher’s page, then check the DOI."]],
  cautions:["Check the licence before sharing files or images; cite the source.","Do not upload participant data. Consult your supervisor or ethics committee before collecting or sharing it.","Verify the publisher’s record; keep a search date and record your selection criteria."],
  help:"Official PubMed help ↗",
 },
 fr: {
  headings:["Commencer en trois étapes","Par où commencer ?","Choisir le bon outil","Avant de collecter des données ou de réutiliser des documents"],
  steps:[["Précisez la question.","Au lieu de « les langues et les étudiants », demandez : quels obstacles rencontrent les étudiants de première année lorsqu’ils lisent des articles scientifiques en anglais ?"],["Transformez la question en mots-clés.","Si vous obtenez peu de résultats, retirez un critère puis relancez la recherche."],["Comparez avant de citer.","Lisez la méthode, pas seulement le résumé. Qui a été étudié ? Comment les difficultés de lecture ont-elles été mesurées ? Les résultats correspondent-ils à votre population ? Notez le titre, la date de recherche et le DOI s’il existe."]],
  choices:[["J’ai un thème, mais pas de question précise.","Lisez deux articles de synthèse, notez les concepts récurrents, puis choisissez une population et un résultat observable."],["J’ai une question et je cherche des études.","Divisez la question en deux ou trois concepts, essayez des synonymes et évaluez la pertinence des dix premiers résultats."],["J’ai trouvé une étude, mais j’hésite à la citer.","Vérifiez la source chez l’éditeur et comparez l’échantillon à votre question. Une étude sur des étudiants de master ne renseigne pas directement sur les étudiants de première année."]],
  tools:[["Trouver les premières études :","Commencez par un moteur de recherche académique général, puis affinez dans une base spécialisée."],["Trouver une version accessible :","Consultez votre bibliothèque ou un dépôt institutionnel pour trouver une version mise à disposition avec autorisation."],["Vérifier une référence :","Comparez le titre, les auteurs et l’année à la page de l’éditeur, puis vérifiez le DOI."]],
  cautions:["Vérifiez la licence avant de partager un fichier ou une image ; indiquez la source.","Ne téléversez pas de données de participants. Consultez votre encadrement ou votre comité d’éthique avant de les collecter ou de les partager.","Vérifiez la notice de l’éditeur. Conservez la date de recherche et les critères de sélection."],
  help:"Aide officielle PubMed ↗",
 },
};
const prefix=(locale)=>locale==="ar"?"":"/"+locale;

function ResearchHero({locale,title,description,breadcrumbs}){
 if(locale==="ar")return <PageHero title={title} description={description} breadcrumbs={breadcrumbs}/>;
 return <section className="page-hero"><div className="container page-hero-inner">
   <div className="breadcrumbs"><Link href={prefix(locale)}>{locale==="fr"?"Accueil":"Home"}</Link>{breadcrumbs.map(label=><span key={label}> / {label}</span>)}</div>
   <span className="eyebrow">MUTAAH</span><h1>{title}</h1><p>{description}</p>
 </div></section>;
}
function Starter({locale}){
 const g=guide[locale];
 if(!g)return <ResearchArabicStarter/>;
 return <>
  <div className="detail-panel" id="research-starter"><h2>{g.headings[0]}</h2><ol>{g.steps.map(([label,value],index)=><li key={label}><strong>{label}</strong>{" "}{index===1?<><bdi dir="ltr"><code>("first-year students" OR freshmen) AND "academic reading" AND English</code></bdi>{" "}</>:null}{value}</li>)}</ol></div>
  <div className="detail-panel mt-large"><h2>{g.headings[1]}</h2>{g.choices.map(([label,value])=><details className="guide-fold" key={label}><summary>{label}</summary><p>{value}</p></details>)}</div>
  <div className="detail-panel mt-large"><h2>{g.headings[2]}</h2><ul>{g.tools.map(([label,value])=><li key={label}><strong>{label}</strong>{" "}{value}</li>)}</ul></div>
  <div className="detail-panel mt-large"><h2>{g.headings[3]}</h2><ul>{g.cautions.map(value=><li key={value}>{value}</li>)}</ul><a className="card-action" href="https://pubmed.ncbi.nlm.nih.gov/help/" target="_blank" rel="noopener noreferrer">{g.help}</a></div>
 </>;
}

export function ResearchHub({locale="ar",params}){
 const c=researchLabels[locale];
 const p=params??{};
 return <><ResearchHero locale={locale} title={c[0]} description={c[1]} breadcrumbs={[c[2]]}/><section className="section container">
  <ResearchLaunch locale={locale} selectedType={p.call} selectedBase={p.base} selectedStage={p.stage} query={typeof p.researchQ==="string"?p.researchQ.trim().slice(0,80):""}/>
  <Starter locale={locale}/>
  <details className="detail-panel guide-fold mt-large"><summary>{c[10]}</summary><div className="resource-grid">{researchResourceList(locale).map(item=><ResourceCard key={item.slug} title={item.title} description={item.description} href={prefix(locale)+"/research/resources/"+item.slug} meta={item.category} icon="R" locale={locale}/>)}</div></details>
 </section></>;
}

export function ResearchSource({locale="ar",item}){
 const c=researchLabels[locale];
 return <><ResearchHero locale={locale} title={item.title} description={item.description} breadcrumbs={[c[2],item.title]}/><section className="section container detail-layout"><div className="detail-main"><div className="detail-panel"><span className="detail-label">{c[3]}</span><h2>{item.category}</h2><p>{item.description}</p></div><div className="detail-panel"><h3>{c[4]}</h3><p>{item.note}</p></div></div><aside className="detail-aside"><div className="detail-panel sticky-panel"><span className="detail-label">{c[5]}</span><h3>{c[6]}</h3><p>{c[7]}</p><a className="button button-primary button-full" href={item.website} target="_blank" rel="noopener noreferrer">{c[8]}</a><Link className="back-link" href={prefix(locale)+"/research"}>{c[9]}</Link></div></aside></section></>;
}
