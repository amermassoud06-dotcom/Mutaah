export default function SectionHeading({ eyebrow, title, description, align = "right" }) {
  return (
    <div className={`section-heading align-${align}`}>
      {eyebrow ? <span className="section-eyebrow">{eyebrow}</span> : null}
      <h2>{title}</h2>
      {description ? <p>{description}</p> : null}
    </div>
  );
}
