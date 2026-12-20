import Link from "next/link";

export default function PageHero({ eyebrow = "MUTAAH | متاح", title, description, breadcrumbs = [] }) {
  return (
    <section className="page-hero">
      <div className="container page-hero-inner">
        <div className="breadcrumbs"><Link href="/">الرئيسية</Link>{breadcrumbs.map((item, index) => <span key={index}> / {item}</span>)}</div>
        <span className="eyebrow">{eyebrow}</span>
        <h1>{title}</h1>
        <p>{description}</p>
      </div>
    </section>
  );
}
