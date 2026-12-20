import Link from "next/link";

const tripoliDate = new Intl.DateTimeFormat("ar-LY", {
  day: "numeric", month: "short", year: "numeric", timeZone: "Africa/Tripoli",
});
const tripoliTime = new Intl.DateTimeFormat("ar-LY", {
  hour: "2-digit", minute: "2-digit", hourCycle: "h23", timeZone: "Africa/Tripoli",
});

export default function DeadlineBoard({ result }) {
  const items = result.configured && !result.error ? result.items : [];
  return <section className="deadline-board" aria-labelledby="deadline-board-title">
    <header className="deadline-board-header">
      <span className="deadline-board-kicker">بتوقيت ليبيا</span>
      <h2 id="deadline-board-title">أقرب مواعيد التقديم</h2>
      <p>فرص يؤكّد إعلانها أهلية الليبيين من حيث الجنسية. باقي الشروط في التفاصيل.</p>
    </header>
    {items.length ? <ol className="deadline-board-list">{items.map(item => {
      const date = new Date(item.deadline_at);
      return <li key={item.id}>
        <div className="deadline-board-date">
          <time dateTime={date.toISOString()}>{tripoliDate.format(date)}</time>
          <bdi>{tripoliTime.format(date)}</bdi>
        </div>
        <div className="deadline-board-entry">
          <h3><Link href={`/opportunities/${item.slug}`}>{item.title}</Link></h3>
          <span className="deadline-board-eligibility">✓ الليبيون مؤهلون</span>
          {item.deadline_note ? <p className="deadline-board-note">راجع تنبيه الموعد في التفاصيل</p> : null}
        </div>
      </li>;
    })}</ol> : <p className="deadline-board-empty">{result.error || !result.configured ? "تعذّر تحميل المواعيد الآن." : "لا توجد حالياً مواعيد قريبة لفرص مؤكّدة الأهلية."}</p>}
    <Link className="deadline-board-link" href="/opportunities">كل الفرص مؤكّدة الأهلية لليبيين <span aria-hidden="true">←</span></Link>
  </section>;
}
