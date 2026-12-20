import Link from "next/link";
import {headers} from "next/headers";
export default async function NotFound() {
 const lang=(await headers()).get("x-mutaah-display-language");
 const copy=lang==="en"?["Page not found","The link may be incorrect or the page hasn’t been published.","Back to the homepage","/en"]:lang==="fr"?["Page introuvable","Le lien est peut-être erroné ou la page n’a pas encore été publiée.","Retour à l’accueil","/fr"]:["الصفحة غير موجودة","قد يكون الرابط غير صحيح أو أن الصفحة لم تُنشر بعد.","العودة إلى الرئيسية","/"];
 return <section className="section container"><div className="empty-state"><span className="empty-icon">404</span><h1>{copy[0]}</h1><p>{copy[1]}</p><Link href={copy[3]} className="button button-primary">{copy[2]}</Link></div></section>;
}
