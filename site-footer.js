import Image from "next/image";
import Link from "next/link";

export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div className="footer-brand-block">
          <div className="footer-logo-wrap">
            <Image src="/brand/mutaah-logo.png" alt="متاح MUTAAH" width={170} height={170} />
          </div>
          <p>بوابة تساعد الشباب والطلاب والباحثين في ليبيا على اكتشاف الفرص، وتطوير المهارات، والاستعداد للتقديم.</p>
        </div>
        <div>
          <h3>الفرص</h3>
          <Link href="/opportunities">مركز الفرص</Link>
          <Link href="/opportunities?category=local">فرص داخل ليبيا</Link>
          <Link href="/opportunities?category=summer_program">البرامج الصيفية</Link>
        </div>
        <div>
          <h3>التعلم والتأهيل</h3>
          <Link href="/academy">الأكاديمية</Link>
          <Link href="/languages/english">اللغة الإنجليزية</Link>
          <Link href="/languages/german">اللغة الألمانية</Link>
          <Link href="/language-tests">اختبارات اللغة</Link>
        </div>
        <div>
          <h3>المعرفة</h3>
          <Link href="/career">نماذج التقديم</Link>
          <Link href="/research">بوابة الباحثين</Link>
          <Link href="/about">عن متاح</Link>
          <Link href="/contact">تواصل معنا</Link>
          <Link href="/privacy">Privacy notice</Link>
          <Link href="/terms">Terms of use</Link>
        </div>
      </div>
      <div className="container footer-bottom">
        <span>© {new Date().getFullYear()} MUTAAH | متاح</span>
        <span>المعلومات والفرص تخضع للمراجعة والتحديث من مصادرها الأصلية.</span>
      </div>
    </footer>
  );
}
