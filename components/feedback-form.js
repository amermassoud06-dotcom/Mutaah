"use client";
import {useState} from "react";
const keys=["complaint","request","teacher","correction","suggestion","other","privacy"];
const copy={
 ar:["نوع الرسالة","شكوى","طلب أو استفسار","ملاحظات معلّم","تصحيح معلومة","اقتراح","أخرى","طلب متعلق بالخصوصية","بريد للرد (اختياري)","الرسالة","لا ترفق هويات أو ملفات أو كلمات مرور أو بيانات طلاب. البريد اختياري: أضفه فقط إذا أردت رداً.","أوافق على إرسال هذه البيانات إلى فريق متاح لمراجعتها.","إرسال","حُفظت رسالتك في صندوق إدارة متاح. الرقم المرجعي:","لم تُحفظ الرسالة. جرّب مرة أخرى لاحقاً.","تعذّر الإرسال الآن. انتظر قبل إعادة المحاولة ولا ترسل الرسالة نفسها مرتين.","اختر النوع واكتب من 15 إلى 2500 حرفاً، وتحقّق من البريد والإقرار."],
 en:["Message category","Complaint","Request or question","Teacher feedback","Correction","Suggestion","Other","Privacy request","Reply email (optional)","Message","Do not include IDs, files, passwords or student data. Add an email only if you want a reply.","I agree to send this information to the MUTAAH team for review.","Send","Your message was saved in the MUTAAH inbox. Reference:","Your message was not saved. Try again later.","Could not send now. Wait before trying and do not send the same message twice.","Choose a category, enter 15–2,500 characters, and check the email and acknowledgment."],
 fr:["Catégorie","Réclamation","Demande ou question","Retour d’un enseignant","Correction","Suggestion","Autre","Demande de confidentialité","E-mail de réponse (facultatif)","Message","N’incluez ni pièces d’identité, ni fichiers, ni mots de passe, ni données d’élèves. Ajoutez un e-mail uniquement si vous souhaitez une réponse.","J’accepte d’envoyer ces informations à l’équipe MUTAAH pour examen.","Envoyer","Votre message a été enregistré dans la boîte MUTAAH. Référence :","Votre message n’a pas été enregistré. Réessayez plus tard.","Envoi momentanément impossible. Attendez avant de réessayer et n’envoyez pas deux fois le même message.","Choisissez une catégorie, saisissez de 15 à 2 500 caractères et vérifiez l’e-mail et l’accord."]
};
export default function FeedbackForm({locale="ar"}){
 const t=copy[locale]||copy.ar;const[busy,setBusy]=useState(false),[status,setStatus]=useState("");
 async function submit(e){
  e.preventDefault();const form=e.currentTarget,f=new FormData(form);setBusy(true);setStatus("");
  try{
   const r=await fetch("/api/feedback",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({category:f.get("category"),email:f.get("email"),message:f.get("message"),accept:f.get("accept")==="on",website:f.get("website")})});
   const body=await r.json();
   if(r.status===201 && body.reference){form.reset();setStatus(t[13]+" "+body.reference);}else{setStatus(r.status===429?t[15]:r.status===400||r.status===413?t[16]:t[14]);}
  }catch{setStatus(t[14]);}finally{setBusy(false);}
 }
 return <form className="detail-panel admin-form" onSubmit={submit}>
  <label>{t[0]}<select name="category" required defaultValue=""><option value="" disabled>—</option>{keys.map((k,i)=><option key={k} value={k}>{t[i+1]}</option>)}</select></label>
  <label>{t[8]}<input type="email" name="email" maxLength={254} autoComplete="email"/></label>
  <label>{t[9]}<textarea name="message" required minLength={15} maxLength={2500} rows={6}/></label>
  <input type="text" name="website" hidden autoComplete="off" tabIndex={-1}/>
  <p>{t[10]}</p><label><input type="checkbox" name="accept" required/> {t[11]}</label>
  <button className="button button-primary" disabled={busy}>{t[12]}{busy?"…":""}</button><p role="status">{status}</p>
 </form>;
}
