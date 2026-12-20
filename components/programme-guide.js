import SectionArt from "@/components/section-art";
import Link from "next/link";
import { programmeHref, programmeLabels } from "@/lib/data/programme-guides";

export function programmeMetadata(guide, locale, slug) {
  return guide ? {
    title: guide.title[locale], description: guide.card[locale],
    alternates: {canonical: programmeHref(locale,slug), languages: Object.fromEntries(["ar","en","fr"].map(lang=>[lang,programmeHref(lang,slug)]))},
  } : {};
}

export default function ProgrammeGuide({guide,locale}) {
  const c=programmeLabels[locale];
  const back=(locale==="ar"?"":"/"+locale)+"/"+guide.group;
  return <>
    <section className="page-hero"><div className="container page-hero-inner"><Link href={back}>{guide.group==="secondary"?c.secondary:c.exchange}</Link><h1>{guide.title[locale]}</h1><p>{guide.card[locale]}</p></div></section>
    <section className="section container detail-layout">
      <div className="detail-main"><SectionArt className="guide-cover" name={guide.group==="secondary"?"secondary":"exchanges"}/>
        {[[c.status,guide.status],[c.summary,guide.summary],[c.eligibility,guide.eligibility],[c.funding,guide.funding]].map(([heading,copy])=><article key={heading} className="detail-panel"><h2>{heading}</h2><p>{copy[locale]}</p></article>)}
        <article className="detail-panel"><h2>{c.steps}</h2><ol>{guide.steps.map((copy,i)=><li key={i}>{copy[locale]}</li>)}</ol></article>
      </div>
      <aside className="detail-aside"><div className="detail-panel sticky-panel"><h2>{c.sources}</h2><ul>{guide.links.map(([href,label])=><li key={href}><a href={href} target="_blank" rel="noopener noreferrer">{label[locale]} ↗</a></li>)}</ul></div></aside>
    </section>
  </>;
}
