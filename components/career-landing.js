import Link from "next/link";
import SectionHeading from "@/components/section-heading";
import CareerPreparation from "@/components/career-preparation";
import ApplicationLessons from "@/components/application-lessons";
import OpenGuideAnchor from "@/components/open-guide-anchor";



const ar = [
  ["motivation-letter", "خطاب الدافع", "يركّز على لماذا اخترت هذا البرنامج ولماذا الآن.", ["سبب محدد لاختيار البرنامج", "دليل واحد من تجربتك", "خطة لما ستفعله بعده"], "مثال تعليمي افتراضي: لاحظ طالب أن فريقه لا يحتفظ بسجل للحضور فاختبر طريقة بسيطة للتوثيق. في خطابه، يربط تلك التجربة بمساق تقييم البرامج بدل الاكتفاء بعبارة «أحب العمل المجتمعي»."],
  ["personal-statement", "البيان الشخصي", "يركّز على تجربتك وكيف كوّنت اهتمامك وطريقتك في العمل. مسميات المستندات تختلف بين الجهات، لذا اتبع السؤال المكتوب في الإعلان.", ["اختر موقفًا حدث فعلًا", "صف دورك وما تغيّر في فهمك", "اربطه بخطوتك الأكاديمية التالية"], "مثال تعليمي افتراضي: باحثة عدّلت سؤال مشروعها بعدما وجدت أن العينة لا تمثّل المجموعة التي كانت تريد دراستها. قوة المثال في تفسير القرار، لا في تصوير المشروع على أنه مثالي."],
  ["recommendation-letter", "خطاب التوصية", "يكتبه الموصي بصوته بناءً على ما لاحظه من أدائك، وليس المتقدم نيابة عنه.", ["اطلب الموافقة مبكرًا", "شارك ملخص البرنامج والموعد وطريقة الإرسال", "قدّم للموصي أمثلة يستطيع التحقق منها"], "مثال تعليمي افتراضي: تذكّر أستاذك بمشروع أشرف عليه وما كان دورك فيه، وترسل رابط تعليمات المنحة. يختار الأستاذ بنفسه ما يشهد به ويستخدم القناة المطلوبة للإرسال."],
];

const en=[
 ["motivation-letter","Motivation letter","Explain why this programme and why now.",["Give one specific reason for choosing the programme","Offer one piece of evidence from your experience","Describe what you plan to do next"],"Teaching example: a student notices the team keeps no attendance record, then tests a simple way to track it. In the letter, the student connects that experience to a programme-evaluation module instead of simply saying they care about community work."],
 ["personal-statement","Personal statement","Explain how your experience shaped your interests and how you work. Institutions use different names for these documents; follow their actual prompt.",["Choose a real situation","Describe your role and what changed in your thinking","Connect it to your next academic step"],"Teaching example: a researcher changes her project question after finding her sample does not represent the group she wanted to study. The strength is in explaining the decision, not pretending the project was perfect."],
 ["recommendation-letter","Recommendation letter","The referee writes in their own voice, based on what they have observed.",["Ask early","Share the programme summary, deadline and submission instructions","Offer examples the referee can verify"],"Teaching example: remind your professor of a project they supervised and your role. Send the scholarship instructions. The professor chooses what to attest to and uses the required submission channel."],
];
const fr=[
 ["motivation-letter","Lettre de motivation","Expliquez pourquoi vous choisissez ce programme et pourquoi maintenant.",["Donnez une raison précise de votre choix","Présentez une preuve tirée de votre expérience","Indiquez votre projet pour la suite"],"Exemple fictif : un étudiant constate que son équipe ne tient pas de registre de présence et teste une méthode simple. Il relie cette expérience à un cours d’évaluation de programmes plutôt que de dire seulement qu’il aime l’engagement associatif."],
 ["personal-statement","Récit personnel","Expliquez comment votre expérience a façonné vos intérêts et votre manière de travailler. Les intitulés varient : suivez la consigne exacte de l’organisme.",["Choisissez une situation vécue","Décrivez votre rôle et l’évolution de votre réflexion","Reliez-la à votre prochaine étape universitaire"],"Exemple fictif : une chercheuse révise sa question après avoir constaté que l’échantillon ne représente pas la population visée. L’intérêt est d’expliquer cette décision, pas de présenter un projet parfait."],
 ["recommendation-letter","Lettre de recommandation","La personne qui recommande écrit avec ses propres mots, à partir de ce qu’elle a observé.",["Demandez son accord tôt","Partagez un résumé du programme, la date et la procédure","Donnez des exemples vérifiables"],"Exemple fictif : rappelez à votre professeur un projet qu’il a encadré et précisez votre rôle. Envoyez les consignes de la bourse. Le professeur choisit les faits dont il peut témoigner et utilise le canal demandé."],
];
export const careerLandingCopy={
 ar:["مختبر التقديم","اعرف الفرق بين خطاب الدافع والبيان الشخصي والتوصية، ورتّب أدلتك واكتب نصّك بنفسك.","تعلّم من فائزين موثّقين","أمثلة على الخبرات وطريقة عرض الأدلة، وليست خطاباتهم الأصلية.","قصص أصحاب المنح","اختر المستند الذي طلبته الجهة","الأمثلة افتراضية للتعلّم، وليست نصوصًا جاهزة لإرسالها.","افتح الدليل الكامل والفيديوهات"],
 en:["Application Lab","Understand the differences between motivation, personal and recommendation letters. Organise your evidence and write in your own words.","Learn from documented recipients","Examples of experience and how to describe it, not original applications.","Recipient stories","Choose the document the organiser requests","These are teaching examples, not text to submit.","Open the full guide and videos"],
 fr:["Atelier de candidature","Distinguez la lettre de motivation, le récit personnel et la recommandation. Préparez vos preuves et rédigez avec vos propres mots.","Apprenez de lauréats documentés","Des exemples d’expériences et de preuves, pas des dossiers originaux.","Parcours de lauréats","Choisissez le document demandé","Les exemples sont fictifs : ne les envoyez pas tels quels.","Ouvrir le guide complet et les vidéos"],
};
export default function CareerLanding({locale="ar"}){
 const t=careerLandingCopy[locale],p=locale==="ar"?"":"/"+locale,guides={ar,en,fr}[locale];
 return <section className="section container" data-shared-content="career">
   <OpenGuideAnchor/>
   <div className="inline-cta guide-top-cta"><div><h3>{t[2]}</h3><p>{t[3]}</p></div><Link className="button button-primary" href={p+"/career/examples"}>{t[4]}</Link></div>
   <SectionHeading title={t[5]} description={t[6]}/>
   <div className="guide-stack">{guides.map(([id,title,summary,steps,example])=><details className="detail-panel guide-fold" key={id} id={id}>
    <summary>{title}</summary><p>{summary}</p><ol>{steps.map(step=><li key={step}>{step}</li>)}</ol><p>{example}</p>
    {id==="motivation-letter"?<Link className="card-action" href={p+"/career/motivation-letter"}>{t[7]}</Link>:null}
   </details>)}</div>
   <ApplicationLessons locale={locale} existingMotivationAnchor/>
   <CareerPreparation locale={locale}/>
 </section>;
}
