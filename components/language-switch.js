import {languageRoute} from "@/lib/language-route";

export default function LanguageSwitch({current="ar",pathname="/",search=""}) {
 const label={ar:"لغة الموقع",en:"Site language",fr:"Langue du site"}[current];
 return <nav className="site-language-switch" aria-label={label}>
  {[["ar","عربي"],["en","EN"],["fr","FR"]].map(([language,text])=>
    <a key={language} href={languageRoute(pathname,search,language)} hrefLang={language} lang={language} aria-current={language===current?"true":undefined}>{text}</a>)}
 </nav>;
}
