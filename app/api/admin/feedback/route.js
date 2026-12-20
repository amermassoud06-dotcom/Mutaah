import { getSession, isAdmin, jsonError } from "@/lib/auth";
import { dbQuery } from "@/lib/db";
export const dynamic="force-dynamic";
export async function GET(req){
 try{
  const user=await getSession(req);
  if(!user || !(await isAdmin(user.id))) return jsonError("Administrator access is required.",403,"ADMIN_REQUIRED");
  const u=new URL(req.url);const raw=u.searchParams.get("page")||"1";
  const page=/^[1-9][0-9]{0,4}$/.test(raw)?Number(raw):1;
  const result=await dbQuery("SELECT id, category, reply_email, message, created_at FROM mutaah_feedback ORDER BY created_at DESC,id DESC LIMIT 51 OFFSET $1",[(page-1)*50]);
  return Response.json({items:result.rows.slice(0,50),more:result.rows.length>50},{headers:{"Cache-Control":"private, no-store"}});
 }catch{return jsonError("Feedback inbox is unavailable.",503,"FEEDBACK_UNAVAILABLE");}
}
