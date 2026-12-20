import Link from "next/link";
import SectionArt from "@/components/section-art";

const copy={
 ar:[["اللغة الإنجليزية","تدريبات من A1 إلى C1 ومراجع من كامبريدج والمجلس الثقافي البريطاني."],["اللغة الألمانية","مواد من A1 إلى C1، تبدأ بدروس طريق نيكو من دويتشه فيله."],["اللغة الفرنسية","تمارين TV5MONDE وBusuu وفيديوهات بالعربي من المبتدئ إلى المتقدم."]],
 en:[["English","Practice from A1 to C1 with Cambridge and British Council resources."],["German","Study from A1 to C1, starting with Deutsche Welle’s Nicos Weg."],["French","TV5MONDE and Busuu practice from beginner to advanced, plus videos with Arabic commentary."]],
 fr:[["Anglais","Entraînez-vous du niveau A1 au niveau C1 avec Cambridge et le British Council."],["Allemand","Étudiez du niveau A1 au niveau C1, en commençant par Nicos Weg de Deutsche Welle."],["Français","Exercices TV5MONDE et Busuu du niveau débutant au niveau avancé, avec des vidéos commentées en arabe."]],
};

export default function LanguageTiles({locale="ar"}){
 const prefix=locale==="ar"?"":"/"+locale;
 return <div className="language-cards-large three-language-tiles">
  {["english","german","french"].map((name,i)=>{
   const [title,description]=copy[locale][i];
   return <Link key={name} href={`${prefix}/languages/${name}`} className="pathway-card illustrated-pathway">
    <SectionArt name={name}/>
    <div className="illustrated-pathway-copy"><h3>{title}</h3><p>{description}</p><span className="card-action" aria-hidden="true">{locale==="ar"?"←":"→"}</span></div>
   </Link>;
  })}
 </div>;
}
