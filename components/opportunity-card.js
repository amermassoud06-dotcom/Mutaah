import Link from "next/link";
import OpportunityActions from "@/components/opportunity-actions";

function formatDate(value) {
  if (!value) return "غير محدد في السجل";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "غير محدد في السجل";
  return new Intl.DateTimeFormat("ar-LY", { dateStyle: "medium", timeZone: "Africa/Tripoli" }).format(date);
}
function typeLabel(value) {
  return ({ scholarship: "منحة دراسية", fellowship: "زمالة", summer_program: "برنامج صيفي", volunteering: "تطوع", training: "تدريب", research: "بحث علمي", conference: "مؤتمر" })[value] || value;
}
function libyaLabel(value, legacy) {
  const status = value || (legacy === "nomination" ? "conditional" : legacy === "ineligible" ? "ineligible" : legacy === "open" ? "not_confirmed" : "unverified");
  return ({
    confirmed_eligible: "الليبيون مؤهلون وفق الإعلان",
    conditional: "مؤهلون بشروط ترشيح أو مسار محدد",
    not_confirmed: "لا يوجد استبعاد معلن؛ يلزم التحقق",
    ineligible: "غير مؤهلين وفق شروط الجنسية",
    unverified: "أهلية الليبيين لم تُحسم بعد",
  })[status] || "راجع شروط الأهلية";
}

export default function OpportunityCard({ item }) {
  const expired = item.is_expired === true;
  const eligibility = item.libya_eligibility_status || item.nationality_eligibility_status;
  return <article className={`opportunity-card${expired ? " opportunity-card-expired" : ""}`}>
    {item.image_url ? <div className="opportunity-cover"><img src={item.image_url} alt={item.image_alt || `صورة ${item.title}`} loading="lazy" referrerPolicy="no-referrer" /></div> : <div className="opportunity-cover opportunity-cover-fallback"><span>MUTAAH</span><strong>{typeLabel(item.opportunity_type)}</strong></div>}
    <div className="opportunity-card-top"><span className="mini-tag">{typeLabel(item.opportunity_type)}</span><span className={expired ? "expired-tag" : "verified-tag"}>{expired ? "انتهى التقديم" : "✓ موثقة"}</span></div>
    <h3>{item.title}</h3><p className="resource-provider">{item.organization}</p><p>{item.description}</p>
    {eligibility ? <p className={`eligibility-chip eligibility-${eligibility}`}>أهلية الليبيين: {libyaLabel(item.libya_eligibility_status, item.nationality_eligibility_status)}</p> : null}
    {item.eligibility_note ? <p className="eligibility-note">{item.eligibility_note}</p> : null}
    <div className="opportunity-meta">{item.country ? <span>{item.country}</span> : null}<span>{item.deadline_at ? `${expired ? "انتهى" : "آخر موعد"}: ${formatDate(item.deadline_at)}` : "الموعد غير محدد"}</span></div>
    {expired ? <p className="expired-card-note">انتهت فترة التقديم المسجلة. راجع الجهة المنظمة إذا أعلنت تمديداً رسمياً.</p> : null}
    <Link href={`/opportunities/${item.slug}`} className="card-action">شرح المنحة وطريقة التقديم <span>←</span></Link><OpportunityActions opportunityId={item.id} title={item.title} />
  </article>;
}
