"use client";
import {isPublicLibyaEligible} from "@/lib/public-eligibility";
import { isValidOpportunityCover } from "@/lib/opportunity-cover";
import {studyLevels,studyLevelKey} from "@/lib/study-levels";
import { destinations, destinationKey, destinationLabel } from "@/lib/destination-groups";
import { useEffect, useState } from "react";

const statusLabels = { draft: "مسودة", in_review: "قيد المراجعة", published: "منشورة", closed: "مغلقة", archived: "في السلة" };
const adminFilters = [["all","الكل"],["draft","مسودات"],["in_review","المراجعة"],["published","منشورة"],["closed","مغلقة"],["archived","سلة المحذوفات"]];
const adminDeadline = new Intl.DateTimeFormat("ar-LY", {dateStyle:"medium",timeStyle:"short",timeZone:"Africa/Tripoli"});
const eligibilityLabels = { confirmed_eligible:"أهلية الليبيين مؤكدة", conditional:"أهلية مشروطة", not_confirmed:"الأهلية غير مؤكدة", ineligible:"الليبيون غير مؤهلين", unverified:"الأهلية لم تُراجع" };

const empty = {
  title: "", organization: "", opportunityType: "scholarship", geographicScope: "", destinationGroup: "", country: "", city: "", eventDates: "", venue: "", studyLevel: "", educationLevel: "", fieldOfStudy: "",
  officialAnnouncementUrl: "", applicationUrl: "", deadlineAt: "", deadlineTimezone: "Africa/Tripoli", deadlineNote: "",
  fundingSummary: "", eligibilitySummary: "", eligibilityNote: "", libyaEligibilityStatus: "unverified", libyaEligibilityBasis: "",
  imageUrl: "", imageAlt: "", imageCredit: "", description: "", overview: "", benefitsText: "", eligibilityCriteriaText: "",
  applicationStepsText: "", documentsText: "", faqsText: "",
};

