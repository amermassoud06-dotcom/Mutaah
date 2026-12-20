import {englishResources,germanResources} from "./language-resources.js";

const translations={
 "cambridge-books":["Cambridge books","Ouvrages Cambridge","Grammar, vocabulary and IELTS books. Use the publisher’s catalogue or authorised previews.","Grammaire, vocabulaire et IELTS. Consultez le catalogue de l’éditeur ou ses extraits autorisés."],
 "cambridge-learning":["Cambridge English exercises","Exercices Cambridge English","Practise English by level and skill with Cambridge’s exercises.","Pratiquez l’anglais par niveau et par compétence avec les exercices de Cambridge."],
 "ef-set":["EF SET placement test","Test de niveau EF SET","Estimate your CEFR level. Check with your institution before using the result as proof of proficiency.","Estimez votre niveau CECR. Vérifiez auprès de votre établissement s’il accepte ce résultat comme justificatif."],
 "british-council-learnenglish":["British Council LearnEnglish","Apprendre l’anglais avec le British Council","Choose a level and practise reading, listening, grammar and vocabulary.","Choisissez un niveau pour travailler la lecture, l’écoute, la grammaire et le vocabulaire."],
 ielts:["IELTS","IELTS","Check which test your programme accepts, then compare official booking options.","Vérifiez quel test votre programme accepte, puis consultez les options officielles de réservation."],
 toefl:["TOEFL","TOEFL","Check the TOEFL test type and minimum score with your programme before registering.","Vérifiez le type de TOEFL et le score minimum auprès du programme avant l’inscription."],
 "duolingo-app":["Duolingo learning app","Application Duolingo","Use the app for practice. It is separate from the Duolingo English Test.","Utilisez l’application pour vous entraîner. Elle est distincte du Duolingo English Test."],
 "duolingo-english-test":["Duolingo English Test","Duolingo English Test","Verify that your institution accepts this test and check its identity and device requirements.","Vérifiez que l’établissement accepte ce test, ainsi que les exigences d’identité et de matériel."],
 "dw-learn-german":["Learn German with Deutsche Welle","Apprendre l’allemand avec Deutsche Welle","Start with Nicos Weg, then choose exercises that match your level.","Commencez avec Nicos Weg, puis choisissez les exercices adaptés à votre niveau."],
 "goethe-institut":["Goethe-Institut","Goethe-Institut","Find courses and exam information from the Goethe-Institut. Services vary by country and centre.","Retrouvez les cours et les examens du Goethe-Institut. L’offre varie selon le pays et le centre."],
 "goethe-exams":["Goethe-Zertifikat exams","Examens Goethe-Zertifikat","Compare exam levels and confirm local dates and availability with the provider.","Comparez les niveaux et confirmez les dates et la disponibilité locale auprès de l’organisme."],
};

export function localizedLanguageResource(group,slug,locale){
 const items=group==="english"?englishResources:group==="german"?germanResources:[];
 const r=items.find(x=>x.slug===slug);
 if(!r || !Object.hasOwn(translations,slug))return null;
 const fr=locale==="fr";
 return {
  title:translations[slug][fr?1:0],description:translations[slug][fr?3:2],
  href:slug==="dw-learn-german"?(fr?"https://www.dw.com/nico/french":"https://www.dw.com/nico/english"):r.website,
 };
}
