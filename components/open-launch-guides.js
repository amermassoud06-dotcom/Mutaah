import {getPublishedOpportunities} from "@/lib/opportunities-repository";
import {PublicOpportunityCard} from "@/components/opportunities-catalogue";
import {calls,callDate,callExpired} from "@/lib/data/research-calls";
import {busuuCourses} from "@/lib/data/french-learning";
import SectionArt from "@/components/section-art";
import Link from "next/link";
import {publicProgrammeGuides,programmeHref,programmeLabels} from "@/lib/data/programme-guides";

const pick = (list, lg) => list[{ar:0,en:1,fr:2}[lg] ?? 0];
const links = {
 embassy:"https://ly.usembassy.gov/education/",
 ielts:"https://ielts.org/test-centres",ieltsLy:"https://www.britishcouncil.ly/en/exam/ielts/book-test",
 cambridge:"https://www.cambridgeenglish.org/find-a-centre/find-an-exam-centre/",cambridgeLy:"https://www.britishcouncil.ly/en/exam/cambridge/dates-costs-locations",
 toefl:"https://www.ets.org/toefl/test-takers/ibt/register/how-to-register.html",toeflLy:"https://www.ets.org/toefl/test-takers/ibt/where-to-test/country-list.html",
 goethe:"https://www.goethe.de/en/spr/kup/prf.html",french:"https://www.france-education-international.fr/actions/centres-examen",frenchLy:"https://www.campusfrance.org/fr/espaces/libye-tripoli"
};
const external=(href,text)=><a className="card-action" href={href} target="_blank" rel="noopener noreferrer">{text} ↗</a>;
const panel=(title,text,href,label)=><article className="detail-panel"><h3>{title}</h3><p>{text}</p>{href ? external(href,label):null}</article>;

export async function ExchangeGuide({locale="ar",secondary=false}) {
 const l=(...a)=>pick(a,locale);
 const exchanges=secondary?null:await getPublishedOpportunities({category:"exchange",limit:24});
 return <div className="launch-guide-section">
  <p>{l("نعرض هنا برامج تقبل الليبيين فقط، ونبيّن هل التقديم مفتوح أو مغلق.","We list only programmes that accept Libyan applicants and indicate whether applications are open or closed.","Nous présentons uniquement des programmes accessibles aux candidats libyens et précisons si les candidatures sont ouvertes ou closes.")}</p>
  <div className="launch-guide-grid">
  {Object.entries(publicProgrammeGuides).filter(([,guide])=>guide.group===(secondary?"secondary":"exchanges")).map(([slug,guide])=><article className="detail-panel" key={slug}><Link className="opportunity-visual-link" href={programmeHref(locale,slug)}><SectionArt name={secondary?"secondary":"exchanges"}/><h3>{guide.title[locale]}</h3><p>{guide.card[locale]}</p><span className="card-action">{programmeLabels[locale].read} <span aria-hidden="true">{locale==="ar"?"←":"→"}</span></span></Link></article>)}
  </div>
  {exchanges?.items.length?<div className="resource-grid intl-opportunities">{exchanges.items.map(item=><PublicOpportunityCard key={item.id} item={item} locale={locale}/>)}</div>:null}
  {!secondary&&!exchanges?.items.length&&!Object.values(publicProgrammeGuides).some(g=>g.group==="exchanges")?<p>{l("لا توجد حالياً دعوة تبادل منشورة هنا بأهلية مؤكدة للمتقدمين الليبيين.","No exchange call with confirmed eligibility for Libyan applicants is listed here right now.","Aucun appel d’échange dont l’admissibilité des candidats libyens est confirmée n’est publié ici pour le moment.")}</p>:null}
  <p>{external(links.embassy,l("تابع صفحة التعليم في السفارة الأمريكية لدى ليبيا","Follow the U.S. Embassy Libya education page","Suivre la rubrique éducation de l’ambassade des États-Unis en Libye"))}</p>
 </div>;
}

