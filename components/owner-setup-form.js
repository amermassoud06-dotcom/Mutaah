"use client";
import { useEffect, useState } from "react";

export default function OwnerSetupForm({ ownerEmail, activationToken }) {
  const [form, setForm] = useState({ fullName: "", password: "", confirmPassword: "", acceptedPolicies: false });
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  const [created, setCreated] = useState(false);
  const update = (key, value) => setForm((current) => ({ ...current, [key]: value }));

  useEffect(() => {
    window.history.replaceState({}, "", "/owner-setup");
  }, []);

  const submit = async (event) => {
    event.preventDefault();
    setMessage("");
    if (form.password !== form.confirmPassword) return setMessage("كلمتا المرور غير متطابقتين.");
    if (form.password.length < 14) return setMessage("استخدم كلمة مرور من 14 حرفاً على الأقل.");
    if (!form.acceptedPolicies) return setMessage("يرجى الموافقة على إشعار الخصوصية وشروط الاستخدام.");

    setBusy(true);
    try {
      const response = await fetch("/api/admin/owner-setup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: ownerEmail,
          fullName: form.fullName,
          password: form.password,
          activationToken,
          acceptedPolicies: form.acceptedPolicies
        })
      });
      const body = await response.json().catch(() => ({}));
      if (!response.ok) {
        setMessage(body.message || "تعذر إنشاء حساب المالك.");
        return;
      }
      setCreated(true);
      setMessage(body.message || "تم إنشاء حساب المالك بنجاح.");
      setForm((current) => ({ ...current, password: "", confirmPassword: "" }));
    } catch {
      setMessage("تعذر الاتصال بخدمة التهيئة. حاول مرة أخرى.");
    } finally {
      setBusy(false);
    }
  };

  if (created) return <div className="account-auth-card">
    <span className="cv-kicker">MUTAAH ADMIN</span>
    <h2>حسابك الإداري جاهز</h2>
    <p>{message}</p>
    <p>أصبح بريدك هو حساب المالك الرئيسي، مع صلاحية المدير الأعلى لإدارة المستخدمين والفرص والمحتوى وإعدادات المنصة.</p>
    <a className="button button-primary button-full" href="/account">تسجيل الدخول إلى حسابي</a>
    <p className="account-privacy-note">بعد تسجيل الدخول، افتح لوحة الإدارة من صفحة <a href="/admin">الإدارة</a>.</p>
  </div>;

  return <form className="account-auth-card account-form" onSubmit={submit}>
    <span className="cv-kicker">MUTAAH ADMIN</span>
    <h2>إنشاء حساب المالك الرئيسي</h2>
    <p>هذا الرابط مخصص لبريد المالك المسجل ويُستخدم مرة واحدة فقط.</p>
    <label>بريد الحساب الرئيسي<input type="email" value={ownerEmail} readOnly /></label>
    <label>الاسم الكامل<input type="text" autoComplete="name" required maxLength={160} value={form.fullName} onChange={(e) => update("fullName", e.target.value)} /></label>
    <label>كلمة المرور<input type="password" required minLength={14} autoComplete="new-password" value={form.password} onChange={(e) => update("password", e.target.value)} /><small>استخدم 14 حرفاً على الأقل، ويفضل عبارة مرور فريدة.</small></label>
    <label>تأكيد كلمة المرور<input type="password" required minLength={14} autoComplete="new-password" value={form.confirmPassword} onChange={(e) => update("confirmPassword", e.target.value)} /></label>
    <label className="owner-policy-check"><input type="checkbox" checked={form.acceptedPolicies} onChange={(e) => update("acceptedPolicies", e.target.checked)} /> أوافق على إشعار الخصوصية وشروط استخدام المنصة.</label>
    {message ? <div className="account-message warning" role="alert">{message}</div> : null}
    <button className="button button-primary button-full" type="submit" disabled={busy}>{busy ? "جارٍ إنشاء حساب المالك..." : "إنشاء حساب المالك الرئيسي"}</button>
  </form>;
}
