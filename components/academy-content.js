import Link from "next/link";
import {learningResources} from "@/lib/data/learning-resources";

const translated=[
 [["UN CC:Learn","UN climate change learning partnership","Climate and environment","Courses and materials on climate change, climate action, finance and policy.","Access, language and certificate conditions vary by course."],["UN CC:Learn","Partenariat des Nations Unies pour l’apprentissage sur le climat","Climat et environnement","Cours et ressources sur le climat, l’action climatique, le financement et les politiques.","Les conditions d’accès, la langue et les certificats varient selon le cours."]],
 [["FAO eLearning Academy","Food and Agriculture Organization","Agriculture and food security","Online learning in agriculture, food, nutrition and natural resources.","Check language, enrolment and certificate conditions on each course page."],["Académie numérique de la FAO","Organisation des Nations Unies pour l’alimentation et l’agriculture","Agriculture et sécurité alimentaire","Apprentissage en ligne sur l’agriculture, l’alimentation, la nutrition et les ressources naturelles.","Vérifiez la langue et les conditions d’inscription et de certification sur la page du cours."]],
 [["Microsoft Learn","Microsoft","Technology and digital skills","Learning paths and training modules on Microsoft products and technology.","Some professional exams and certifications may be paid."],["Microsoft Learn","Microsoft","Technologie et compétences numériques","Parcours et modules sur les produits et technologies de Microsoft.","Certains examens et certifications professionnels peuvent être payants."]],
 [["OpenLearn","The Open University","Academic and professional skills","Open resources and courses in a variety of academic and professional subjects.","Learning outcomes and participation certificates vary by course."],["OpenLearn","The Open University","Compétences académiques et professionnelles","Cours et ressources en accès libre sur des sujets académiques et professionnels variés.","Les objectifs et attestations de participation varient selon le cours."]],
 [["Learning How to Learn","Coursera","Learning skills","An external course on learning strategies. The linked edition is in Arabic.","Check current enrolment, pricing and certificate options on the course page."],["Apprendre à apprendre","Coursera","Méthodes d’apprentissage","Cours externe sur les stratégies d’apprentissage. La version proposée est en arabe.","Vérifiez les options actuelles d’inscription, le tarif et les certificats sur la page du cours."]],
 [["Human-rights education resources","UN Human Rights Office","Human rights and civic engagement","Learning and training resources for educators, learners and relevant organisations.","Not all resources are enrolment courses or certificate programmes."],["Ressources d’éducation aux droits humains","Haut-Commissariat des Nations Unies aux droits de l’homme","Droits humains et participation civique","Ressources éducatives et de formation pour les enseignants, apprenants et organismes concernés.","Toutes les ressources ne sont pas des cours avec inscription ou certificat."]],
];

export const academyCopy={
 ar:["الأكاديمية التعليمية","مصادر تعليمية من جهات موثوقة، إلى جانب محتوى متاح الأصلي قيد الإعداد.","مصادر تعليمية خارجية","الدورات الخارجية ليست من إعداد متاح، ولا تمنحك شهادة من متاح.","الدورات الأصلية من متاح","الإنتاج الأصلي قيد الإعداد. ننشر الدروس بعد إعداد المواد والاختبارات ومراجعتها.","الموقع الرسمي","العودة إلى الأكاديمية","تفاصيل المصدر"],
 en:["MUTAAH Academy","Learning resources from trusted providers, alongside original MUTAAH content in preparation.","External learning resources","External courses are not produced by MUTAAH and do not confer a MUTAAH certificate.","Original MUTAAH courses","Original content is in preparation. We publish lessons after preparing and reviewing materials and assessments.","Official website","Back to the Academy","Resource details"],
 fr:["Académie MUTAAH","Ressources de formation provenant d’organismes fiables et contenus originaux MUTAAH en préparation.","Ressources de formation externes","Les cours externes ne sont pas produits par MUTAAH et ne donnent pas de certificat MUTAAH.","Cours originaux de MUTAAH","Les contenus originaux sont en préparation. Les cours sont publiés après préparation et révision des ressources et évaluations.","Site officiel","Retour à l’Académie","Détails de la ressource"],
};

export function academyResource(slug,locale){
 const index=learningResources.findIndex(x=>x.slug===slug),r=learningResources[index];
 if(!r||locale==="ar")return r||null;
 const [title,provider,category,description,access]=translated[index][locale==="fr"?1:0];
 return {...r,title,provider,category,description,access};
}
export default function AcademyContent({locale="ar",resource=null}){
 const t=academyCopy[locale],prefix=locale==="ar"?"":"/"+locale;
 if(resource)return <section className="section container" data-shared-content="academy-resource"><article className="detail-panel"><h2>{resource.provider}</h2><p>{resource.category}</p><p>{resource.access}</p><p>{t[3]}</p><a className="button button-primary" href={resource.website} target="_blank" rel="noopener noreferrer">{t[6]} ↗</a></article><Link className="back-link" href={prefix+"/academy"}>{t[7]}</Link></section>;
 return <section className="section container" data-shared-content="academy"><h2>{t[2]}</h2><p>{t[3]}</p><div className="resource-grid">
 {learningResources.map(({slug})=>{const r=academyResource(slug,locale);return <article className="detail-panel" key={slug}><Link className="opportunity-visual-link" href={prefix+"/academy/resources/"+slug}><h3>{r.title}</h3><strong>{r.provider}</strong><p>{r.description}</p><span className="card-action">{t[8]}</span></Link></article>;})}
 </div><section className="detail-panel mt-large"><h2>{t[4]}</h2><p>{t[5]}</p></section></section>;
}
