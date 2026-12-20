import Link from "next/link";
import ApplicationWorkbook from "@/components/application-workbook";
const labels={
 ar:["تعليمات من الجهات المانحة","راجع الإعلان والنموذج قبل الكتابة. تحظر Chevening استخدام الذكاء الاصطناعي لتوليد إجاباتها المقالية. وقد تتطلب DAAD مستندات أو نماذج مختلفة بحسب الإعلان.","سياسة Chevening للكتابة والذكاء الاصطناعي (بالإنجليزية)","دليل التوصيات لدى Chevening (بالإنجليزية)","تعليمات خطاب الدافع والمستندات لدى DAAD (بالإنجليزية)","قائمة مستندات التقديم"],
 en:["Instructions from funders","Check the call and application form before writing. Chevening prohibits using AI to generate its essay answers. DAAD may require different documents or forms depending on the call.","Chevening’s writing and AI policy","Chevening’s references guide","DAAD’s motivation letter and documents guidance","Supporting documents checklist"],
 fr:["Consignes des organismes de financement","Vérifiez l’appel et le formulaire avant de rédiger. Chevening interdit l’utilisation de l’IA pour générer les réponses aux questions de rédaction. Les documents et formulaires de DAAD peuvent varier selon l’appel.","Règles de rédaction et d’utilisation de l’IA de Chevening (en anglais)","Guide des recommandations Chevening (en anglais)","Conseils de DAAD pour la lettre de motivation et les pièces (en anglais)","Liste des pièces de candidature"]
};
const links=["https://www.chevening.org/faqs/can-i-use-ai-to-help-me-write-my-application/","https://www.chevening.org/resource-hub/guidance/references/","https://www.daad.de/en/studying-in-germany/scholarships/information-for-scholarship-applicants/"];
export default function CareerPreparation({locale="ar"}={}) {
 const t=labels[locale]??labels.ar;
 const base=locale==="ar"?"/career":`/${locale}/career`;
 return <><ApplicationWorkbook locale={locale}/><section className="detail-panel mt-large"><h2>{t[0]}</h2><p>{t[1]}</p><ul>{links.map((url,index)=><li key={url}><a href={url} target="_blank" rel="noopener noreferrer">{t[index+2]} ↗</a></li>)}</ul><Link href={`${base}/supporting-documents`} className="card-action">{t[5]} →</Link></section></>;
}