function lines(value) {
  return String(value || "").split("\n").map((line) => line.trim()).filter(Boolean).slice(0, 40);
}
function faqLines(value) {
  return lines(value).map((line) => {
    const splitAt = line.indexOf("|");
    if (splitAt < 1) return null;
    const question = line.slice(0, splitAt).trim();
    const answer = line.slice(splitAt + 1).trim();
    return question && answer ? { question, answer } : null;
  }).filter(Boolean);
}
function toTripoliInput(value) {
  if (!value) return "";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "";
  const parts = new Intl.DateTimeFormat("en-GB", { timeZone: "Africa/Tripoli", year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit", hourCycle: "h23" }).formatToParts(date);
  const p = Object.fromEntries(parts.map((part) => [part.type, part.value]));
  return `${p.year}-${p.month}-${p.day}T${p.hour}:${p.minute}`;
}
function toTripoliIso(value) {
  return value ? new Date(`${value}:00+02:00`).toISOString() : null;
}
function detailToForm(item) {
  const d = item.detail_content || {};
  const asText = (value) => Array.isArray(value) ? value.map((entry) => typeof entry === "string" ? entry : entry?.title || entry?.name || "").filter(Boolean).join("\n") : "";
  const faqs = Array.isArray(d.faqs) ? d.faqs.map((faq) => `${faq.question || ""} | ${faq.answer || ""}`).join("\n") : "";
  return {
    ...empty,
    title: item.title || "", organization: item.organization || "", opportunityType: item.opportunity_type || "scholarship",
    geographicScope: item.geographic_scope || "", destinationGroup: destinationKey(d.destination_group), country: item.country || "", city: item.city || "", eventDates: d.event_dates || "", venue: d.venue || "", studyLevel: item.study_level || "", educationLevel: studyLevelKey(d.education_level), fieldOfStudy: item.field_of_study || "",
    officialAnnouncementUrl: item.official_announcement_url || "", applicationUrl: item.application_url || "", deadlineAt: toTripoliInput(item.deadline_at),
    deadlineTimezone: item.deadline_timezone || "Africa/Tripoli", deadlineNote: item.deadline_note || "", fundingSummary: item.funding_summary || "",
    eligibilitySummary: item.eligibility_summary || "", eligibilityNote: item.eligibility_note || "", libyaEligibilityStatus: item.libya_eligibility_status || "unverified",
    libyaEligibilityBasis: item.libya_eligibility_basis || "", imageUrl: item.image_url || "", imageAlt: item.image_alt || "", imageCredit: item.image_credit || "",
    description: item.description || "", overview: d.overview || "", benefitsText: asText(d.benefits), eligibilityCriteriaText: asText(d.eligibility),
    applicationStepsText: asText(d.application_steps), documentsText: asText(d.documents), faqsText: faqs,
  };
}
function buildPayload(form) {
  const official = form.officialAnnouncementUrl.trim();
  const application = form.applicationUrl.trim();
  const sources = [
    official ? { label: "الإعلان الرسمي", url: official, type: "official_announcement" } : null,
    application ? { label: "بوابة التقديم", url: application, type: "application_portal" } : null,
  ].filter(Boolean);
  return {
    ...form,
    country: form.country.trim() || (form.geographicScope === "international" && form.destinationGroup !== "other" ? destinationLabel(form.destinationGroup) : ""),
    deadlineAt: toTripoliIso(form.deadlineAt),
    deadlineTimezone: "Africa/Tripoli",
    detailContent: {
      education_level: studyLevelKey(form.educationLevel),
      destination_group: form.geographicScope === "international" ? destinationKey(form.destinationGroup) : "",
      overview: form.overview,
      event_dates: form.opportunityType === "conference" ? form.eventDates : "",
      venue: form.opportunityType === "conference" ? form.venue : "",
      benefits: lines(form.benefitsText),
      eligibility: lines(form.eligibilityCriteriaText),
      application_steps: lines(form.applicationStepsText),
      documents: lines(form.documentsText),
      faqs: faqLines(form.faqsText),
      sources,
    },
  };
}

async function prepareCover(file) {
  const limit = 4 * 1024 * 1024;
  if (file.size <= limit && ["image/jpeg", "image/png", "image/webp", "image/avif"].includes(file.type)) return file;
  const url = URL.createObjectURL(file);
  try {
    const image = new Image();
    image.src = url;
    await image.decode();
    const scale = Math.min(1, 1920 / Math.max(image.naturalWidth, image.naturalHeight));
    const canvas = document.createElement("canvas");
    canvas.width = Math.max(1, Math.round(image.naturalWidth * scale));
    canvas.height = Math.max(1, Math.round(image.naturalHeight * scale));
    const context = canvas.getContext("2d");
    if (!context) throw new Error("COVER_DECODE");
    context.fillStyle = "#fff";
    context.fillRect(0, 0, canvas.width, canvas.height);
    context.drawImage(image, 0, 0, canvas.width, canvas.height);
    const blob = await new Promise((resolve) => canvas.toBlob(resolve, "image/jpeg", 0.83));
    if (!blob || blob.size > limit) throw new Error("COVER_DECODE");
    return new File([blob], file.name.replace(/\.[^.]+$/, "") + ".jpg", { type: "image/jpeg" });
  } catch {
    throw new Error("COVER_DECODE");
  } finally {
    URL.revokeObjectURL(url);
  }
}

export default function AdminConsole() {
  const [user, setUser] = useState(null);
  const [items, setItems] = useState([]);
  const [form, setForm] = useState(empty);
  const [editId, setEditId] = useState(null);
  const [setup, setSetup] = useState({ email: "", secret: "" });
  const [needsSetup, setNeedsSetup] = useState(false);
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);
  const [imageBusy, setImageBusy] = useState(false);
  const [filter, setFilter] = useState("all");
  const [listQuery, setListQuery] = useState("");
  const [nextItem, setNextItem] = useState(null);
  const query = listQuery.trim().toLocaleLowerCase();
  const counts = items.reduce((sum, item) => ({...sum, [item.publication_status]:(sum[item.publication_status] || 0) + 1}), {all:items.filter(item => item.publication_status !== "archived").length});
  const visible = items.filter(item => (filter === "all" ? item.publication_status !== "archived" : item.publication_status === filter) &&
    (!query || [item.title,item.organization,item.country].some(value => String(value || "").toLocaleLowerCase().includes(query))));

  const load = async () => {
    const me = await fetch("/api/auth/me", { cache: "no-store" });
    if (!me.ok) { setUser(null); return; }
    const result = await me.json(); setUser(result.user);
    const response = await fetch("/api/admin/opportunities", { cache: "no-store" });
    const body = await response.json().catch(() => ({}));
    if (response.status === 403) { setNeedsSetup(true); return; }
    if (!response.ok) { setMessage(body.message || "تعذر تحميل مساحة الإدارة."); return; }
    setNeedsSetup(false); setItems(body.items || []);
  };
  useEffect(() => { load().catch(() => setMessage("خدمة الإدارة غير متاحة حالياً.")); }, []);

  const setField = (key, value) => setForm((current) => ({ ...current, [key]: value }));
  const resetForm = () => { setForm(empty); setEditId(null); };

  const bootstrap = async (event) => {
    event.preventDefault(); setBusy(true); setMessage("جارٍ تعيين المدير الأعلى…");
    try {
      const response = await fetch("/api/admin/bootstrap", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(setup) });
      const body = await response.json().catch(() => ({}));
      setMessage(body.message || "تعذر إعداد صلاحية المدير.");
      if (response.ok) { setSetup({ email: "", secret: "" }); await load(); }
    } catch { setMessage("تعذر إكمال إعداد المدير."); }
    finally { setBusy(false); }
  };

  const save = async (event) => {
    event.preventDefault(); setBusy(true); setMessage(editId ? "جارٍ حفظ التعديلات وإعادتها للمراجعة…" : "جارٍ حفظ الفرصة كمسودة…");
    try {
      const payload = buildPayload(form);
      const response = await fetch(editId ? `/api/admin/opportunities/${editId}` : "/api/admin/opportunities", {
        method: editId ? "PATCH" : "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload),
      });
      const body = await response.json().catch(() => ({}));
      if (!response.ok) { setMessage(body.message || "تعذر حفظ الفرصة."); return; }
      resetForm();
      setNextItem({ ...body.item, official_announcement_url: payload.officialAnnouncementUrl, image_url: payload.imageUrl });
      setMessage(editId ? "حُفظت التعديلات. راجع المصدر مجدداً قبل إعادة النشر." : "حُفظت الفرصة كاملة كمسودة خاصة. لم تُنشر بعد.");
      requestAnimationFrame(() => document.getElementById("admin-next-step")?.focus());
      await load();
    } catch { setMessage("تعذر حفظ بيانات الفرصة."); }
    finally { setBusy(false); }
  };

  const edit = (item, focusCover=false) => {
    setForm(detailToForm(item)); setEditId(item.id); setMessage(`تعديل: ${item.title}`);
    requestAnimationFrame(() => {
      document.getElementById("opportunity-editor")?.scrollIntoView({block:"start"});
      if (focusCover) { const section = document.getElementById("admin-cover-section"); if (section) section.open = true; document.getElementById("admin-cover-input")?.focus(); }
      else document.getElementById("admin-opportunity-title")?.focus({preventScroll:true});
    });
  };

  const uploadCover = async (event) => {
    const file = event.target.files?.[0];
    if (!file) return;
    const input = event.currentTarget;
    setImageBusy(true); setMessage("جارٍ رفع صورة الغلاف…");
    try {
      const payload = new FormData(); payload.append("file", await prepareCover(file));
      const response = await fetch("/api/admin/opportunities/image", { method: "POST", body: payload });
      const body = await response.json().catch(() => ({}));
      if (!response.ok) { setMessage(body.message || "فشل رفع الصورة."); return; }
      setForm((current) => ({ ...current, imageUrl: body.url, imageAlt: current.imageAlt || file.name.replace(/\.[^.]+$/, "") }));
      setMessage("تم رفع الصورة. ستُربط بالفرصة عند حفظها.");
    } catch (error) { setMessage(error?.message === "COVER_DECODE" ? "تعذر فتح الصورة. جرّب حفظها بصيغة JPG أو PNG ثم أعد الرفع." : "تعذر رفع الصورة. جرّب مرة أخرى أو استخدم رابط صورة."); }
    finally { setImageBusy(false); input.value = ""; }
  };

  const action = async (id, name) => {
    if (name === "verify" && !window.confirm("هل راجعت الإعلان الرسمي والموعد وشروط الأهلية؟ اختر موافق فقط بعد إتمام المراجعة.")) return;
    if (name === "archive" && !window.confirm("نقل هذه الفرصة إلى السلة وإخفاؤها عن الزوار؟ يمكنك استعادتها كمسودة.")) return;
    if (name === "close" && !window.confirm("إغلاق التقديم على هذه الفرصة؟")) return;
    setBusy(true); setMessage("جارٍ تنفيذ الإجراء…");
    try {
      const response = await fetch(`/api/admin/opportunities/${id}`, { method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ action: name }) });
      const body = await response.json().catch(() => ({}));
      if (!response.ok) { setMessage(body.message || "تعذر تنفيذ الإجراء."); return; }
      if (name === "verify" || name === "publish") {
        const current = items.find(item => item.id === id) || (nextItem?.id === id ? nextItem : null);
        setNextItem({ ...current, ...body.item });
        setMessage(name === "verify" ? "سُجّلت مراجعة المصدر. لم تُنشر الفرصة بعد." : "نُشرت الفرصة وهي متاحة للزوار.");
        requestAnimationFrame(() => document.getElementById("admin-next-step")?.focus());
      } else {
        setNextItem(current => current?.id === id ? null : current);
        if (name === "archive" && editId === id) resetForm();
        if (name === "restore") {setFilter("draft");setMessage("استُعيدت الفرصة كمسودة خاصة. لم تُنشر.");}
        else if (name === "archive") setMessage("نُقلت الفرصة إلى السلة وأُخفيت عن الزوار.");
        else setMessage(`تم تحديث الحالة: ${statusLabels[body.item.publication_status] || body.item.publication_status}.`);
      }
      await load();
    } catch { setMessage("تعذر تحديث حالة الفرصة."); }
    finally { setBusy(false); }
  };

  if (!user) return <div className="admin-gate"><h2>تسجيل الدخول مطلوب</h2><p>لوحة إدارة الفرص مخصصة لحسابات MUTAAH المخوّلة.</p><a className="button button-primary" href="/account">الانتقال إلى حساب متاح</a></div>;
  if (needsSetup) return <div className="admin-gate"><h2>هذا الحساب لا يملك صلاحية النشر</h2><p>سجّل الدخول بحساب مالك MUTAAH أو بحساب مدير مُخوّل.</p><a className="button button-outline" href="/account">العودة إلى الحساب</a></div>;

  return <div className="admin-console">
    <div className="admin-heading"><div><span className="admin-kicker">MUTAAH ADMINISTRATION</span><h2>إدارة ركن الفرص</h2><p>ابدأ بالأساسيات. يمكنك حفظ المسودة من دون صورة. أضف غلافًا وراجع المصدر قبل النشر. تعديل فرصة منشورة يعيدها إلى المراجعة.</p></div><span className="admin-user">{user.full_name || user.email}</span></div>
    <div className="admin-console-shortcuts"><a className="button button-outline" href="#opportunity-editor">محرر الفرصة</a><a className="button button-outline" href="#opportunity-records">سجل الفرص ({items.length})</a></div>
    {message ? <p className="admin-message" role="status">{message}</p> : null}
    {nextItem ? <section className="detail-panel" id="admin-next-step" tabIndex={-1} aria-labelledby="admin-next-step-title">
      <span className="detail-label">الخطوة التالية</span>
      <h2 id="admin-next-step-title">{nextItem.title}</h2>
      {nextItem.publication_status === "published" ? <p>تم النشر. <a className="card-action" href={`/opportunities/${nextItem.slug}`} target="_blank" rel="noopener noreferrer">افتح الصفحة العامة ↗</a></p>
        : nextItem.verification_status === "verified" ? <>
          <p>المصدر مراجع. يمكنك ترك الفرصة خاصة أو نشرها الآن بكل تفاصيلها.</p>
          {nextItem.libya_eligibility_status&&!isPublicLibyaEligible(nextItem) ? <p>أكد أهلية الليبيين وأضف الدليل الرسمي قبل النشر.</p> : isValidOpportunityCover(nextItem.image_url) ? <button type="button" className="button button-primary" disabled={busy} onClick={() => action(nextItem.id, "publish")}>نشر للعموم</button> : <><p>أضف صورة غلاف قبل النشر. ستبقى الفرصة خاصة إلى أن تُنشر.</p><button type="button" className="button button-outline" disabled={busy || !items.some(item=>item.id===nextItem.id)} onClick={() => { const item=items.find(item=>item.id===nextItem.id); if (item) edit(item,true); }}>إضافة صورة الغلاف</button></>}
        </> : <>
          <p>المسودة خاصة ومحفوظة. لو تبي تنشرها، راجع الإعلان الرسمي أولاً.</p>
          <div className="admin-form-actions">
            {nextItem.official_announcement_url ? <a className="button button-outline" href={nextItem.official_announcement_url} target="_blank" rel="noopener noreferrer">افتح الإعلان الرسمي ↗</a> : null}
            <button type="button" className="button button-primary" disabled={busy} onClick={() => action(nextItem.id, "verify")}>تحقّقت من المصدر</button>
          </div>
        </>}
    </section> : null}
    <div className="admin-columns">
      <section className="detail-panel admin-editor" id="opportunity-editor">
        <h2>{editId ? "تعديل فرصة موجودة" : "إضافة فرصة جديدة"}</h2>
        <form onSubmit={save} className="admin-form" onInvalidCapture={event => {const panel = event.target.closest("details");if (panel) panel.open = true;}}>
          <p className="admin-form-hint">عبّي الأساسيات فقط. المقال والتفاصيل الإضافية اختيارية. يمكنك حفظ المسودة دون غلاف، لكن لا يمكنك نشرها قبل إضافته.</p>
          <label>اسم المنحة أو البرنامج<input id="admin-opportunity-title" required value={form.title} onChange={(e) => setField("title", e.target.value)}/></label>
          <label>الجهة المنظمة<input required value={form.organization} onChange={(e) => setField("organization", e.target.value)}/></label>
          <div className="admin-form-row">
            <label>نوع الفرصة<select value={form.opportunityType} onChange={(e) => setField("opportunityType", e.target.value)}><option value="scholarship">منحة دراسية</option><option value="fellowship">زمالة</option><option value="summer_program">برنامج صيفي</option><option value="training">تدريب</option><option value="exchange">برنامج تبادل</option><option value="volunteering">تطوع</option><option value="research">بحث علمي</option><option value="competition">مسابقة</option><option value="conference">مؤتمر</option></select></label>
            <label>مكان تنفيذ الفرصة<select required value={form.geographicScope} onChange={(e) => setField("geographicScope", e.target.value)}><option value="" disabled>اختر مكان الفرصة</option><option value="international">خارج ليبيا</option><option value="local">داخل ليبيا</option><option value="remote">عن بُعد</option></select><small>اختر مكان التنفيذ بشكل منفصل عن نوع الفرصة.</small></label>
          </div>
          {form.geographicScope === "international" ? <div className="admin-form-row">
            <label>وجهة الفرصة<select value={form.destinationGroup} onChange={e=>setField("destinationGroup",e.target.value)}><option value="">تحديد تلقائي من اسم الدولة، إن أمكن</option>{destinations.map(([code,label])=><option value={code} key={code}>{label}</option>)}</select></label>
            <label>اسم الدولة أو الدول<input value={form.country} onChange={e=>setField("country",e.target.value)} required={form.destinationGroup==="other"} placeholder="مثلاً: ألمانيا، النمسا"/></label>
          </div> : <label>اسم الدولة (اختياري)<input value={form.country} onChange={e=>setField("country",e.target.value)}/></label>}
          <label>تصنيف المستوى الدراسي<select value={form.educationLevel} onChange={e=>setField("educationLevel",e.target.value)}><option value="">غير محدد أو عدة مستويات (يُقرأ من الوصف القديم)</option>{studyLevels.map(([code,label])=><option value={code} key={code}>{label}</option>)}</select><small>اختياري. يحدد مكان ظهور الفرصة في قائمة المنح حسب المستوى.</small></label>
          <label>رابط الإعلان الرسمي<input type="url" required placeholder="https://…" value={form.officialAnnouncementUrl} onChange={(e) => setField("officialAnnouncementUrl", e.target.value)}/></label>
