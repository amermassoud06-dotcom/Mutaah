import Link from "next/link";

export default function ResourceCard({ title, provider, description, href, meta, external = false, icon = "↗" }) {
  const content = (
    <>
      <div className="resource-card-top"><span className="resource-icon" aria-hidden="true">{icon}</span>{meta ? <span className="mini-tag">{meta}</span> : null}</div>
      <h3>{title}</h3>
      {provider ? <span className="resource-provider">{provider}</span> : null}
      <p>{description}</p>
      <span className="card-action">{external ? "الموقع الرسمي" : "عرض التفاصيل"} <span aria-hidden="true">←</span></span>
    </>
  );
  return external ? (
    <a className="resource-card" href={href} target="_blank" rel="noopener noreferrer">{content}</a>
  ) : (
    <Link className="resource-card" href={href}>{content}</Link>
  );
}