export function BookingGuide({locale="ar",only}) {
 const l=(...a)=>pick(a,locale);
 const exams=[
  ["ielts","IELTS",links.ielts,links.ieltsLy,l("حجز IELTS في ليبيا","Book IELTS in Libya","Réserver l’IELTS en Libye")],
  ["cambridge-english","Cambridge English",links.cambridge,links.cambridgeLy,l("المراكز والدورات في ليبيا","Libya centres and sessions","Centres et sessions en Libye")],
  ["toefl","TOEFL iBT",links.toefl,links.toeflLy,l("تحقق من التوفر في ليبيا","Check Libya availability","Vérifier la disponibilité en Libye")],
  ["duolingo-english-test","Duolingo English Test","https://englishtest.duolingo.com/",null,l("اختبار عبر الإنترنت؛ لا يوجد حجز مركز محلي هنا.","Online exam; no local centre booking is listed here.","Test en ligne ; aucune réservation en centre local n’est indiquée ici.")],
  ["ef-set","EF SET","https://www.efset.org/",null,l("تقييم إلكتروني؛ ليس حجز امتحان محلي.","Online assessment, not a local exam booking.","Évaluation en ligne, pas une réservation locale.")],
  ["goethe-zertifikat","Goethe-Zertifikat",links.goethe,null,l("لم نتأكد من حجز معتمد داخل ليبيا.","Local booking in Libya not verified.","Réservation en Libye non vérifiée.")],
  ["french-tests","DELF · DALF · TCF",links.french,links.frenchLy,l("استفسار محلي: Campus France Libya (ليس حجزاً)","Local advice: Campus France Libya (not booking)","Conseil local : Campus France Libye (pas une réservation)")]
 ];
 const selected=only?exams.filter(([slug])=>slug===only):exams;
 if(!selected.length)return null;
 return <section className="launch-guide-section" id="exam-booking"><h2>{l("المراكز والحجز الرسمي","Official exam booking","Centres et inscriptions officiels")}</h2>
 <p>{l("افحص نوع الاختبار الذي تطلبه الجامعة، ثم تحقق من المواعيد والرسوم عند الجهة الرسمية.","Confirm which test your university accepts, then check dates and fees with the official provider.","Confirmez le test accepté par votre établissement, puis vérifiez les dates et les tarifs auprès de l’organisme officiel.")}</p>
 <div className="launch-guide-grid">{selected.map(([slug,title,world,local,localLabel])=><article className="detail-panel" key={slug}><h3>{title}</h3><p>{external(world,l("المسار الرسمي العام","Official global route","Accès officiel international"))}</p>{local? <p>{external(local,localLabel)}</p>:<p>{localLabel}</p>}</article>)}</div></section>;
}

