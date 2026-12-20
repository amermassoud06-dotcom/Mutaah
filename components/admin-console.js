"use client";
import { useEffect, useState } from "react";

const empty = {
  title: "", organization: "", opportunityType: "scholarship", geographicScope: "international", country: "", city: "", eventDates: "", venue: "", studyLevel: "", fieldOfStudy: "",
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
    geographicScope: item.geographic_scope || "international", country: item.country || "", city: item.city || "", eventDates: d.event_dates || "", venue: d.venue || "", studyLevel: item.study_level || "", fieldOfStudy: item.field_of_study || "",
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
    deadlineAt: toTripoliIso(form.deadlineAt),
    deadlineTimezone: "Africa/Tripoli",
    detailContent: {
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
      setMessage(editId ? "حُفظت التعديلات. أُعيدت الفرصة للمراجعة ويجب التحقق منها ثم نشرها." : "حُفظت الفرصة كمسودة. تحقّق من مصادرها قبل النشر.");
      await load();
    } catch { setMessage("تعذر حفظ بيانات الفرصة."); }
    finally { setBusy(false); }
  };

  const edit = (item) => {
    setForm(detailToForm(item)); setEditId(item.id); setMessage(`تعديل: ${item.title}`);
    if (typeof window !== "undefined") window.scrollTo({ top: 0, behavior: "smooth" });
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
    setBusy(true); setMessage("جارٍ تنفيذ الإجراء…");
    try {
      const response = await fetch(`/api/admin/opportunities/${id}`, { method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ action: name }) });
      const body = await response.json().catch(() => ({}));
      if (!response.ok) { setMessage(body.message || "تعذر تنفيذ الإجراء."); return; }
      setMessage(`تم تحديث الحالة: ${body.item.publication_status} / ${body.item.verification_status}.`); await load();
    } catch { setMessage("تعذر تحديث حالة الفرصة."); }
    finally { setBusy(false); }
  };

  if (!user) return <div className="admin-gate"><h2>تسجيل الدخول مطلوب</h2><p>لوحة إدارة الفرص مخصصة لحسابات MUTAAH المخوّلة.</p><a className="button button-primary" href="/account">الانتقال إلى حساب متاح</a></div>;
  if (needsSetup) return <div className="admin-gate"><h2>هذا الحساب لا يملك صلاحية النشر</h2><p>سجّل الدخول بحساب مالك MUTAAH أو بحساب مدير مُخوّل.</p><a className="button button-outline" href="/account">العودة إلى الحساب</a></div>;

  return <div className="admin-console">
    <div className="admin-heading"><div><span className="admin-kicker">MUTAAH ADMINISTRATION</span><h2>إدارة ركن الفرص</h2><p>أضف الفرصة واشرحها بالتفصيل، ثم راجع مصدرها وأهلية المتقدمين من ليبيا قبل النشر. أي تعديل على فرصة منشورة يعيدها تلقائياً إلى المراجعة.</p></div><span className="admin-user">{user.full_name || user.email}</span></div>
    <div className="admin-columns">
      <section className="detail-panel">
        <h2>{editId ? "تعديل فرصة موجودة" : "إضافة فرصة جديدة"}</h2>
        <form onSubmit={save} className="admin-form">
          <label>اسم المنحة أو البرنامج<input required value={form.title} onChange={(e) => setField("title", e.target.value)}/></label>
          <label>الجهة المنظمة<input required value={form.organization} onChange={(e) => setField("organization", e.target.value)}/></label>
          <div className="admin-form-row">
            <label>نوع الفرصة<select value={form.opportunityType} onChange={(e) => setField("opportunityType", e.target.value)}><option value="scholarship">منحة دراسية</option><option value="fellowship">زمالة</option><option value="summer_program">برنامج صيفي</option><option value="training">تدريب</option><option value="volunteering">تطوع</option><option value="research">بحث علمي</option><option value="competition">مسابقة</option><option value="conference">مؤتمر</option></select></label>
            <label>النطاق<select value={form.geographicScope} onChange={(e) => setField("geographicScope", e.target.value)}><option value="international">دولي</option><option value="local">داخل ليبيا</option><option value="remote">عن بُعد</option></select></label>
          </div>
          <div className="admin-form-row"><label>الدولة<input value={form.country} onChange={(e) => setField("country", e.target.value)}/></label><label>المستوى الدراسي<input value={form.studyLevel} onChange={(e) => setField("studyLevel", e.target.value)}/></label></div>
          {form.opportunityType === "conference" ? <div className="admin-form-row">
            <label>المدينة<input value={form.city} onChange={(e) => setField("city", e.target.value)}/></label>
            <label>تاريخ المؤتمر<input placeholder="مثلاً: 12–14 مايو 2027" value={form.eventDates} onChange={(e) => setField("eventDates", e.target.value)}/></label>
            <label>المكان أو منصة الانعقاد<input value={form.venue} onChange={(e) => setField("venue", e.target.value)}/></label>
          </div> : null}
          <label>التخصصات أو المجالات<input value={form.fieldOfStudy} onChange={(e) => setField("fieldOfStudy", e.target.value)}/></label>
          <label>رابط الإعلان الرسمي<input type="url" required placeholder="https://…" value={form.officialAnnouncementUrl} onChange={(e) => setField("officialAnnouncementUrl", e.target.value)}/></label>
          <label>رابط التقديم المباشر<input type="url" placeholder="https://…" value={form.applicationUrl} onChange={(e) => setField("applicationUrl", e.target.value)}/></label>
          <label>رفع صورة الغلاف من الهاتف<input type="file" accept="image/*" onChange={uploadCover} disabled={imageBusy}/><small>{imageBusy ? "جارٍ الرفع…" : "يمكنك أيضاً إدخال رابط صورة في الحقل التالي."}</small></label>
          <label>رابط صورة الغلاف<input type="url" placeholder="https://…" value={form.imageUrl} onChange={(e) => setField("imageUrl", e.target.value)}/></label>
          {form.imageUrl ? <div className="opportunity-admin-image-preview"><img src={form.imageUrl} alt={form.imageAlt || "معاينة صورة الفرصة"}/></div> : null}
          <label>وصف بديل للصورة<input value={form.imageAlt} onChange={(e) => setField("imageAlt", e.target.value)}/></label>
          <label>مصدر الصورة أو حقوق استخدامها<input value={form.imageCredit} onChange={(e) => setField("imageCredit", e.target.value)}/></label>
          <label>آخر موعد للتقديم (بتوقيت ليبيا)<input type="datetime-local" value={form.deadlineAt} onChange={(e) => setField("deadlineAt", e.target.value)}/></label>
          <label>ملاحظة حول الموعد النهائي<textarea rows={2} value={form.deadlineNote} onChange={(e) => setField("deadlineNote", e.target.value)} placeholder="مثلاً: هذا موعد الجامعة لإرسال الترشيحات، وقد يكون للطالب موعد داخلي أسبق."/></label>
          <label>ملخص التمويل<textarea rows={3} value={form.fundingSummary} onChange={(e) => setField("fundingSummary", e.target.value)}/></label>
          <label>ملخص شروط القبول<textarea rows={3} value={form.eligibilitySummary} onChange={(e) => setField("eligibilitySummary", e.target.value)}/></label>
          <label>تقييم أهلية المتقدمين من ليبيا<select value={form.libyaEligibilityStatus} onChange={(e) => setField("libyaEligibilityStatus", e.target.value)}><option value="confirmed_eligible">مؤهلون وفق الإعلان الرسمي</option><option value="conditional">مؤهلون بشروط ترشيح أو مسار محدد</option><option value="not_confirmed">لا يوجد استبعاد معلن لكن لم نتأكد صراحةً</option><option value="ineligible">غير مؤهلين وفق شرط الجنسية</option><option value="unverified">لم تتم مراجعة الأهلية بعد</option></select></label>
          <label>الدليل على أهلية الليبيين<textarea rows={3} value={form.libyaEligibilityBasis} onChange={(e) => setField("libyaEligibilityBasis", e.target.value)} placeholder="اذكر نص الإعلان أو قائمة الدول أو مسار الترشيح، ولا تستنتج الأهلية دون دليل."/></label>
          <label>ملاحظة الأهلية المختصرة<textarea rows={2} value={form.eligibilityNote} onChange={(e) => setField("eligibilityNote", e.target.value)}/></label>
          <label>وصف مختصر يظهر في بطاقة الفرصة<textarea required rows={3} value={form.description} onChange={(e) => setField("description", e.target.value)}/></label>
          <div className="admin-form-section"><h3>الشرح التفصيلي للفرصة</h3><p>هذه الأقسام تظهر في صفحة مستقلة لكل فرصة، مع رابط الإعلان الرسمي. استخدم معلومات مؤكدة من الجهة المنظمة.</p></div>
          <label>نبذة موسعة عن البرنامج<textarea rows={5} value={form.overview} onChange={(e) => setField("overview", e.target.value)}/></label>
          <label>التمويل والمزايا (ميزة واحدة في كل سطر)<textarea rows={4} value={form.benefitsText} onChange={(e) => setField("benefitsText", e.target.value)} placeholder="الرسوم الدراسية كاملة\nمخصص شهري\nالتأمين الصحي"/></label>
          <label>شروط الأهلية (شرط واحد في كل سطر)<textarea rows={5} value={form.eligibilityCriteriaText} onChange={(e) => setField("eligibilityCriteriaText", e.target.value)} placeholder="المؤهل الأكاديمي المطلوب\nمتطلبات اللغة\nالعمر أو الخبرة إن وجدت"/></label>
          <label>طريقة التقديم خطوة بخطوة (خطوة في كل سطر)<textarea rows={6} value={form.applicationStepsText} onChange={(e) => setField("applicationStepsText", e.target.value)} placeholder="افحص شروط البرنامج والتخصصات\nجهّز المستندات المطلوبة\nأنشئ حساباً في بوابة التقديم\nأرسل الطلب قبل الموعد النهائي"/></label>
          <label>المستندات المطلوبة (مستند في كل سطر)<textarea rows={5} value={form.documentsText} onChange={(e) => setField("documentsText", e.target.value)} placeholder="جواز سفر ساري\nالشهادة وكشف الدرجات\nالسيرة الذاتية\nإثبات اللغة"/></label>
          <label>الأسئلة الشائعة (كل سطر: السؤال | الإجابة)<textarea rows={5} value={form.faqsText} onChange={(e) => setField("faqsText", e.target.value)} placeholder="هل يمكن لليبيين التقديم؟ | نعم، وفق الشروط الموضحة أعلاه.\nهل التمويل كامل؟ | راجع تفاصيل التمويل لكل بند."/></label>
          <div className="admin-form-actions"><button className="button button-primary" disabled={busy || imageBusy}>{editId ? "حفظ التعديلات وإعادة المراجعة" : "حفظ كمسودة"}</button>{editId ? <button type="button" className="button button-outline" disabled={busy} onClick={resetForm}>إلغاء التعديل</button> : null}</div>
        </form>
      </section>
      <section className="detail-panel">
        <div className="admin-list-heading"><h2>سجل الفرص</h2><span>{items.length} سجلاً</span></div>
        {items.length ? <div className="admin-opportunity-list">{items.map((item) => <article key={item.id} className="admin-opportunity-row">
          <div><strong>{item.title}</strong><span>{item.organization}</span><small>{item.publication_status} · {item.verification_status} · {item.deadline_at ? new Date(item.deadline_at).toLocaleString() : "لا يوجد موعد مسجل"}</small><a href={item.official_announcement_url} target="_blank" rel="noopener noreferrer">الإعلان الرسمي ↗</a></div>
          <div className="admin-actions"><button type="button" disabled={busy} onClick={() => edit(item)}>تعديل</button>{item.verification_status !== "verified" ? <button type="button" disabled={busy} onClick={() => action(item.id,"verify")}>تحقق من المصدر</button> : null}{item.publication_status !== "published" && item.verification_status === "verified" ? <button type="button" disabled={busy} onClick={() => action(item.id,"publish")}>نشر</button> : null}{item.publication_status === "published" ? <button type="button" disabled={busy} onClick={() => action(item.id,"close")}>إغلاق</button> : null}{item.publication_status !== "archived" ? <button type="button" disabled={busy} onClick={() => action(item.id,"archive")}>أرشفة</button> : null}</div>
        </article>)}</div> : <p>لا توجد سجلات فرص حتى الآن. أضف فرصة كمسودة، ثم تحقق من مصدرها قبل النشر.</p>}
      </section>
    </div>
    {message ? <p className="admin-message" role="status">{message}</p> : null}
  </div>;
}
