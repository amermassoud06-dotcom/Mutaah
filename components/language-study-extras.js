import {BusuuLevelLink,BusuuLevelNote} from "@/components/busuu-level-link";
import SectionArt from "@/components/section-art";
import Link from "next/link";
import VideoPlayer from "@/components/video-player";
import {frenchTV5,levels,languageVideos} from "@/lib/data/french-learning";

const at={ar:0,en:1,fr:2};
const byLevel={
 A1:["عرّف بنفسك وتمرّن على التحية والأرقام.","Introduce yourself and practise greetings and numbers.","Présentez-vous et entraînez-vous à saluer et à compter."],
 A2:["صف يومك واطلب ما تحتاجه في مواقف مألوفة.","Describe your day and make requests in familiar situations.","Décrivez votre journée et faites une demande dans une situation familière."],
 B1:["احكِ تجربة، ثم لخّص الفكرة الرئيسية لمقطع قصير.","Tell a story, then summarise the main idea of a short clip.","Racontez une expérience, puis résumez l’idée d’un court extrait."],
 B2:["قارن بين رأيين وادعم رأيك بمثال.","Compare two viewpoints and support your opinion with an example.","Comparez deux points de vue et illustrez votre avis par un exemple."],
 C1:["لخّص مادة مطوّلة وناقش حججها بلغة دقيقة.","Summarise a longer source and discuss its arguments precisely.","Résumez une source longue et discutez ses arguments avec précision."],
};
const text=(locale,ar,en,fr)=>[ar,en,fr][at[locale]??0];
const out=(href,label)=><a className="card-action" href={href} target="_blank" rel="noopener noreferrer">{label} ↗</a>;

export function LanguageVideoGuide({language,locale="ar"}){
 const videos=languageVideos[language];
 if(!videos)return null;
 return <section className="language-extra" aria-labelledby="language-videos"><h2 id="language-videos">{text(locale,"فيديوهات مختارة","Selected videos","Vidéos sélectionnées")}</h2>
 <p>{text(locale,"مقاطع مساندة من أصحابها على يوتيوب. إذا لم يعمل المشغّل، افتح المقطع من رابطه المباشر.","Supplementary videos from YouTube. If the player does not load, open the video directly.","Vidéos complémentaires sur YouTube. Si le lecteur ne se charge pas, ouvrez la vidéo directement.")}</p>
 <div className="language-video-grid">{videos.map(([id,...titles])=><VideoPlayer key={id} videoId={id} title={titles[at[locale]]} linkLabel={text(locale,"شاهد على YouTube","Watch on YouTube","Voir sur YouTube")}/>)}</div>
 </section>;
}

export default function FrenchLearning({locale="ar"}){
 const i=at[locale],label=(...copy)=>text(locale,...copy),p=locale==="ar"?"":"/"+locale;
 return <section className="section container">
  <SectionArt name="french" className="guide-cover french-course-cover"/>
  <div className="section-heading"><span className="section-eyebrow">A1 · A2 · B1 · B2 · C1</span><h2>{label("ابدأ من مستواك","Start at your level","Commencez à votre niveau")}</h2>
  <p>{label("تمارين TV5MONDE بروابط مباشرة وواجهة عربية من A1 إلى B2. لمستوى C1، استخدم Busuu؛ قسم C1 في TV5MONDE لا يعرض تمارين حالياً.","TV5MONDE exercises have direct links and an Arabic interface from A1 to B2. For C1, use Busuu; the TV5MONDE C1 category has no exercises listed.","Accédez aux exercices de TV5MONDE en interface arabe du niveau A1 au B2. Pour le C1, utilisez Busuu : la catégorie C1 de TV5MONDE ne propose pas d’exercice.")}</p></div>
  <div className="launch-guide-grid french-levels">{levels.map(level=><article className="detail-panel language-card-with-busuu" key={level}><h3>{level}</h3><p>{byLevel[level][i]}</p>
  {frenchTV5[level]?out(frenchTV5[level],label("تمارين TV5MONDE بالواجهة العربية","TV5MONDE exercises (Arabic interface)","Exercices TV5MONDE en interface arabe")):null}<BusuuLevelLink language="french" level={level} locale={locale}/></article>)}</div>
  <BusuuLevelNote locale={locale}/>
  <LanguageVideoGuide language="french" locale={locale}/>
  <div className="inline-cta"><div><h3>{label("دليل امتحانات الفرنسية","French exam guide","Guide des examens de français")}</h3><p>{label("DELF وDALF وTCF: اعرف الفرق وراجع جهات الحجز الرسمية.","Compare DELF, DALF and TCF and check official booking options.","Comparez le DELF, le DALF et le TCF et consultez les modalités d’inscription officielles.")}</p></div>
    <Link className="button button-outline" href={p+"/language-tests/french-tests"}>{label("افتح دليل الامتحانات","Open the exam guide","Ouvrir le guide des examens")}</Link></div>
 </section>;
}