<label>آخر موعد للتقديم (بتوقيت ليبيا)<input type="datetime-local" value={form.deadlineAt} onChange={(e) => setField("deadlineAt", e.target.value)}/></label>
<label>مقدمة مختصرة للفرصة<textarea required rows={3} value={form.description} onChange={(e) => setField("description", e.target.value)}/></label>
          <details id="admin-cover-section" className="admin-form-fold"><summary>صورة الغلاف والمقال</summary><div className="admin-form-fold-body">
<label>رفع صورة الغلاف من الهاتف<input id="admin-cover-input" type="file" accept="image/*" onChange={uploadCover} disabled={imageBusy}/><small>{imageBusy ? "جارٍ الرفع…" : "يمكنك حفظ المسودة دون صورة، لكن النشر يتطلب غلافًا. ارفع الصورة أو أدخل رابطها أدناه."}</small></label>
<label>رابط صورة الغلاف<input type="url" placeholder="https://…" value={form.imageUrl} onChange={(e) => setField("imageUrl", e.target.value)}/></label>
<label>مصدر الصورة أو حقوق استخدامها<input value={form.imageCredit} onChange={(e) => setField("imageCredit", e.target.value)}/></label>
{form.imageUrl ? <div className="opportunity-admin-image-preview"><img src={form.imageUrl} alt={form.imageAlt || "معاينة صورة الفرصة"}/></div> : null}
          <label>نص المقال<textarea rows={9} value={form.overview} onChange={(e) => setField("overview", e.target.value)} placeholder={"اكتب النص كما تبي القارئ يشوفه. مثلاً:\n\nالتمويل: …\n\nالشروط: …\n\nطريقة التقديم: …"}/><small>اكتب الفقرات في مكان واحد. ما تحتاج تقسّمها إلى حقول كثيرة.</small></label>
