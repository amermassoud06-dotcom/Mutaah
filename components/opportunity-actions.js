"use client";
import { useState } from "react";
export default function OpportunityActions({ opportunityId, title }) {
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);
  const send = async (kind) => {
    if (busy) return;
    setBusy(true);
    try {
      const endpoint = kind === "save" ? "/api/account/saved-opportunities" : "/api/account/applications";
      const response = await fetch(endpoint, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(kind === "save" ? { opportunityId } : { opportunityId, title }) });
      const result = await response.json().catch(() => ({}));
      if (response.status === 401) setMessage("Sign in to save and track opportunities.");
      else if (!response.ok) setMessage(result.message || "This action could not be completed.");
      else setMessage(kind === "save" ? "Saved to your account." : "Added to your application tracker.");
    } catch { setMessage("Could not reach your account. Please try again."); }
    finally { setBusy(false); }
  };
  return <div className="opportunity-actions"><button type="button" disabled={busy} onClick={() => send("save")}>Save opportunity</button><button type="button" disabled={busy} onClick={() => send("track")}>Track application</button>{message ? <span role="status">{message} {message.includes("Sign in") ? <a href="/account">Open account</a> : null}</span> : null}</div>;
}
