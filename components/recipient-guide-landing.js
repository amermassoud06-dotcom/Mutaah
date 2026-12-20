import Link from "next/link";
import { scholarshipProfiles } from "@/lib/data/scholarship-profiles";
import { profileLocales } from "@/lib/data/scholarship-profile-locales";

const text={
 ar:["كيف تتعلّم من أصحاب المنح؟","حالات تعليمية من ملفات عامة، مرتبة حسب المنحة.","هذه ملخّصات لملفات منشورة، وليست نسخًا من السير الذاتية أو خطابات الطلب، ولا تفسّر قرار لجنة الاختيار. راجع شروط الدورة الحالية لمعرفة الأهلية.","ما تستفيد منه","المصدر الأصلي (بالإنجليزية)","افتح أدوات التقديم"],
 en:["Learn from scholarship recipients","Case studies based on public profiles, grouped by award.","These published-profile summaries are not CVs or application letters and do not explain any selection decision. Consult the current call for eligibility.","What to take from it","Original source (English)","Open the application tools"],
 fr:["S’inspirer des parcours de boursiers","Cas pratiques fondés sur des profils publics, classés par bourse.","Ces résumés de profils publics ne sont ni des CV ni des lettres de candidature et n’expliquent aucune décision de sélection. Consultez l’appel actuel pour connaître les critères.","Ce que vous pouvez en retenir","Source d’origine (en anglais)","Ouvrir les outils de candidature"],
};

export function recipientLandingTitle(locale) {return (text[locale]??text.ar)[0];}
export default function RecipientGuideLanding({locale="ar"}={}) {
  const [title,intro,notice,lessonLabel,source,back]=text[locale]??text.ar;
  const groups=Object.entries(scholarshipProfiles);
  const total=groups.reduce((sum,[,items])=>sum+items.length,0);
  const base=locale==="ar"?"/career":`/${locale}/career`;
  return <article className="section container" lang={locale} dir={locale==="ar"?"rtl":"ltr"}>
    <h1>{title}</h1><p>{new Intl.NumberFormat(locale).format(total)} · {intro}</p>
    <p className="detail-panel">{notice}</p>
    <div className="guide-stack">{groups.map(([scheme,items])=><details className="detail-panel guide-fold" key={scheme}>
      <summary><bdi>{scheme}</bdi> · {new Intl.NumberFormat(locale).format(items.length)}</summary>
      <div className="profile-examples">{items.map(([name,fact,lesson,url],index)=>{
        const translated=profileLocales[scheme][index];
        const offset=locale==="fr"?2:0;
        return <section key={name}><h3><bdi>{name}</bdi></h3><p>{locale==="ar"?fact:translated[offset]}</p><p><strong>{lessonLabel}:</strong> {locale==="ar"?lesson:translated[offset+1]}</p><a href={url} target="_blank" rel="noopener noreferrer">{source} ↗</a></section>;
      })}</div>
    </details>)}</div>
    <div className="mt-large" id="motivation-letters"><Link href={`${base}#application-workbook`} className="button button-primary">{back} →</Link></div>
  </article>;
}