<label>رابط التقديم المباشر<input type="url" placeholder="https://…" value={form.applicationUrl} onChange={(e) => setField("applicationUrl", e.target.value)}/></label>
          </div></details>
          <details className="admin-form-fold"><summary>أهلية الليبيين · إذا راجعتها</summary><div className="admin-form-fold-body">
<label>تقييم أهلية المتقدمين من ليبيا<select value={form.libyaEligibilityStatus} onChange={(e) => setField("libyaEligibilityStatus", e.target.value)}><option value="confirmed_eligible">مؤهلون وفق الإعلان الرسمي</option><option value="conditional">مؤهلون بشروط ترشيح أو مسار محدد</option><option value="not_confirmed">لا يوجد استبعاد معلن لكن لم نتأكد صراحةً</option><option value="ineligible">غير مؤهلين وفق شرط الجنسية</option><option value="unverified">لم تتم مراجعة الأهلية بعد</option></select></label>
<label>الدليل على أهلية الليبيين<textarea rows={3} value={form.libyaEligibilityBasis} onChange={(e) => setField("libyaEligibilityBasis", e.target.value)} placeholder="اذكر نص الإعلان أو قائمة الدول أو مسار الترشيح، ولا تستنتج الأهلية دون دليل."/></label>
          </div></details>
          <details className="admin-form-fold"><summary>تفاصيل إضافية · عند الحاجة فقط</summary><div className="admin-form-fold-body">
