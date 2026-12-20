import Image from "next/image";
import Link from "next/link";

const columns=[
  [["الفرص","Opportunities","Opportunités"],[
   ["/opportunities","مركز الفرص","Opportunity directory","Répertoire des opportunités"],
   ["/libya","فرص داخل ليبيا","Opportunities in Libya","Opportunités en Libye"],
   ["/opportunities?category=summer_program","البرامج الصيفية","Summer programmes","Programmes d’été"],
  ]],
  [["التعلّم والتأهيل","Learning and skills","Apprentissage et compétences"],[
   ["/academy","الأكاديمية","Academy","Académie"],
   ["/languages/english","اللغة الإنجليزية","English","Anglais"],
   ["/languages/german","اللغة الألمانية","German","Allemand"],
   ["/languages/french","اللغة الفرنسية","French","Français"],
   ["/language-tests","اختبارات اللغة","Language exams","Examens de langue"],
  ]],
  [["المعرفة","Application and research","Candidatures et recherche"],[
   ["/career","مختبر التقديم","Application Lab","Atelier de candidature"],
   ["/research","بوابة الباحثين","Research Hub","Portail de recherche"],
   ["/about","عن متاح","About MUTAAH","À propos de MUTAAH"],
   ["/contact","تواصل معنا","Contact","Contact"],
   ["/privacy","إشعار الخصوصية","Privacy notice","Avis de confidentialité"],
   ["/terms","شروط الاستخدام","Terms of use","Conditions d’utilisation"],
  ]],
];
const copy=[
 ["منصة مستقلة انطلقت من ليبيا للطلاب والباحثين أينما كانوا. اكتشف الفرص، طور مهاراتك، واستعد للتقديم.","تخضع المعلومات والفرص للمراجعة من مصادرها الأصلية."],
 ["An independent platform founded in Libya for students and researchers everywhere. Find opportunities, build skills and prepare to apply.","We review information and opportunities against their original sources."],
 ["Une plateforme indépendante née en Libye pour les étudiants et les chercheurs, où qu’ils soient. Trouvez des opportunités, développez vos compétences et préparez vos candidatures.","Nous vérifions les informations et les opportunités auprès des sources originales."],
];

export default function SiteFooter({locale="ar"}){
 const index={ar:0,en:1,fr:2}[locale]??0;
 const prefix=index?"/"+locale:"";
 return <footer className="site-footer">
 <div className="container footer-grid">
   <div className="footer-brand-block"><div className="footer-logo-wrap"><Image src="/brand/mutaah-logo.png" alt="MUTAAH | متاح" width={170} height={170}/></div><p>{copy[index][0]}</p></div>
   {columns.map(([labels,links])=><div key={labels[0]}><h3>{labels[index]}</h3>{links.map(([href,...names])=><Link href={prefix+href} key={href}>{names[index]}</Link>)}</div>)}
 </div><div className="container footer-bottom"><span>© {new Date().getFullYear()} MUTAAH | متاح</span><span>{copy[index][1]}</span></div>
 </footer>;
}
