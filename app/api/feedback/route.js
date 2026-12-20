import { getPool } from "@/lib/db";
import { createHash, randomUUID } from "node:crypto";
export const dynamic="force-dynamic";
const categories = new Set(["complaint","request","teacher","correction","suggestion","other","privacy"]);
function answer(status,code,extra={}) {
 return Response.json({code,...extra},{status,headers:{"Cache-Control":"no-store"}});
}
export async function POST(req){
 if(req.headers.get("origin")!==new URL(req.url).origin || !req.headers.get("content-type")?.startsWith("application/json")) return answer(403,"invalid");
 let p;
 try{
  const reader=req.body.getReader(), decoder=new TextDecoder();let total=0, body="";
  for(;;){const {value,done}=await reader.read();if(done)break; total+=value.byteLength;if(total>16000){await reader.cancel();return answer(413,"invalid");} body+=decoder.decode(value,{stream:true});}
  p=JSON.parse(body+decoder.decode());
 }catch{return answer(400,"invalid");}
 const message=typeof p?.message==="string"?p.message.trim():"";
 const email=typeof p?.email==="string"?p.email.trim():"";
 if(p?.website || !categories.has(p?.category) || p?.accept!==true || message.length<15 || message.length>2500 || email.length>254 || (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))) return answer(400,"invalid");
 const pool=getPool();if(!pool)return answer(503,"unavailable");
 const fingerprint=createHash("sha256").update(JSON.stringify([p.category,email.toLowerCase(),message])).digest("hex");
 const id=randomUUID(); let c;
 try{
  c=await pool.connect();await c.query("BEGIN");
  const lock=await c.query("SELECT pg_try_advisory_xact_lock(79896531) AS ok");
  if(!lock.rows[0].ok){await c.query("ROLLBACK");return answer(429,"rate");}
  const limits=await c.query("SELECT count(*)::int AS total, count(*) FILTER (WHERE fingerprint=$1)::int AS dup FROM mutaah_feedback WHERE created_at > now()-interval '1 hour'",[fingerprint]);
  if(limits.rows[0].total>=60 || limits.rows[0].dup>0){await c.query("ROLLBACK");return answer(429,"rate");}
  await c.query("INSERT INTO mutaah_feedback(id,category,reply_email,message,fingerprint) VALUES($1,$2,$3,$4,$5)",[id,p.category,email||null,message,fingerprint]);
  await c.query("COMMIT"); return answer(201,"saved",{reference:id});
 }catch{await c?.query("ROLLBACK").catch(()=>{});return answer(503,"unavailable");}
 finally{c?.release();}
}
