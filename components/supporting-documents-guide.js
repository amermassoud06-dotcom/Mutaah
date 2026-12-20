import Link from "next/link";
const arabicGroups = [
  ["الهوية وبيانات الطلب", ["جواز سفر سارٍ أو وثيقة هوية مقبولة","بيانات اتصال وعنوان بريد إلكتروني صحيحان","صورة حديثة فقط إذا طلبها البرنامج"]],
  ["المستندات الدراسية", ["شهادات التخرّج أو إفادة القيد الحالية","كشف الدرجات الرسمي","سلّم الدرجات أو شرحه إذا طُلب","ترجمة معتمدة حسب تعليمات الجهة"]],
  ["مستندات تكتبها بنفسك", ["سيرة ذاتية مناسبة للبرنامج","خطاب الدافع أو بيان الغرض من الدراسة","خطة دراسة أو مقترح بحث إذا طُلب","ملف إنجاز أو عيّنة كتابة أو دليل على مشروع عند الطلب"]],
  ["الأدلة والتوصيات", ["خطابات من موصين يعرفون عملك مباشرة","شهادة لغة يقبلها البرنامج المحدد","إثبات التدريب أو التطوّع إذا كان ذا صلة","منشورات أو جوائز أو شهادات تدعم ما ذكرته"]],
  ["المراجعة قبل الإرسال", ["تأكد من صيغة كل ملف وحجمه وطريقة تسميته","راجع ما يلزم ترجمته أو توثيقه أو إرساله مباشرةً من مصدره","تحقّق من الموعد والمنطقة الزمنية في الإعلان الرسمي","احتفظ بنسخة الطلب وإشعار الاستلام"]],
];
const docs={
 ar:["قائمة مستندات التقديم","حضّر ملفك وراجعه حسب شروط البرنامج الرسمية قبل الإرسال.","ما الذي تحتاج إلى تجهيزه؟","تختلف المستندات حسب الجهة والدورة. احتكم إلى الإعلان الرسمي، لا إلى هذه القائمة وحدها.","الخطوة","إذا تعذّر توفير مستند","اسأل الجهة المنظمة عما تقبله بدلًا منه. لا تعدّل شهادة أو كشف درجات، ولا ترسل توصية مختلقة أو إنجازًا لا يمكنك إثباته.","العودة إلى مختبر التقديم",arabicGroups],
 en:["Supporting documents checklist","Prepare your application file and cross-check the official requirements before submitting.","What do you need to prepare?","Requirements vary by programme and application cycle. Follow the official call rather than relying on this checklist alone.","Step","If you cannot obtain a document","Ask the organiser what they accept instead. Do not alter a certificate or transcript or submit invented references or unverified achievements.","Back to the Application Lab",[
  ["Identity and application details",["Valid passport or accepted identity document","Accurate contact details and email address","Recent photograph only if the programme requires one"]],
  ["Academic records",["Degree certificates or current enrolment confirmation","Official academic transcripts","Grading scale or explanation if requested","Certified translation if required"]],
  ["Documents you write yourself",["A CV tailored to the programme","Motivation letter or statement of purpose","Study plan or research proposal if required","Portfolio, writing sample or evidence of a project if requested"]],
  ["Evidence and references",["Letters from referees familiar with your work","Language certificate accepted by this specific programme","Internship or volunteering evidence when relevant","Publications, awards or certificates supporting your claims"]],
  ["Before submitting",["Check each file’s format, size and naming rules","Check what must be translated, certified or sent directly by its issuer","Confirm the deadline and time zone in the official call","Keep a copy of the submission and receipt"]]
 ]],
 fr:["Liste des pièces de candidature","Préparez votre dossier et vérifiez les exigences officielles avant l’envoi.","Que faut-il préparer ?","Les pièces varient selon le programme et la campagne. Fiez-vous à l’appel officiel plutôt qu’à cette seule liste.","Étape","Si vous ne pouvez pas obtenir une pièce","Demandez à l’organisme quelles pièces de remplacement sont acceptées. N’altérez ni diplôme ni relevé et n’envoyez ni recommandation fictive ni réalisation invérifiable.","Retour au laboratoire de candidature",[
  ["Identité et informations de candidature",["Passeport en cours de validité ou pièce d’identité acceptée","Coordonnées et adresse électronique exactes","Photographie récente uniquement si le programme l’exige"]],
  ["Documents académiques",["Diplômes ou attestation d’inscription actuelle","Relevés de notes officiels","Barème ou explication des notes si demandé","Traduction certifiée si requise"]],
  ["Documents à rédiger",["CV adapté au programme","Lettre de motivation ou déclaration d’intention","Plan d’études ou projet de recherche si requis","Portfolio, exemple de rédaction ou preuve d’un projet si demandé"]],
  ["Justificatifs et recommandations",["Lettres de référents connaissant votre travail","Certificat de langue accepté par ce programme","Justificatif de stage ou de bénévolat si pertinent","Publications, prix ou attestations à l’appui"]],
  ["Avant l’envoi",["Vérifiez le format, la taille et le nom de chaque fichier","Vérifiez les pièces à traduire, certifier ou faire envoyer par l’émetteur","Vérifiez la date limite et son fuseau horaire dans l’appel officiel","Conservez une copie du dossier et de l’accusé de réception"]]
 ]]
};
export function supportingDocumentsTitle(locale){return (docs[locale]??docs.ar)[0];}
export default function SupportingDocumentsGuide({locale="ar"}={}) {
 const [title,lead,sectionTitle,notice,step,missing,advice,back,groups]=docs[locale]??docs.ar;
 const base=locale==="ar"?"/career":`/${locale}/career`;
 return <article className="section container" lang={locale} dir={locale==="ar"?"rtl":"ltr"}>
  <Link className="card-action" href={base}>← {back}</Link>
  <h1>{title}</h1><p>{lead}</p><h2>{sectionTitle}</h2><p>{notice}</p>
  <div className="supporting-checklist-grid">{groups.map(([label,items],i)=><section className="detail-panel" key={label}><span className="detail-label">{step} {new Intl.NumberFormat(locale).format(i+1)}</span><h3>{label}</h3><ul>{items.map(item=><li key={item}>{item}</li>)}</ul></section>)}</div>
  <div className="detail-panel mt-large"><h2>{missing}</h2><p>{advice}</p></div>
 </article>;
}
