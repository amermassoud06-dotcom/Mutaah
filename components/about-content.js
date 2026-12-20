import Link from "next/link";

const copy={
 ar:{title:"عن متاح",lead:"منصة عربية مستقلة انطلقت من ليبيا، ومفتوحة للطلاب والباحثين أينما كانوا.",cards:[
  ["رؤيتنا","أن تصبح الفرصة أقرب وأكثر وضوحًا","نساعد الشباب والطلاب والباحثين في ليبيا وخارجها على اكتشاف الفرص وفهم شروطها والاستعداد لها."],
  ["رسالتنا","من المعلومة إلى التقديم","نربط المعلومات الموثوقة بمصادر تعلّم اللغة والوثائق والأدوات التي يحتاجها المتقدم."],
 ],principle:"مبادئ العمل",items:["المصدر قبل الادعاء","تمييز الفرصة عن بوابة البحث","عدم ضمان الأهلية أو القبول","الفصل بين المحتوى الأصلي والخارجي","احترام الخصوصية","مراجعة بشرية قبل النشر"],correction:"اقترح تصحيحًا"},
 en:{title:"About MUTAAH",lead:"An independent, Arabic-founded platform from Libya, open to students and researchers everywhere.",cards:[
  ["Our vision","Make opportunities easier to find and understand","We help young people, students and researchers in Libya and abroad discover opportunities, understand the rules and prepare to apply."],
  ["Our mission","From finding information to applying","We connect verified information with language-learning resources, documents and practical tools for applicants."],
 ],principle:"How we work",items:["Source before claim","Distinguish opportunity from directory","No eligibility or admission guarantee","Distinguish original from external content","Respect privacy","Human review before publication"],correction:"Suggest a correction"},
 fr:{title:"À propos de MUTAAH",lead:"Une plateforme indépendante née en Libye et en arabe, ouverte aux étudiants et aux chercheurs du monde entier.",cards:[
  ["Notre vision","Rendre les opportunités plus faciles à trouver et à comprendre","Nous aidons les jeunes, les étudiants et les chercheurs en Libye et à l’étranger à repérer les opportunités, à comprendre leurs conditions et à préparer leur candidature."],
  ["Notre mission","De l’information à la candidature","Nous relions les informations vérifiées aux ressources linguistiques, aux documents et aux outils pratiques pour les candidats."],
 ],principle:"Nos principes",items:["La source avant l’affirmation","Distinguer l’opportunité du répertoire","Aucune garantie d’admissibilité ou d’admission","Séparer le contenu original des ressources externes","Respecter la vie privée","Vérification humaine avant publication"],correction:"Proposer une correction"},
};
export const aboutCopy=copy;
export function AboutContent({locale="ar"}){
 const c=copy[locale];
 return <section className="section container" data-shared-content="about">
  <div className="about-grid">{c.cards.map(([label,title,body])=><article className="detail-panel" key={label}><span className="section-eyebrow">{label}</span><h2>{title}</h2><p>{body}</p></article>)}</div>
  <h2>{c.principle}</h2><div className="principles-grid">{c.items.map(item=><div className="principle-card" key={item}><span aria-hidden="true">✓</span><strong>{item}</strong></div>)}</div>
  <p><Link href={(locale==="ar"?"":"/"+locale)+"/contact"} className="card-action">{c.correction}</Link></p>
 </section>;
}
