export async function POST() {
  return Response.json({error:"PUBLIC_REGISTRATION_DISABLED"}, {status:410,headers:{"Cache-Control":"no-store"}});
}
