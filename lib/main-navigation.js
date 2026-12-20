import {studyLevels} from "./study-levels.js";

export function mainNavigation(locale="ar"){
 const language={ar:0,en:1,fr:2}[locale]??0;
 const l=(ar,en,fr)=>[ar,en,fr][language];
 const path=href=>(locale==="ar"?"":"/"+locale)+href;
 return [
  {label:l("المنح الدراسية","Scholarships","Bourses"),items:[
   [l("كل المنح الدراسية","All scholarships","Toutes les bourses"),path("/opportunities?category=scholarship")],
   ...studyLevels.map(([key,...labels])=>[labels[language],path("/opportunities?category=scholarship&level="+key)])
  ]},
  {label:l("استكشف الفرص","Explore","Explorer"),items:[
   [l("كل الفرص","All opportunities","Toutes les opportunités"),path("/opportunities")],
   [l("طلاب الثانوي","Secondary-school guide","Guide pour le secondaire"),path("/secondary")],
   [l("برامج التبادل","Exchange programmes","Programmes d’échange"),path("/exchanges")],
   [l("التدريب","Training","Formations"),path("/opportunities?category=training")],
   [l("التطوع","Volunteering","Bénévolat"),path("/opportunities?category=volunteering")],
   [l("المؤتمرات","Conferences","Conférences"),path("/opportunities?category=conference")],
  ]},
  {label:l("فرص ليبيا","Libya opportunities","En Libye"),href:path("/libya")},
  {label:l("التعلّم","Learning","Apprendre"),items:[
   [l("مركز اللغات","Languages","Langues"),path("/languages")],
   [l("اللغة الفرنسية","French","Français"),path("/languages/french")],
   [l("اختبارات اللغة","Language exams","Examens de langue"),path("/language-tests")],
   [l("التكوين المهني في ألمانيا","Apprenticeships in Germany","Formation en Allemagne"),path("/ausbildung")],
   [l("الأكاديمية","Academy","Académie"),path("/academy")]
  ]},
  {label:l("التقديم","Application Lab","Candidatures"),items:[
   [l("مختبر التقديم","Application Lab","Atelier de candidature"),path("/career")],
   [l("خطاب الدافع","Motivation letter","Lettre de motivation"),path("/career/motivation-letter")],
   [l("السيرة الذاتية","CV","CV"),path("/career/cv")],
  ]},
  {label:l("الباحثون","Research","Recherche"),href:path("/research")},
  {label:l("تواصل معنا","Contact","Contact"),href:path("/contact")},
 ];
}
