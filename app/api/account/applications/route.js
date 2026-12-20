// The guest release no longer offers public accounts. Existing rows are preserved.
export const dynamic = "force-dynamic";
const closed = () => Response.json({code:"PUBLIC_ACCOUNTS_DISABLED"},{status:410,headers:{"Cache-Control":"no-store"}});
export const GET = closed;
export const POST = closed;
export const PATCH = closed;
export const DELETE = closed;
