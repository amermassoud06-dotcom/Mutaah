import { researchResources } from "./research-resources.js";

const resources = {
 en: {
  orcid:["Researcher identity","A persistent identifier that distinguishes your research identity and connects your work across institutions.","Use your real name and claim only work and affiliations that belong to you."],
  "google-scholar":["Literature discovery","Search scholarly literature and citations, then confirm publication details with the journal or original publisher.","Results can contain duplicates or incomplete metadata. Verify the original reference."],
  doaj:["Open-access journals","A directory of open-access journals assessed against its own inclusion criteria.","Check the journal’s scope, peer review and publishing policies before submitting."],
  pubmed:["Biomedical literature","Search biomedical citations and discover links to full text where available.","Indexing is not a quality endorsement; assess the study design, methods and sources of bias."],
  crossref:["References and DOIs","Publication metadata, persistent identifiers and reference links.","Match the DOI to the title, authors and publisher before adding it to your references."],
  openalex:["Open research data","An open index of scholarly works, researchers, institutions and sources.","Open metadata supports discovery, but validate it before drawing conclusions."],
 },
 fr: {
  orcid:["Identité du chercheur","Un identifiant pérenne qui distingue votre identité scientifique et relie vos travaux d’un établissement à l’autre.","Utilisez votre vrai nom et revendiquez uniquement vos travaux et affiliations."],
  "google-scholar":["Recherche bibliographique","Recherchez des publications et des citations, puis vérifiez les références sur le site de la revue ou de l’éditeur.","Les résultats peuvent contenir des doublons ou des métadonnées incomplètes. Vérifiez la référence originale."],
  doaj:["Revues en libre accès","Un annuaire de revues en libre accès évaluées selon ses critères d’inclusion.","Avant de soumettre un article, vérifiez le champ de la revue, son processus d’évaluation par les pairs et ses règles de publication."],
  pubmed:["Littérature biomédicale","Recherchez des références biomédicales et trouvez le texte intégral lorsqu’il est disponible.","L’indexation ne garantit pas la qualité. Examinez le protocole, les méthodes et les sources de biais."],
  crossref:["Références et DOI","Des métadonnées de publication, des identifiants pérennes et des liens vers les références.","Vérifiez que le DOI correspond au titre, aux auteurs et à l’éditeur avant de le citer."],
  openalex:["Données ouvertes sur la recherche","Un index ouvert des publications, chercheurs, établissements et sources scientifiques.","Ces métadonnées facilitent l’exploration, mais vérifiez-les avant de tirer des conclusions."],
 },
};
export function researchResourceList(locale="ar"){
 return researchResources.map(item=>{
  const values=resources[locale]?.[item.slug];
  return values?{...item,category:values[0],description:values[1],note:values[2]}:item;
 });
}
export const researchLabels={
 ar:["بوابة الباحثين","دليل عملي من سؤال البحث إلى مراجعة المصادر. لا ترفع بحثك ولا تحتاج إلى حساب.","الباحثون","المجال","طريقة الاستخدام","المصدر الخارجي","الموقع الرسمي","افتح الموقع الأصلي لمراجعة البيانات والخدمات المتاحة.","زيارة الموقع الرسمي ↗","← العودة إلى بوابة الباحثين","دليل مختصر إلى قواعد البيانات ومصادر البحث"],
 en:["Research Hub","A practical guide from framing a question to reviewing sources. No account or file upload needed.","Research","Area","How to use it","External source","Official website","Visit the original website to review the available data and services.","Visit the official site ↗","← Back to Research Hub","A quick guide to databases and research sources"],
 fr:["Espace recherche","Un guide pratique pour formuler une question et vérifier ses sources. Aucun compte ni dépôt de fichier requis.","Recherche","Domaine","Comment l’utiliser","Source externe","Site officiel","Consultez le site d’origine pour découvrir ses données et services.","Visiter le site officiel ↗","← Retour à l’espace recherche","Guide rapide des bases de données et des sources"],
};
