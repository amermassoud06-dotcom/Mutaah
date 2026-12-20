export default function SectionArt({name,className=""}) {
 return <img src={`/sections/${name}.svg`} alt="" width="640" height="320" loading="lazy" decoding="async" className={`section-art ${className}`}/>;
}
