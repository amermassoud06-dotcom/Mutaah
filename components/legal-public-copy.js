import Link from "next/link";

const content={
 ar:{
 draft:"مسودة لمراجعة إدارة متاح. لم تخضع لمراجعة قانونية.",
 contact:"صفحة التواصل",
 privacy:["إشعار الخصوصية","ما البيانات التي يعالجها متاح ولماذا؟",[
  ["التصفح والرسائل","لا يحتاج التصفح العام إلى حساب. عند إرسال رسالة نحفظ الفئة والنص والتاريخ والرقم المرجعي وبريد الرد إن أضفته. يراجعها المديرون المخوّلون فقط. نكشف التكرار للحد من الإرسال المتكرر. لا ترسل كلمات مرور أو بيانات طلاب أو مستندات هوية."],
  ["سجلات الاستضافة وحسابات الإدارة","قد يسجّل مزوّد الاستضافة بيانات تقنية عند التصفح. دخول الإدارة منفصل عن التصفح العام. إيقاف الحسابات العامة لا يحذف سجلات الحسابات السابقة تلقائيًا."],
  ["الخدمات الخارجية وطلبات الخصوصية","نستخدم Vercel للاستضافة وNeon لقاعدة البيانات. للمواقع الخارجية ومشغّلات الفيديو سياساتها الخاصة. للاستفسار عن الوصول إلى البيانات أو تصحيحها أو حذفها، اختر طلب خصوصية عبر الصفحة أدناه. على الإدارة اعتماد قواعد الاحتفاظ بالبيانات ومعالجتها قبل اعتماد هذه المسودة."],
 ]],
 terms:["شروط الاستخدام","قواعد استخدام منصة متاح.",[
  ["التصفح والأهلية","التصفح العام مفتوح دون حساب ولا حد عام للعمر. تحدد الجهات المنظمة شروط العمر والأهلية ومواعيد كل برنامج، وتعالج طلباتها بنفسها. راجع الإعلان الرسمي قبل التقديم. متاح لا يضمن القبول، والمواد التعليمية إرشادية ولا تمثل مؤهلات أو شروطًا رسمية."],
  ["التواصل والاستخدام المقبول","أرسل طلبات وملاحظات حقيقية فقط. لا ترسل بيانات حساسة أو رسائل مزعجة أو مواد ضارة أو مخالفة للقانون أو بيانات خاصة بغيرك. استخدم صفحة التواصل للإبلاغ عن خطأ أو مشكلة."],
 ]],
 },
 en:{
 draft:"Draft for MUTAAH’s review. This text has not received legal review.",
 contact:"Contact page",
 privacy:["Privacy notice","What data does MUTAAH handle, and why?",[
  ["Browsing and messages","Public browsing does not require an account. When you send a message, we save its category, content, date, reference number and any reply address you provide. Only authorised administrators review it. Duplicate checks limit repeated submissions. Do not send passwords, student data or identity documents."],
  ["Hosting logs and administrative accounts","The hosting provider may log technical information when you browse. Administrative sign-in is separate from public browsing. Turning off public accounts does not automatically delete older account records."],
  ["External services and privacy requests","We use Vercel for hosting and Neon for the database. External sites and video players have their own policies. To ask about access, correction or deletion of data, choose a privacy request on the page below. MUTAAH’s administration must approve retention and processing rules before adopting this draft."],
 ]],
 terms:["Terms of use","Rules for using MUTAAH.",[
  ["Browsing and eligibility","Public browsing is open without an account or general minimum age. Organisers set each programme’s age, eligibility and deadlines and handle their own applications. Check the official call before applying. MUTAAH does not guarantee admission; learning material is guidance, not an official qualification or requirement."],
  ["Contact and acceptable use","Send genuine requests and feedback only. Do not submit sensitive information, spam, harmful or unlawful material, or another person’s private data. Use the contact page to report an error or issue."],
 ]],
 },
 fr:{
 draft:"Projet soumis à validation par MUTAAH. Ce texte n’a pas fait l’objet d’une revue juridique.",
 contact:"Page de contact",
 privacy:["Avis de confidentialité","Quelles données MUTAAH traite-t-elle et pourquoi ?",[
  ["Navigation et messages","La navigation publique ne nécessite pas de compte. Lors d’un envoi, nous conservons la catégorie, le contenu, la date, la référence et l’éventuelle adresse de réponse. Seuls les administrateurs autorisés le consultent. Le contrôle des doublons limite les envois répétés. N’envoyez ni mots de passe, ni données d’élèves, ni pièces d’identité."],
  ["Journaux d’hébergement et comptes administratifs","L’hébergeur peut journaliser des données techniques pendant la navigation. L’accès administratif est distinct de la navigation publique. La désactivation des comptes publics ne supprime pas automatiquement les anciens enregistrements."],
  ["Services externes et demandes de confidentialité","Nous utilisons Vercel pour l’hébergement et Neon pour la base de données. Les sites externes et lecteurs vidéo ont leurs propres politiques. Pour demander l’accès, la rectification ou la suppression de données, sélectionnez une demande de confidentialité via la page ci-dessous. L’administration doit approuver les règles de conservation et de traitement avant d’adopter ce projet."],
 ]],
 terms:["Conditions d’utilisation","Règles d’utilisation de MUTAAH.",[
  ["Navigation et admissibilité","La navigation publique est ouverte sans compte ni âge minimum général. Chaque organisme fixe l’âge, les conditions et les dates de son programme, et traite ses propres candidatures. Consultez l’appel officiel. MUTAAH ne garantit pas l’admission ; les ressources pédagogiques sont indicatives et ne constituent ni qualification ni exigence officielle."],
  ["Contact et utilisation acceptable","Envoyez uniquement des demandes et retours authentiques. N’envoyez ni données sensibles, ni pourriels, ni contenus nuisibles ou illicites, ni données privées de tiers. Utilisez la page de contact pour signaler une erreur ou un problème."],
 ]],
 },
};

export function legalCopy(topic,locale){return content[locale][topic];}
export default function LegalPublicCopy({topic,locale="ar"}){
 const t=content[locale];
 return <article className="section container legal-copy" data-shared-content={topic}>
  <p>{t.draft}</p>{t[topic][2].map(([title,body])=><section key={title}><h2>{title}</h2><p>{body}</p></section>)}
  <Link href={(locale==="ar"?"":"/"+locale)+"/contact"}>{t.contact}</Link>
 </article>;
}
