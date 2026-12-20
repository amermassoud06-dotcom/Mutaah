import Link from "next/link";
import SectionArt from "@/components/section-art";

const routes=[
 ["/secondary","فرص المرحلة الثانوية","Secondary-school opportunities","Opportunités du secondaire","تعرّف إلى البرامج وشروط المشاركة.","Explore programmes and see how to apply.","Découvrez les programmes et les démarches."],
 ["/exchanges","برامج التبادل","Exchange programmes","Programmes d’échange","اكتشف برامج التبادل الأكاديمي والثقافي.","Explore academic and cultural exchanges.","Découvrez les échanges académiques et culturels."],
 ["/opportunities?category=scholarship","المنح الدراسية","Scholarships","Bourses d’études","تصفّح الفرص وشروطها قبل التقديم.","Find scholarships and check their requirements.","Trouvez des bourses et vérifiez leurs conditions."],
 ["/ausbildung","التكوين المهني في ألمانيا","Apprenticeships in Germany","Formation professionnelle en Allemagne","افهم المسار واللغة المطلوبة.","Understand the route and its language requirements.","Comprenez le parcours et ses exigences linguistiques."],
 ["/languages/english","اللغة الإنجليزية","English","Anglais","تدرّب على القراءة والاستماع حسب مستواك.","Practise reading and listening at your level.","Entraînez-vous à lire et à écouter à votre niveau."],
 ["/languages/german","اللغة الألمانية","German","Allemand","ابدأ مع طريق نيكو وتدرّج من A1 إلى C1.","Start with Nicos Weg and progress from A1 to C1.","Commencez avec Nicos Weg et progressez du niveau A1 au niveau C1."],
 ["/languages/french","اللغة الفرنسية","French","Français","ابدأ من مستواك مع TV5MONDE وBusuu.","Start at your level with TV5MONDE and Busuu.","Commencez à votre niveau avec TV5MONDE et Busuu."],
 ["/career/motivation-letter","خطاب الدافع","Motivation letter","Lettre de motivation","اكتب خطابك بأمثلة وخطوات واضحة.","Write your letter using examples and practical steps.","Rédigez votre lettre à l’aide d’exemples et d’étapes pratiques."],
 ["/career/cv","السيرة الذاتية","CV","CV","جهّز سيرتك وتعرّف إلى Europass.","Prepare your CV and learn when to use Europass.","Préparez votre CV et découvrez quand utiliser Europass."],
 ["/research","بوابة الباحثين","Research Hub","Portail de recherche","اكتشف الزمالات والتمويل والدعوات العلمية.","Explore fellowships, funding and research calls.","Explorez les bourses, financements et appels scientifiques."],
];
const art=["secondary","exchanges","scholarships","ausbildung","english","german","french","letter","cv","research"];
export default function HomePathways({locale="ar"}) {
 const i=locale==="fr"?3:locale==="en"?2:1;
 const labels={ar:["استكشف متاح","اختر ما تحتاجه اليوم"],en:["Explore MUTAAH","Find what you need today"],fr:["Explorer MUTAAH","Trouvez ce dont vous avez besoin"]}[locale];
 return <section className="section container"><div className="section-heading"><span className="section-eyebrow">{labels[0]}</span><h2>{labels[1]}</h2></div>
 <div className={locale==="ar"?"launch-guide-grid arabic-pathway-grid":"launch-guide-grid"}>{routes.map(([path,...copy],index)=><Link key={path} className="pathway-card illustrated-pathway" href={(locale==="ar"?"":"/"+locale)+path}>
 <SectionArt name={art[index]}/><div className="illustrated-pathway-copy"><h3>{copy[i-1]}</h3><p>{copy[i+2]}</p><span className="card-action" aria-hidden="true">{locale==="ar"?"استكشف ←":"→"}</span></div></Link>)}</div>
 </section>;
}
