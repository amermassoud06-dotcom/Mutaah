"use client";
import { useEffect, useState } from "react";

export default function AccountPortal() {
  const [mode, setMode] = useState("login");
  const [form, setForm] = useState({ fullName: "", email: "", password: "" });
  const [user, setUser] = useState(null);
  const [data, setData] = useState({ saved: [], applications: [] });
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);
  const [verified, setVerified] = useState("");
  const [acceptedPolicies, setAcceptedPolicies] = useState(false);

  const loadAccount = async () => {
    const me = await fetch("/api/auth/me", { cache: "no-store" });
    if (!me.ok) { setUser(null); return false; }
    const result = await me.json();
    if (!result.user) return false;
    setUser(result.user);
    const [saved, applications] = await Promise.all([
      fetch("/api/account/saved-opportunities", { cache: "no-store" }).then((r) => r.ok ? r.json() : { items: [] }),
      fetch("/api/account/applications", { cache: "no-store" }).then((r) => r.ok ? r.json() : { items: [] })
    ]);
    setData({ saved: saved.items || [], applications: applications.items || [] });
    return true;
  };

  useEffect(() => {
    const status = new URLSearchParams(window.location.search).get("verified");
    if (status) setVerified(status);
    loadAccount().catch(() => setMessage("The account service is unavailable. Please try again."));
  }, []);

  const submit = async (event) => {
    event.preventDefault();
    if (busy) return;
    if (mode === "register" && !acceptedPolicies) {
      setMessage("Please read and accept the privacy notice and terms of use.");
      return;
    }
    setBusy(true);
    setMessage(mode === "register" ? "Creating your account…" : "Signing you in…");
    try {
      const endpoint = mode === "register" ? "/api/auth/register" : "/api/auth/login";
      const body = mode === "register" ? { ...form, acceptedPolicies } : { email: form.email, password: form.password };
      const response = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body)
      });
      const result = await response.json().catch(() => ({}));
      if (!response.ok) {
        setMessage(result.message || "The request could not be completed.");
        return;
      }
      if (mode === "register") {
        setMessage(result.message);
        setMode("login");
        setForm((current) => ({ ...current, password: "" }));
      } else {
        const sessionActive = await loadAccount();
        if (sessionActive) setForm((current) => ({ ...current, password: "" }));
        setMessage(sessionActive ? "" : "Your password was accepted, but the dashboard could not open. Refresh this page or open it in your browser and try again.");
      }
    } catch {
      setMessage("Could not reach the account service. Please try again.");
    } finally {
      setBusy(false);
    }
  };

  const logout = async () => {
    await fetch("/api/auth/logout", { method: "POST" });
    setUser(null);
    setData({ saved: [], applications: [] });
    setMessage("You have signed out.");
  };

  const resend = async () => {
    setBusy(true);
    try {
      const response = await fetch("/api/auth/resend-verification", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: form.email })
      });
      const result = await response.json().catch(() => ({}));
      setMessage(result.message || "Could not request another verification email.");
    } catch {
      setMessage("Could not reach the account service.");
    } finally {
      setBusy(false);
    }
  };

  if (user) return <div className="account-dashboard">
    {user.can_publish ? <a className="button button-primary" href="/admin">لوحة النشر وإدارة الفرص</a> : null}
    <div className="account-welcome">
      <div>
        <span className="cv-kicker">YOUR MUTAAH ACCOUNT</span>
        <h2>Welcome, {user.full_name || user.display_name || "Applicant"}</h2>
        <p>Save opportunities and keep track of your applications from one place.</p>
      </div>
      <button type="button" className="button button-outline" onClick={logout}>Sign out</button>
    </div>
    <div className="account-stats">
      <div><strong>{data.saved.length}</strong><span>Saved opportunities</span></div>
      <div><strong>{data.applications.length}</strong><span>Tracked applications</span></div>
    </div>
    <div className="account-content-grid">
      <section className="detail-panel">
        <h2>Saved opportunities</h2>
        {data.saved.length
          ? data.saved.map((item) => <p key={item.id}><a href={"/opportunities/" + item.slug}>{item.title}</a> {item.is_expired ? "· Expired" : "· Open"}</p>)
          : <p>No saved opportunities yet.</p>}
      </section>
      <section className="detail-panel">
        <h2>Application tracker</h2>
        {data.applications.length
          ? data.applications.map((item) => <p key={item.id}><strong>{item.title_snapshot}</strong> · {item.status}</p>)
          : <p>No applications are being tracked yet.</p>}
      </section>
    </div>
  </div>;

  return <div className="account-auth-wrap">
    <section className="account-auth-card">
      <span className="cv-kicker">MUTAAH ACCOUNT</span>
      <h2>{mode === "register" ? "Create your account" : "Sign in to MUTAAH"}</h2>
      <p>Bookmark opportunities and track your application progress.</p>
      {verified === "success" ? <div className="account-message success">Your email has been verified. You can now sign in.</div> : null}
      {verified === "expired" || verified === "invalid" ? <div className="account-message warning">This verification link is invalid or has expired. Request a new one after entering your email.</div> : null}
      <form onSubmit={submit} className="account-form">
        {mode === "register" ? <>
          <label>Full name
            <input required value={form.fullName} onChange={(e) => setForm({ ...form, fullName: e.target.value })} />
          </label>
        </> : null}
        <label>Email address
          <input type="email" required autoComplete="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
        </label>
        <label>Password
          <input type="password" required minLength={mode === "register" ? 12 : 1} autoComplete={mode === "register" ? "new-password" : "current-password"} value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} />
          {mode === "register" ? <small>Use at least 12 characters.</small> : null}
        </label>
        {mode === "register" ? <label className="account-policy-check">
          <input type="checkbox" checked={acceptedPolicies} onChange={(e) => setAcceptedPolicies(e.target.checked)} />
          <span>I have read and accept the <a href="/privacy" target="_blank" rel="noopener noreferrer">Privacy Notice</a> and <a href="/terms" target="_blank" rel="noopener noreferrer">Terms of Use</a>.</span>
        </label> : null}
        <button className="button button-primary button-full" type="submit" disabled={busy}>
          {busy ? "Please wait…" : mode === "register" ? "Create account" : "Sign in"}
        </button>
      </form>
      {mode === "login" ? <div className="account-recovery-links">
        <button type="button" className="account-link-button" onClick={resend} disabled={busy || !form.email}>Resend email verification</button>
        <a href="/reset-password">Forgot password?</a>
      </div> : null}
      <div className="account-switch">
        {mode === "register" ? "Already registered?" : "New to MUTAAH?"}{" "}
        <button type="button" onClick={() => {
          setMode(mode === "register" ? "login" : "register");
          setMessage("");
          setAdultConfirmed(false);
          setAcceptedPolicies(false);
        }}>{mode === "register" ? "Sign in" : "Create an account"}</button>
      </div>
      {message ? <p className="account-message" role="status">{message}</p> : null}
    </section>
    <aside className="account-privacy-note">
      <strong>Your documents are private.</strong>
      <span>Only your signed-in account can access your saved opportunities and application records.</span>
    </aside>
  </div>;
}