export function ReadingGuide({locale="ar"}) {
 const l=(...a)=>pick(a,locale);
 return <section className="launch-guide-section" id="reading-practice"><h2>{l("موارد إضافية اختيارية","Optional practice resources","Ressources de pratique facultatives")}</h2>
 <div className="launch-guide-grid">
 {panel("Busuu",l("تطبيق اختياري لدروس قصيرة وممارسة إضافية. يتطلب حسابًا منفصلًا لدى Busuu، وبعض الميزات مدفوعة.","An optional app for short lessons and extra practice. Busuu requires its own account, and some features are paid.","Une application facultative pour des leçons courtes et des exercices. Un compte Busuu est requis et certaines fonctions sont payantes."),busuuCourses.english,l("جرّب Busuu","Try Busuu (Arabic interface)","Essayer Busuu (interface arabe)"))}
 <article className="detail-panel"><h3><bdi>News in Levels</bdi></h3>
 <p>{l("اختر مستوى من News in Levels، ثم اقرأ الخبر واستمع إليه بالإنجليزية على موقعه الأصلي. الأرقام الثلاثة مستويات الناشر وليست معادلات CEFR.","Choose a News in Levels article, then read and listen on the publisher’s site. Its three levels are not CEFR equivalents.","Choisissez un article de News in Levels, puis lisez et écoutez sur le site de l’éditeur. Ses trois niveaux ne correspondent pas au CECR.")}</p>
 <ul>{[1,2,3].map(n=><li key={n}>{external("https://www.newsinlevels.com/level/level-"+n+"/",l("المستوى","Level","Niveau")+" "+n)}</li>)}</ul></article>
 </div>
 <article className="detail-panel launch-guide-section"><span className="launch-eyebrow">{l("درس متاح الأصلي","Original MUTAAH lesson","Leçon originale de MUTAAH")}</span>
 <h3>{l("من خبر قصير إلى مفردات تستخدمها","Turn one news story into active vocabulary","Tirer du vocabulaire d’un article court")}</h3>
 <ol><li>{l("اقرأ من دون قاموس واكتب الفكرة في جملة.","Read without a dictionary; write the main idea in one sentence.","Lisez sans dictionnaire et résumez l’idée en une phrase.")}</li><li>{l("استمع وسجّل ثلاث عبارات قابلة للاستخدام، لا كلمات منفصلة.","Listen and note three reusable phrases, not isolated words.","Écoutez et notez trois expressions réutilisables, pas des mots isolés.")}</li><li>{l("أغلق الخبر وسجّل ملخصاً صوتياً من 30 ثانية.","Close the article and record a 30-second summary.","Fermez l’article et enregistrez un résumé de 30 secondes.")}</li></ol>
 <p>{l("فيديو اختياري، الشرح بالعربية: خطة تعلم الإنجليزية في 30 دقيقة يومياً. لا يعتمد الدرس عليه.","Optional video in Arabic: a 30-minute daily routine. The practice above does not require the video.","Vidéo facultative en arabe : une routine de 30 minutes par jour. L’exercice ci-dessus ne dépend pas de la vidéo.")}</p>
 {external("https://www.youtube.com/watch?v=G-nNpP1kKw4",l("شاهد الفيديو","Watch on YouTube","Voir sur YouTube"))}
 </article></section>;
}

