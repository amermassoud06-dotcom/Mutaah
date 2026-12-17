import Link from "next/link";
export default function NotFound() {
  return <section className="section container"><div className="empty-state"><span className="empty-icon">404</span><h1>الصفحة غير موجودة</h1><p>قد يكون الرابط غير صحيح أو أن الصفحة لم تُنشر بعد.</p><Link href="/" className="button button-primary">العودة إلى الرئيسية</Link></div></section>;
}
