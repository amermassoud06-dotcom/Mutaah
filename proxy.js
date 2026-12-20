import { NextResponse } from "next/server";

export function proxy(request) {
  const headers = new Headers(request.headers);
  const first = request.nextUrl.pathname.split("/")[1];
  if (first==="ar") {
    const url=request.nextUrl.clone();
    url.pathname=request.nextUrl.pathname.slice(3)||"/";
    return NextResponse.redirect(url,308);
  }
  headers.set("x-mutaah-display-language", first === "en" || first === "fr" ? first : "ar");
  headers.set("x-mutaah-pathname",request.nextUrl.pathname);
  headers.set("x-mutaah-search",request.nextUrl.search.slice(0,1100));
  return NextResponse.next({ request: { headers } });
}

export const config = { matcher: ["/((?!api/|_next/|brand/|sections/|opportunity-covers/|favicon.ico|robots.txt|sitemap.xml).*)"] };