export function ResearchLaunch({locale="ar",selectedType="all",selectedBase="all",selectedStage="all",query=""}) {
 const l=(...a)=>pick(a,locale);
 const path=locale==="ar"?"/research":"/"+locale+"/research";
 const items=calls.filter(x=>(selectedType==="all"||x.type===selectedType)&&(selectedStage==="all"||x.stage===selectedStage||x.stage==="all-stages")&&(!query||[x.title,...x.info].join(" ").toLowerCase().includes(query.toLowerCase())));
 return <div className="launch-guide-section" id="research-opportunities">
 <h2>{l("فرص الباحثين","Opportunities for researchers","Opportunités pour les chercheurs")}</h2>
 <p>{l("زمالات وتمويل ودعوات للمشاركة، للباحثين في الجامعات الليبية وفي الخارج. راجع شرط مقر العمل والمضيف والموعد من المنظم.","For researchers based at Libyan universities and abroad. Check work-location, host and deadline conditions with each organizer.","Pour les chercheurs des universités libyennes et de l’étranger. Vérifiez les conditions d’affiliation, d’accueil et de date auprès des organisateurs.")}</p>
 <form className="launch-search" action={path+"#research-opportunities"}><div className="launch-search-filters">
 <label>{l("التخصص أو الاسم","Discipline or name","Discipline ou nom")}<input name="researchQ" type="search" maxLength={80} defaultValue={query}/></label>
 <label>{l("نوع الفرصة","Type","Type")}<select name="call" defaultValue={selectedType}><option value="all">{l("الكل","All","Tous")}</option><option value="fellowship">{l("زمالة","Fellowship","Bourse de recherche")}</option><option value="grant">{l("تمويل","Funding","Financement")}</option><option value="abstract">{l("مؤتمر ودعوة ملخصات","Conference / abstracts","Conférence / résumés")}</option></select></label>
 <label>{l("المرحلة","Career stage","Étape de carrière")}<select name="stage" defaultValue={selectedStage}><option value="all">{l("الكل","All","Toutes")}</option><option value="early">{l("بدايات ما بعد الدكتوراه","Early post-PhD","Début après le doctorat")}</option><option value="faculty">{l("أعضاء هيئة التدريس","Faculty","Enseignants-chercheurs")}</option></select></label>
 <button className="button button-primary">{l("عرض النتائج","Show results","Voir les résultats")}</button></div></form>
 <div className="launch-guide-grid launch-guide-section">{items.map(x=><article className="detail-panel" key={x.slug}>
 <Link className="opportunity-visual-link" href={path+"/calls/"+x.slug}>
 <SectionArt name="research"/><span className="launch-eyebrow">{callExpired(x)?l("انقضى الموعد","Deadline passed","Date dépassée"):callDate(x,locale)}</span><h3 lang="en">{x.title}</h3><p>{pick(x.info,locale)}</p><span className="card-action">{l("تفاصيل الفرصة ←","View call →","Voir l’appel →")}</span></Link>
 </article>)}</div>
 {!items.length ? <p>{l("لا توجد نتائج مطابقة. جرّب نوعاً آخر أو بحثاً أقصر.","No results match. Try another category or a shorter search.","Aucun résultat. Essayez un autre type ou une recherche plus courte.")}</p>:null}
 <h2>{l("مراجع العمل الأكاديمي","Academic toolkit","Outils pour la recherche")}</h2>
 <div className="launch-guide-grid">
 {panel("Think. Check. Submit.",l("قبل إرسال البحث، تحقق من هيئة التحرير والفهرسة والرسوم وسياسة التحكيم.","Check a journal’s editors, indexing, charges and peer review before submitting.","Vérifiez le comité éditorial, l’indexation, les frais et l’évaluation avant de soumettre."),"https://thinkchecksubmit.org/journals/",l("قائمة التحقق","Journal checklist","Liste de contrôle"))}
 {panel("COPE",l("مرجع لممارسات النزاهة والنشر، مثل تضارب المصالح والتصحيحات.","Publication ethics: conflicts of interest, corrections and editorial practice.","Éthique de publication : conflits d’intérêts, corrections et pratiques éditoriales."),"https://publicationethics.org/core-practices",l("مبادئ النشر","Core practices","Pratiques essentielles"))}
 {panel("EU Funding & Tenders",l("أداة للعثور على شركاء في الاتحادات البحثية، ليست إعلان تمويل. تحقق من شرط كل دعوة.","Find research consortium partners; this is not a funding call. Confirm conditions in each call.","Recherchez des partenaires de consortium ; ce n’est pas un appel à financement. Vérifiez les conditions de chaque appel."),"https://ec.europa.eu/info/funding-tenders/opportunities/portal/screen/how-to-participate/partner-search",l("البحث عن شركاء","Find partners","Chercher des partenaires"))}
 </div>
 <article className="detail-panel launch-guide-section">
 <span className="launch-eyebrow">{l("تدريب متاح الأصلي","Original MUTAAH exercise","Exercice original de MUTAAH")}</span>
 <h3>{l("جهّز ملخصاً يقدر المضيف يقيّمه","Prepare a research abstract a host can assess","Préparer un résumé qu’un hôte peut évaluer")}</h3>
 <p>{l("ابدأ بسؤال محدد. اكتب ما البيانات المتاحة ومن يملك حق استخدامها، ثم اذكر المنهج والنتيجة المتوقعة وحداً واحداً للدراسة. فرّق بين نتائج تملكها فعلاً وما تقترح اختباره.","State one research question, the data you can lawfully access, your method, the expected output and one limitation. Distinguish existing results from work you propose.","Indiquez une question, les données accessibles légalement, la méthode, le résultat attendu et une limite. Distinguez vos résultats des travaux envisagés.")}</p>
 <p>{l("للزمالة: أضف لماذا هذا المختبر بالذات، ما الذي تستطيع إنجازه أثناء الزيارة، وكيف سيستفيد فريقك بعد العودة أو عبر تعاون مستمر.","For a fellowship: name the specific host capability you need, what you can complete during the visit, and how your team will use the results after the visit or through ongoing collaboration.","Pour une bourse, précisez la compétence de l’hôte, le travail réalisable pendant le séjour et l’usage des résultats par votre équipe après le séjour ou dans la collaboration.")}</p>
 </article>
 <p><Link className="card-action" href={locale==="ar"?"/career":"/"+locale+"/career"}>{l("مختبر التقديم: السيرة الذاتية وخطاب الدافع","Application Lab: CV and motivation letter","Atelier de candidature : CV et lettre de motivation")} →</Link></p>
 </div>;
}
