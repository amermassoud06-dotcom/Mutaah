import Link from "next/link";

export default function ResourceCard({ title, provider, description, href, meta, external = false, icon = "↗", locale = "ar" }) {
  const translated = {ar:["عرض التفاصيل","الموقع الرسمي","←"],en:["Read details","Official website","→"],fr:["Voir les détails","Site officiel","→"]}[locale];
  const content = (
    <>
      <div className="resource-card-top"><span className="resource-icon" aria-hidden="true">{icon}</span>{meta ? <span className="mini-tag">{meta}</span> : null}</div>
      <h3>{title}</h3>
      {provider ? <span className="resource-provider">{provider}</span> : null}
      <p>{description}</p>
      <span className="card-action">{translated[external?1:0]} <span aria-hidden="true">{translated[2]}</span></span>
    </>
  );
  return external ? (
    <a className="resource-card" href={href} target="_blank" rel="noopener noreferrer">{content}</a>
  ) : (
    <Link className="resource-card" href={href}>{content}</Link>
  );
}
