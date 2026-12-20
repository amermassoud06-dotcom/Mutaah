import {BusuuLevelLink,BusuuLevelNote} from "@/components/busuu-level-link";
import { cefrLevels } from "@/lib/data/language-resources";

const labels={
 en:{
  A1:["Beginner","Understand and use simple everyday expressions and introduce yourself."],
  A2:["Elementary","Communicate in familiar situations and exchange straightforward information."],
  B1:["Intermediate","Handle situations in daily life, work and travel, and explain experiences and plans."],
  B2:["Upper intermediate","Understand more complex texts and communicate with relative ease on a variety of topics."],
  C1:["Advanced","Use the language flexibly and effectively in academic and professional contexts."],
 },
 fr:{
  A1:["Débutant","Comprenez les expressions du quotidien et présentez-vous simplement."],
  A2:["Élémentaire","Communiquez dans des situations familières et échangez des informations simples."],
  B1:["Intermédiaire","Gérez les situations du quotidien, du travail et du voyage, et expliquez vos expériences et projets."],
  B2:["Intermédiaire avancé","Comprenez des textes plus complexes et communiquez avec une certaine aisance sur divers sujets."],
  C1:["Avancé","Utilisez la langue avec souplesse et efficacité dans les contextes universitaires et professionnels."],
 },
};
const germanLabels={
 en:{
  A1:["Start Nicos Weg A1","Deutsche Welle’s beginner German lessons, with an Arabic interface."],
  A2:["Start Nicos Weg A2","Follow Nico’s story in Deutsche Welle’s German lessons, with an Arabic interface."],
  B1:["Start Nicos Weg B1","The third stage of Deutsche Welle’s course. The lessons here are in German."],
  B2:["Practise with DW Video-Thema","German videos with comprehension and vocabulary exercises. This is not a continuation of Nicos Weg."],
  C1:["Practise with DW Alltagsdeutsch","German audio to practise understanding advanced topics."],
 },
 fr:{
  A1:["Commencer Nicos Weg A1","Cours d’allemand pour débutants de Deutsche Welle, en interface arabe."],
  A2:["Commencer Nicos Weg A2","Suivez l’histoire de Nico dans les cours d’allemand de Deutsche Welle, en interface arabe."],
  B1:["Commencer Nicos Weg B1","Troisième étape du parcours de Deutsche Welle. Les cours sont ici en allemand."],
  B2:["S’exercer avec DW Video-Thema","Vidéos en allemand avec exercices de compréhension et de vocabulaire. Ce n’est pas la suite de Nicos Weg."],
  C1:["S’exercer avec DW Alltagsdeutsch","Documents audio en allemand pour vous entraîner sur des sujets complexes."],
 },
};
const englishLabels={
 en:[level=>`${level} listening practice`,"English audio and interactive exercises from the British Council.","Cambridge practice"],
 fr:[level=>`Compréhension orale ${level}`,"Documents audio en anglais et exercices interactifs du British Council.","Exercices Cambridge"],
 ar:[null,null,"تمارين كامبريدج"],
};
export default function LanguageLevels({ resources, language,locale="ar" }) {
  const showBusuuByLevel=language==="german";
  return <><div className="learning-level-grid">
    {cefrLevels.filter(({ level }) => resources[level]).map(({ level, title, description }) => {
      const resource = resources[level];
      const [levelTitle,levelDescription]=labels[locale]?.[level]??[title,description];
      const [resourceLabel,resourceDescription]=locale==="ar"?[resource.label,resource.description]:language==="german"?germanLabels[locale][level]:[englishLabels[locale][0](level),englishLabels[locale][1]];
      return <article className={`detail-panel learning-level-card${showBusuuByLevel?" language-card-with-busuu":""}`} key={level}>
        <h3><bdi>{level}</bdi> · {levelTitle}</h3>
        <p>{levelDescription}</p>
        <p className="learning-source">{resourceDescription}</p>
        <a className="card-action" href={resource.href} target="_blank" rel="noopener noreferrer">{resourceLabel} <span aria-hidden="true">↗</span></a>
        {resource.practice ? <a className="card-action" href={resource.practice} target="_blank" rel="noopener noreferrer">{englishLabels[locale][2]} <span aria-hidden="true">↗</span></a> : null}
        {showBusuuByLevel?<BusuuLevelLink language={language} level={level} locale={locale}/>:null}
      </article>;
    })}
  </div>{showBusuuByLevel?<BusuuLevelNote locale={locale}/>:null}</>;
}
