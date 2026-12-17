import Link from "next/link";
import Image from "next/image";
import SectionHeading from "@/components/section-heading";
import Notice from "@/components/notice";
import OpportunityCard from "@/components/opportunity-card";
import { getPublishedOpportunities } from "@/lib/opportunities-repository";

export const dynamic = "force-dynamic";

const pathways = [
  { icon: "🎓", title: "المنح الدراسية", text: "مصادر المنح وشروط الأهلية والمواعيد وروابط التقديم الأصلية.", href: "/opportunities?category=scholarship" },
  { icon: "🧭", title: "برامج التدريب", text: "برامج التدريب الأكاديمي والمهاري داخل ليبيا وخارجها.", href: "/opportunities?category=training" },
  { icon: "🤝", title: "فرص التطوع", text: "مبادرات ومهام تطوعية محلية ودولية وعن بُعد.", href: "/opportunities?category=volunteering" },
  { icon: "🇱🇾", title: "فرص داخل ليبيا", text: "فرص محلية مصنفة حسب المدينة والنوع والجهة المقدمة.", href: "/opportunities?category=local" },
  { icon: "📚", title: "الأكاديمية التعليمية", text: "مصادر تعلم منظمة ومسارات تعليمية قابلة للتوسع والمراجعة.", href: "/academy" },
  { icon: "🌐", title: "مركز اللغات", text: "الإنجليزية والألمانية، مستويات CEFR، ومعلومات اختبارات اللغة.", href: "/languages" },
  { icon: "🔬", title: "بوابة الباحثين", text: "فرص بحثية ومراجع وأدوات للتطوير الأكاديمي والبحث العلمي.", href: "/research" },
];

export default async function HomePage() {
  const opportunities = await getPublishedOpportunities({ limit: 3 });
  return (
    <>
      <section className="home-hero">
        <div className="hero-glow hero-glow-one" /><div className="hero-glow hero-glow-two" />
        <div className="container home-hero-grid">
          <div className="home-hero-copy">
            <span className="hero-kicker"><span className="live-dot" /> منصة ليبية للفرص والتأهيل</span>
            <h1>الفرصة لا تكفي.<br /><em>استعد لها مع متاح.</em></h1>
            <p>اكتشف الفرص، افهم شروطها، طوّر مهاراتك، جهّز مستنداتك، وتابع مسارك الأكاديمي والتطوعي في منصة واحدة.</p>
            <div className="hero-actions">
              <Link href="/opportunities" className="button button-primary">اكتشف الفرص <span>←</span></Link>
              <Link href="/languages" className="button button-ghost">ابدأ التعلم</Link>
            </div>
            <form className="hero-search" action="/opportunities" method="get">
              <label htmlFor="home-search">ابحث عن منحة أو برنامج أو تطوع</label>
              <div className="hero-search-row">
                <input id="home-search" name="q" placeholder="مثلاً: ماجستير، برنامج صيفي، تطوع..." />
                <button type="submit" className="button button-gold">بحث</button>
              </div>
            </form>
          </div>
          <div className="hero-art" aria-label="هوية متاح">
            <div className="hero-art-orbit orbit-a" /><div className="hero-art-orbit orbit-b" />
            <div className="hero-logo-panel"><Image src="/brand/mutaah-logo.png" alt="شعار متاح" width={430} height={430} priority /></div>
            <div className="hero-floating-card"><span>فرص موثوقة</span><strong>محلية ودولية</strong></div>
            <div className="hero-floating-card second"><span>مسار متكامل</span><strong>اكتشف · تعلّم · تقدّم</strong></div>
          </div>
        </div>
      </section>

      <section className="container trust-strip" aria-label="مبادئ المنصة">
        <div><strong>مصادر واضحة</strong><span>رابط الإعلان الأصلي وتاريخ المراجعة</span></div>
        <div><strong>أهلية واضحة</strong><span>شروط كل فرصة ومَن يمكنه التقديم إليها</span></div>
        <div><strong>التأهيل قبل التقديم</strong><span>لغة ومهارات وسيرة ذاتية ووثائق</span></div>
      </section>

      <section className="section container">
        <SectionHeading eyebrow="استكشف متاح" title="كل ما تحتاجه في مسار واحد" description="أقسام مستقلة، لكل قسم صفحاته ومحتواه ووظائفه الخاصة." />
        <div className="pathway-grid">
          {pathways.map((item) => (
            <Link href={item.href} className="pathway-card" key={item.title}>
              <span className="pathway-icon">{item.icon}</span>
              <h3>{item.title}</h3><p>{item.text}</p><span className="card-action">استكشف القسم <b>←</b></span>
            </Link>
          ))}
        </div>
      </section>

      <section className="section section-soft">
        <div className="container">
          <SectionHeading eyebrow="التأهيل اللغوي" title="الإنجليزية والألمانية" description="مستويات تعلم واضحة، ومراجع معروفة، ومعلومات عن الاختبارات ومتطلبات الدراسة." />
          <div className="language-feature-grid">
            <div className="language-feature english-feature"><span className="language-code">EN</span><div><h3>English Language Center</h3><p>Cambridge، EF SET، IELTS، TOEFL، وDuolingo مع توضيح الفرق بين التعلم والاختبار.</p><Link href="/languages/english">استكشف الإنجليزية ←</Link></div></div>
            <div className="language-feature german-feature"><span className="language-code">DE</span><div><h3>German Language Center</h3><p>من A1 إلى C2، مصادر DW وGoethe، ومسار خاص للتكوين المهني الألماني.</p><Link href="/languages/german">استكشف الألمانية ←</Link></div></div>
          </div>
        </div>
      </section>

      <section className="section container">
        <SectionHeading eyebrow="OPPORTUNITY CORNER" title="أحدث الفرص المنشورة" description="شروحات عملية للمنح والبرامج، مع توضيح التمويل وشروط التقديم وتقييم أهلية المتقدمين من ليبيا لكل فرصة." />
        {!opportunities.configured ? <Notice tone="warning">قاعدة بيانات الفرص غير متصلة في هذه النسخة؛ لن نعرض بيانات غير مؤكدة.</Notice> : opportunities.error ? <Notice tone="warning">تعذر تحميل أحدث الفرص حالياً. يمكنك زيارة مركز الفرص والمحاولة لاحقاً.</Notice> : opportunities.items.length ? <div className="opportunity-grid">{opportunities.items.map((item) => <OpportunityCard key={item.id} item={item} />)}</div> : <Notice tone="info">لا توجد فرص منشورة حالياً. ستظهر الفرص بعد اعتمادها من فريق المراجعة.</Notice>}
        <div className="inline-cta"><div><h3>ابحث في مكتبة الفرص</h3><p>استخدم التصنيفات والتفاصيل لمعرفة الشروط وطريقة التقديم قبل الانتقال إلى الموقع الرسمي.</p></div><Link href="/opportunities" className="button button-primary">استكشف جميع الفرص ←</Link></div>
      </section>

      <section className="section section-dark">
        <div className="container research-cta">
          <div><span className="section-eyebrow light">MUTAAH RESEARCH HUB</span><h2>مساحة للباحثين أيضاً</h2><p>فرص بحثية، مؤتمرات، مراجع منهجية، وأدوات تساعد الباحث على تطوير ملفه الأكاديمي.</p><Link href="/research" className="button button-gold">اكتشف بوابة الباحثين ←</Link></div>
          <div className="research-symbol">R<span>✦</span></div>
        </div>
      </section>
    </>
  );
}
