import {busuuCourses} from "@/lib/data/french-learning";

const copy={
 ar:{pick:"اختر مستوى",note:"روابط Busuu تفتح صفحة الدورة بواجهة عربية. اختر مستواك داخل Busuu؛ الدروس تتطلب حسابًا عندهم وبعض الميزات مدفوعة."},
 en:{pick:"Choose level",note:"Busuu links open the Arabic course page. Select your level on Busuu; lessons require a separate account and some features are paid."},
 fr:{pick:"Choisir le niveau",note:"Les liens ouvrent le cours Busuu en arabe. Choisissez votre niveau sur Busuu ; les leçons nécessitent un compte distinct et certaines fonctions sont payantes."},
};

export function BusuuLevelLink({language,level,locale="ar"}){
 const href=busuuCourses[language];
 if(!href)return null;
 return <div className="busuu-level-row">
  <a className="card-action busuu-level-link" href={href} data-busuu-level={level} target="_blank" rel="noopener noreferrer">
   <bdi>Busuu</bdi><span aria-hidden="true">·</span>{copy[locale].pick} <bdi>{level}</bdi><span aria-hidden="true">↗</span>
  </a>
 </div>;
}

export function BusuuLevelNote({locale="ar"}){
 return <p className="small-muted busuu-level-note">{copy[locale].note}</p>;
}
