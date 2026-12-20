"use client";
import {useEffect,useState} from "react";
const labels={complaint:"شكوى",request:"طلب أو استفسار",teacher:"ملاحظات معلّم",correction:"تصحيح",suggestion:"اقتراح",other:"أخرى",privacy:"طلب خصوصية"};
export default function FeedbackInbox(){
 const[page,setPage]=useState(1),[result,setResult]=useState(null),[error,setError]=useState(null);
 useEffect(()=>{const controller=new AbortController();setError(null);setResult(null);
 fetch("/api/admin/feedback?page="+page,{cache:"no-store",signal:controller.signal})
  .then(r=>r.ok?r.json():Promise.reject(r.status)).then(setResult).catch(e=>{if(!controller.signal.aborted)setError(e);});
 return ()=>controller.abort();},[page]);
 if(error===403)return <p>يتطلب الصندوق حساب إدارة. <a href="/account">تسجيل الدخول</a></p>;
 if(error)return <p role="status">صندوق الرسائل غير متاح الآن. جرّب مجدداً.</p>;
 if(!result)return <p role="status">جارٍ التحميل…</p>;
 return <div>{result.items.length===0?<p>لا توجد رسائل في هذه الصفحة.</p>:result.items.map(x=><article className="detail-panel" key={x.id}>
 <h2>{labels[x.category]||x.category}</h2><p><time dateTime={x.created_at}>{new Date(x.created_at).toLocaleString("ar-LY",{timeZone:"Africa/Tripoli"})}</time> · <small>{x.id}</small></p>
 {x.reply_email?<p>بريد الرد: <bdi>{x.reply_email}</bdi></p>:null}<p style={{whiteSpace:"pre-wrap",overflowWrap:"anywhere"}}>{x.message}</p>
 </article>)}<p><button disabled={page===1} onClick={()=>setPage(page-1)}>السابق</button> · {page} · <button disabled={!result.more} onClick={()=>setPage(page+1)}>التالي</button></p></div>;
}
