"use client";
import { useState } from "react";
export default function PasswordResetForm() {
  const [email,setEmail]=useState(""); const [password,setPassword]=useState(""); const [busy,setBusy]=useState(false); const [message,setMessage]=useState("");
  const token = typeof window !== "undefined" ? new URLSearchParams(window.location.search).get("token") || "" : "";
  const submit = async (event) => {
    event.preventDefault(); if(busy)return; setBusy(true);
    try {
      const endpoint=token?"/api/auth/reset-password":"/api/auth/forgot-password";
      const body=token?{token,password}:{email};
      const response=await fetch(endpoint,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(body)});
      const result=await response.json().catch(()=>({})); setMessage(result.message || "The request could not be completed.");
    } catch { setMessage("Could not reach the account service."); }
    finally { setBusy(false); }
  };
  return <section className="account-auth-card"><span className="cv-kicker">ACCOUNT SECURITY</span><h2>{token?"Choose a new password":"Reset your password"}</h2><p>{token?"Use a new password of at least 12 characters.":"Enter the email address associated with your MUTAAH account. If it exists, we will send a reset link."}</p><form onSubmit={submit} className="account-form">{token?<label>New password<input type="password" minLength={12} required value={password} onChange={(e)=>setPassword(e.target.value)}/></label>:<label>Email address<input type="email" required value={email} onChange={(e)=>setEmail(e.target.value)}/></label>}<button type="submit" className="button button-primary button-full" disabled={busy}>{busy?"Please wait…":token?"Reset password":"Send reset link"}</button></form>{message?<p className="account-message" role="status">{message}</p>:null}<a className="card-action" href="/account">Back to sign in →</a></section>;
}
