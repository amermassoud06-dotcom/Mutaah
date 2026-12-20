import {mainNavigation} from "@/lib/main-navigation";
import NavigationItems from "./navigation-items";
import Image from "next/image";
import Link from "next/link";
import LanguageSwitch from "@/components/language-switch";
import { siteCopy } from "@/lib/data/international-copy";

export function InternationalHeader({ language, pathname, search }) {
  const copy = siteCopy[language];
  return <header className="intl-header">
    <div className="container intl-header-top">
      <Link href={`/${language}`} className="intl-brand" aria-label="MUTAAH"><Image src="/brand/mutaah-logo.png" width={78} height={78} alt="MUTAAH"/></Link>
      <LanguageSwitch current={language} pathname={pathname} search={search}/>
    </div>
    <nav className="container intl-nav" aria-label={copy.navLabel}>
      <NavigationItems sections={mainNavigation(language)}/>
    </nav>
  </header>;
}

export function InternationalFooter({ language }) {
  const c = siteCopy[language];
  return <footer className="intl-footer"><div className="container">
    <strong>MUTAAH</strong><p>{c.tagline}</p>
    <nav aria-label={c.navLabel}><a href={`/${language}/about`}>{language==="en"?"About MUTAAH":"À propos de MUTAAH"}</a><a href={`/${language}/privacy`}>{language==="en"?"Privacy":"Confidentialité"}</a><a href={`/${language}/terms`}>{language==="en"?"Terms":"Conditions"}</a></nav>
  </div></footer>;
}
