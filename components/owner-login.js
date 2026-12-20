"use client";
import {useState} from "react";
export default function OwnerLogin(){
 const [busy,setBusy]=useState(false),[error,setError]=useState("");
 async function login(e){
  e.preventDefault();const f=new FormData(e.currentTarget);setBusy(true);setError("");
  try{
   const r=await fetch("/api/auth/login",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({email:f.get("email"),password:f.get("password")})});
   if(r.ok){window.location.assign("/admin");return;}
   setError(r.status===503?"تعذّر الاتصال بخدمة الدخول. حاول مرة أخرى.":"تعذّر الدخول. تحقّق من بيانات حساب الإدارة.");
  }catch{setError("تعذّر الاتصال. حاول مرة أخرى.");}finally{setBusy(false);}
 }
 return <form className="admin-form detail-panel" onSubmit={login}>
  <label>البريد الإلكتروني<input name="email" type="email" autoComplete="username" required maxLength={254}/></label>
  <label>كلمة المرور<input name="password" type="password" autoComplete="current-password" required maxLength={200}/></label>
  <button className="button button-primary" disabled={busy}>دخول لوحة الإدارة</button><p role="status">{error}</p>
 </form>;
}
