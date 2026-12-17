import Image from "next/image";
import Link from "next/link";

const navItems = [
  ["الرئيسية", "/"],
  ["الفرص", "/opportunities"],
  ["الأكاديمية", "/academy"],
  ["مركز اللغات", "/languages"],
  ["نماذج التقديم", "/career"],
  ["الباحثون", "/research"],
  ["حسابي", "/account"],
];

export default function SiteHeader() {
  return (
    <>
      <div className="topbar">
        <div className="container topbar-inner">
          <span>منصة ليبية للفرص والتعليم والتأهيل والبحث العلمي</span>
          <span>Discover · Learn · Prepare · Apply</span>
        </div>
      </div>
      <header className="site-header">
        <div className="container header-inner">
          <Link href="/" className="brand" aria-label="متاح — الصفحة الرئيسية">
            <Image src="/brand/mutaah-logo.png" alt="شعار متاح MUTAAH" width={420} height={420} priority />
          </Link>
          <nav className="desktop-nav" aria-label="القائمة الرئيسية">
            {navItems.map(([label, href]) => (
              <Link href={href} key={href}>{label}</Link>
            ))}
          </nav>
          <Link href="/account" className="header-cta">حسابي <span aria-hidden="true">←</span></Link>
          <details className="mobile-menu">
            <summary aria-label="فتح القائمة"><span></span><span></span><span></span></summary>
            <nav aria-label="قائمة الهاتف">
              {navItems.map(([label, href]) => <Link href={href} key={href}>{label}</Link>)}
              <Link href="/about">عن متاح</Link>
              <Link href="/contact">تواصل معنا</Link>
            </nav>
          </details>
        </div>
      </header>
    </>
  );
}