<label>المستوى الدراسي<input value={form.studyLevel} onChange={(e) => setField("studyLevel", e.target.value)}/></label>
{form.opportunityType === "conference" ? <div className="admin-form-row">
<label>المدينة<input value={form.city} onChange={(e) => setField("city", e.target.value)}/></label>
<label>تاريخ المؤتمر<input placeholder="مثلاً: 12–14 مايو 2027" value={form.eventDates} onChange={(e) => setField("eventDates", e.target.value)}/></label>
<label>المكان أو منصة الانعقاد<input value={form.venue} onChange={(e) => setField("venue", e.target.value)}/></label>
</div> : null}
<label>التخصصات أو المجالات<input value={form.fieldOfStudy} onChange={(e) => setField("fieldOfStudy", e.target.value)}/></label>
<label>ملاحظة حول الموعد النهائي<textarea rows={2} value={form.deadlineNote} onChange={(e) => setField("deadlineNote", e.target.value)} placeholder="مثلاً: هذا موعد الجامعة لإرسال الترشيحات، وقد يكون للطالب موعد داخلي أسبق."/></label>
<label>ملخص التمويل<textarea rows={3} value={form.fundingSummary} onChange={(e) => setField("fundingSummary", e.target.value)}/></label>
<label>ملخص شروط القبول<textarea rows={3} value={form.eligibilitySummary} onChange={(e) => setField("eligibilitySummary", e.target.value)}/></label>
<label>وصف بديل للصورة<input value={form.imageAlt} onChange={(e) => setField("imageAlt", e.target.value)}/></label>
<label>ملاحظة الأهلية المختصرة<textarea rows={2} value={form.eligibilityNote} onChange={(e) => setField("eligibilityNote", e.target.value)}/></label>
<label>التمويل والمزايا (ميزة واحدة في كل سطر)<textarea rows={4} value={form.benefitsText} onChange={(e) => setField("benefitsText", e.target.value)} placeholder="الرسوم الدراسية كاملة\nمخصص شهري\nالتأمين الصحي"/></label>
<label>شروط الأهلية (شرط واحد في كل سطر)<textarea rows={5} value={form.eligibilityCriteriaText} onChange={(e) => setField("eligibilityCriteriaText", e.target.value)} placeholder="المؤهل الأكاديمي المطلوب\nمتطلبات اللغة\nالعمر أو الخبرة إن وجدت"/></label>
<label>طريقة التقديم خطوة بخطوة (خطوة في كل سطر)<textarea rows={6} value={form.applicationStepsText} onChange={(e) => setField("applicationStepsText", e.target.value)} placeholder="افحص شروط البرنامج والتخصصات\nجهّز المستندات المطلوبة\nأنشئ حساباً في بوابة التقديم\nأرسل الطلب قبل الموعد النهائي"/></label>
<label>المستندات المطلوبة (مستند في كل سطر)<textarea rows={5} value={form.documentsText} onChange={(e) => setField("documentsText", e.target.value)} placeholder="جواز سفر ساري\nالشهادة وكشف الدرجات\nالسيرة الذاتية\nإثبات اللغة"/></label>
<label>الأسئلة الشائعة (كل سطر: السؤال | الإجابة)<textarea rows={5} value={form.faqsText} onChange={(e) => setField("faqsText", e.target.value)} placeholder="هل يمكن لليبيين التقديم؟ | نعم، وفق الشروط الموضحة أعلاه.\nهل التمويل كامل؟ | راجع تفاصيل التمويل لكل بند."/></label>
          </div></details>
          <details className="admin-form-fold"><summary>معاينة البطاقة قبل النشر</summary><div className="admin-draft-preview">
            <small>معاينة خاصة • لا تنشر هذه المعاينة أي بيانات</small>
            {form.imageUrl && /^https:\/\//i.test(form.imageUrl) ? <img src={form.imageUrl} alt={form.imageAlt || "معاينة الغلاف"} referrerPolicy="no-referrer"/> : null}
            <strong>{form.title || "عنوان الفرصة"}</strong><span>{form.organization || "الجهة المنظمة"}</span>
            <p>{form.description || "الوصف المختصر سيظهر هنا."}</p>
            <small>{eligibilityLabels[form.libyaEligibilityStatus]} · {form.deadlineAt ? form.deadlineAt.replace("T"," ") + " بتوقيت ليبيا" : "موعد غير محدد"}</small>
          </div></details>
          <div className="admin-form-actions"><button className="button button-primary" disabled={busy || imageBusy}>{editId ? "حفظ التعديلات وإعادة المراجعة" : "حفظ كمسودة"}</button>{editId ? <button type="button" className="button button-outline" disabled={busy} onClick={resetForm}>إلغاء التعديل</button> : null}</div>
        </form>
      </section>
      <section className="detail-panel" id="opportunity-records">
        <div className="admin-list-heading"><h2>سجل الفرص</h2><span>{items.length} سجلاً</span></div>
        <label className="admin-record-search">ابحث في السجل<input type="search" value={listQuery} onChange={event => setListQuery(event.target.value)} placeholder="اسم الفرصة أو الجهة أو الدولة" /></label>
        <div className="filter-pills admin-record-filters" role="group" aria-label="حالة النشر">
          {adminFilters.map(([value,label]) => <button className={`filter-pill ${filter === value ? "active" : ""}`} key={value} type="button" aria-pressed={filter === value} onClick={() => setFilter(value)}>{label} · {counts[value] || 0}</button>)}
        </div>
        <p className="admin-form-hint" aria-live="polite">{visible.length} نتيجة</p>
        {visible.length ? <div className="admin-opportunity-list">{visible.map((item) => <article key={item.id} className="admin-opportunity-row">
          <div><strong>{item.title}</strong><span>{item.organization}</span>{item.publication_status==="published"&&!isPublicLibyaEligible(item)?<small>مخفية عن الزوار: أهلية الليبيين غير مؤكدة</small>:null}<small>{statusLabels[item.publication_status] || item.publication_status} · {item.verification_status === "verified" ? "تم التحقق" : "تحتاج تحققاً"} · {item.deadline_at ? adminDeadline.format(new Date(item.deadline_at)) + " بتوقيت ليبيا" : "لا يوجد موعد مسجل"}</small><a href={item.official_announcement_url} target="_blank" rel="noopener noreferrer">الإعلان الرسمي ↗</a>{item.publication_status === "published" && item.slug && isPublicLibyaEligible(item) ? <a href={`/opportunities/${item.slug}`} target="_blank" rel="noopener noreferrer">الصفحة المنشورة ↗</a> : null}</div>
          <div className="admin-actions">{item.publication_status === "archived" ? <button type="button" disabled={busy} onClick={() => action(item.id,"restore")}>استعادة كمسودة</button> : <>
            <button type="button" disabled={busy} onClick={() => edit(item)}>تعديل</button>
            {item.verification_status !== "verified" ? <button type="button" disabled={busy} onClick={() => action(item.id,"verify")}>تحقق من المصدر</button> : null}
            {item.publication_status !== "published" && item.verification_status === "verified" ? !isPublicLibyaEligible(item) ? <button type="button" disabled={busy} onClick={() => edit(item)}>راجع أهلية الليبيين</button> : isValidOpportunityCover(item.image_url) ? <button type="button" disabled={busy} onClick={() => action(item.id,"publish")}>نشر</button> : <button type="button" disabled={busy} onClick={() => edit(item,true)}>أضف غلافًا للنشر</button> : null}
            {item.publication_status === "published" ? <button type="button" disabled={busy} onClick={() => action(item.id,"close")}>إغلاق</button> : null}
            <button type="button" disabled={busy} onClick={() => action(item.id,"archive")}>نقل إلى السلة</button>
          </>}</div>
        </article>)}</div> : <p>{items.length ? "لا توجد فرص تطابق البحث أو الحالة المختارة." : "ابدأ بإضافة فرصة كمسودة، ثم تحقّق من مصدرها قبل النشر."}</p>}
      </section>
    </div>
  </div>;
}
