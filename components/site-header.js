import Image from "next/image";
import Link from "next/link";
import MobileMenu from "./mobile-menu";
import LanguageSwitch from "./language-switch";

import {mainNavigation} from "@/lib/main-navigation";
import NavigationItems from "./navigation-items";

export default function SiteHeader({pathname,search}) {
  const sections=mainNavigation();
  return (
    <>
      <div className="topbar">
        <div className="container topbar-inner">
          <span>منصة عربية للفرص والتعلّم، انطلقت من ليبيا</span>
          <LanguageSwitch pathname={pathname} search={search} />
        </div>
      </div>
      <header className="site-header">
        <div className="container header-inner">
          <Link href="/" className="brand" aria-label="متاح — الصفحة الرئيسية">
            <Image src="/brand/mutaah-logo.png" alt="شعار متاح MUTAAH" width={420} height={420} priority />
          </Link>
          <nav className="desktop-nav" aria-label="القائمة الرئيسية">
            <NavigationItems sections={sections}/>
          </nav>
          <MobileMenu sections={sections}/>
        </div>
      </header>
    </>
  );
}
