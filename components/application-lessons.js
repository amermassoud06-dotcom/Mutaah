import Link from "next/link";

const copy = {
  ar: {
    lang:"ar", name:"دروس متاح للتقديم", intro:"دروسان أصليان من متاح. لا حساب ولا رفع مستندات.",
    motivation:"اكتب خطاب دافع تدعمه أدلة", cv:"جهّز سيرة ذاتية للمنحة",
    checks:"قبل الإرسال", practice:"جرّب بنفسك", example:"مثال افتراضي للتعلّم، لا للنسخ",
    motivationSteps:[
      "ابدأ من السؤال وحدّ الكلمات. اختر هدفًا محددًا بدل إعادة سرد سيرتك.",
      "قدّم دليلًا واحدًا: ما المشكلة؟ ماذا فعلت بنفسك؟ كيف عرفت أن طريقتك أفادت؟ اذكر ما تستطيع إثباته فقط.",
      "اربط الدليل بعنصر موثّق واحد في البرنامج، مثل مساق أو مشروع. اختم بخطوة واقعية ستنفّذها بعده."
    ],
    motivationExample:"بدل «أنا شغوف بالتعليم»: عندما تطوّعت في مكتبة الحي، جرّبت بطاقات مراجعة مع مجموعة صغيرة. لم أقس أثرها على الدرجات، لكنني لاحظت أين تعثّر الطلاب. أريد أن أتعلم تصميم تقييم أفضل لأختبر تلك الملاحظة.",
    motivationPractice:"اكتب أربع جمل: هدفك، موقف حقيقي، ما فعلته، وكيف سيساعدك البرنامج. اقرأ الإعلان مجددًا واحذف أي جملة تصلح للتقديم لأي جهة.",
    motivationCheck:"راعِ حدّ الكلمات، واذكر الاسم الصحيح للبرنامج، واتبع قواعد الجهة بشأن أصالة الإجابات واستخدام الذكاء الاصطناعي.",
    cvSteps:[
      "اقرأ الشروط أولًا: اتبع القالب وعدد الصفحات ولغة المستند إذا حدّدتها الجهة. استخدم Europass إذا طُلب منك.",
      "ابدأ بالتعليم والمشروعات ذات الصلة إن كانت خبرتك قليلة. اذكر مؤسستك وتواريخك ودورك، وأضف مهارات اللغة أو البحث المطلوبة فقط.",
      "صغ كل نقطة بفعل واضح ومهمة ونتيجة قابلة للإثبات. رتّب الخبرات من الأحدث، ولا تضف صورة أو رقم وثيقة أو بيانات شخصية لا يطلبها الإعلان."
    ],
    cvExample:"بدل «عملت في فريق مشروع»: نسّقت جمع البيانات لمشروع جامعي، وراجعت 38 سجلًا وكشفت 5 سجلات مكررة قبل التحليل.",
    cvPractice:"اختر شرطًا واحدًا من المنحة وأعد صياغة تجربة تثبته. إذا لم يكن لديك رقم موثوق، صف مخرج العمل بدل اختراع رقم.",
    cvCheck:"تأكّد من تطابق التواريخ والأسماء، وأن الملف قابل للقراءة والبحث. إذا طلبت الجهة PDF فافتحه بعد الحفظ للتأكد من ظهور النص والروابط.",
    other:"مستندات أخرى",
    misc:[["البيان الشخصي","اختر تجربة توضّح كيف تغيّر فهمك؛ وضّح قرارك واربطه بالخطوة التالية."],["خطاب التوصية","اطلب من الموصي مبكّرًا وأرسل له الموعد والتعليمات؛ الموصي يكتب ويقدّم خطابه بنفسه."]],
    official:"دليل Europass الرسمي (بالإنجليزية)", videos:"فيديوهات إضافية بالعربية", video1:"سيرة المنح: شرح Europass وأمثلة", video2:"فيديو إضافي للتقديم والسيرة الذاتية",
  },
  en: {
    lang:"en", name:"MUTAAH application mini-lessons", intro:"Two original lessons. No account or document upload needed.",
    motivation:"Write a motivation letter with evidence", cv:"Build a scholarship CV",
    checks:"Before you submit", practice:"Try it yourself", example:"Fictional example for practice, not a template to copy",
    motivationSteps:[
      "Start with the exact prompt and word limit. Pick one clear goal rather than retelling your CV.",
      "Use one piece of evidence: what problem did you notice, what did you do, and what can you honestly say happened?",
      "Connect that evidence to one specific feature you have verified, such as a module or project. End with a realistic next step."
    ],
    motivationExample:"Instead of “I am passionate about education”: “While volunteering at my local library, I tried revision cards with a small group. I did not measure grades, but I noticed where students got stuck. I want to learn how to design a better assessment and test that observation.”",
    motivationPractice:"Draft four sentences: your goal, a real situation, your action, and how the programme will help. Remove any sentence that could go to any programme unchanged.",
    motivationCheck:"Recheck the prompt, programme name and word count. Follow the funder’s rules on authorship and AI use.",
    cvSteps:[
      "Read the call first. Follow any required format, page limit and language. Use Europass when the call requires it.",
      "If you have little work experience, lead with education and relevant projects. Give the institution, dates, and your actual role.",
      "Write bullets with an action and a verifiable output. List recent work first and omit photos, ID numbers and other personal details unless specifically required."
    ],
    cvExample:"Instead of “worked in a project team”: “Coordinated data collection for a university project, reviewed 38 records and flagged five duplicates before analysis.”",
    cvPractice:"Choose one criterion and rewrite a real experience against it. Describe your output if you do not have a verified number.",
    cvCheck:"Check names, dates and links, and that the file is searchable. If a PDF is required, open it after export.",
    other:"Other application documents",
    misc:[["Personal statement","Describe an experience that changed how you think. Explain what you decided, what you learned and how it informs your next step."],["Recommendation letter","Ask early and share the deadline and instructions. Your referee writes and submits their own letter."]],
    official:"Official Europass CV guide", videos:"Optional videos (Arabic audio)", video1:"Scholarship CV: Europass walkthrough", video2:"Additional video on applications and CVs",
  },
  fr: {
    lang:"fr", name:"Mini-leçons de candidature MUTAAH", intro:"Deux leçons originales. Aucun compte ni dépôt de document requis.",
    motivation:"Rédiger une lettre de motivation étayée", cv:"Préparer un CV de candidature à une bourse",
    checks:"Avant l’envoi", practice:"À vous de jouer", example:"Exemple fictif pour s’exercer, à ne pas recopier",
    motivationSteps:[
      "Relisez la consigne exacte et la limite de mots. Choisissez un objectif clair au lieu de raconter tout votre CV.",
      "Appuyez-vous sur un fait : quel problème avez-vous remarqué, qu’avez-vous fait et quel résultat pouvez-vous réellement justifier ?",
      "Reliez cette expérience à un élément précis et vérifié du programme, comme un cours ou un projet. Terminez par une prochaine étape réaliste."
    ],
    motivationExample:"Au lieu de « Je suis passionnée par l’éducation » : « Bénévole à la bibliothèque de mon quartier, j’ai testé des cartes de révision avec un petit groupe. Je n’ai pas mesuré les notes, mais j’ai repéré les difficultés récurrentes. Je souhaite apprendre à concevoir une meilleure évaluation pour vérifier cette observation. »",
    motivationPractice:"Écrivez quatre phrases : votre objectif, une situation réelle, votre action et l’apport du programme. Supprimez toute phrase utilisable telle quelle dans n’importe quelle candidature.",
    motivationCheck:"Vérifiez la consigne, le nom du programme et le nombre de mots. Respectez les règles du financeur concernant l’originalité et l’utilisation de l’IA.",
    cvSteps:[
      "Consultez l’appel : respectez le format, la longueur et la langue exigés. Utilisez Europass si l’appel le demande.",
      "Si vous avez peu d’expérience professionnelle, commencez par la formation et les projets pertinents. Indiquez les dates, l’établissement et votre rôle précis.",
      "Pour chaque expérience, indiquez une action et un résultat vérifiable. Classez les expériences de la plus récente à la plus ancienne. Évitez les données personnelles non demandées."
    ],
    cvExample:"Au lieu de « Travail en équipe sur un projet » : « Coordination de la collecte de données d’un projet universitaire, vérification de 38 dossiers et signalement de cinq doublons avant analyse. »",
    cvPractice:"Choisissez un critère de sélection et reformulez une expérience réelle qui l’illustre. Si vous n’avez pas de chiffre vérifié, décrivez le résultat obtenu.",
    cvCheck:"Vérifiez les noms, les dates, les liens et la possibilité de rechercher du texte dans le fichier. Si un PDF est demandé, ouvrez-le après l’export.",
    other:"Autres documents de candidature",
    misc:[["Déclaration personnelle","Décrivez une expérience qui a changé votre façon de penser, ce que vous avez décidé et ce que vous en avez appris."],["Lettre de recommandation","Sollicitez tôt votre référent et transmettez-lui les consignes et le délai. C’est à lui de rédiger et d’envoyer sa lettre."]],
    official:"Guide officiel Europass pour le CV", videos:"Vidéos facultatives (audio en arabe)", video1:"CV de bourse : présentation d’Europass", video2:"Vidéo complémentaire sur la candidature et le CV",
  },
};

function Lesson({id, title, steps, example, practice, checks, t}) {
  return <section className="detail-panel mt-large" id={id}>
    <h3>{title}</h3>
    <ol>{steps.map(step => <li key={step}>{step}</li>)}</ol>
    <p><strong>{t.example} :</strong> {example}</p>
    <details className="guide-fold"><summary>{t.practice}</summary><p>{practice}</p></details>
    <details className="guide-fold"><summary>{t.checks}</summary><p>{checks}</p></details>
  </section>;
}

const actions = {
  ar:{cv:"افتح دليل السيرة الذاتية والفيديوهات",motivation:"افتح دليل خطاب الدافع والفيديوهات",back:"العودة إلى مختبر التقديم",motivationVideo1:"كتابة خطاب النية خطوة بخطوة",motivationVideo2:"تمرين إضافي على كتابة خطاب النية"},
  en:{cv:"Open the CV guide and videos",motivation:"Open the motivation letter guide and videos",back:"Back to the Application Lab",motivationVideo1:"Writing a motivation letter step by step (Arabic)",motivationVideo2:"Additional motivation letter practice (Arabic)"},
  fr:{cv:"Ouvrir le guide du CV et ses vidéos",motivation:"Ouvrir le guide de la lettre de motivation et ses vidéos",back:"Retour au laboratoire de candidature",motivationVideo1:"Rédiger une lettre de motivation pas à pas (en arabe)",motivationVideo2:"Exercice complémentaire sur la lettre de motivation (en arabe)"},
};

function careerPath(locale) {
  return locale === "ar" ? "/career" : `/${locale}/career`;
}

function GuideVideo({id,label,lang}) {
  const watch={ar:"شاهد على YouTube",en:"Watch on YouTube",fr:"Regarder sur YouTube"}[lang];
  return <figure className="video-player"><div className="video-frame">
      <iframe src={`https://www.youtube-nocookie.com/embed/${id}`} title={label} loading="lazy"
        referrerPolicy="strict-origin-when-cross-origin" allow="encrypted-media; picture-in-picture; fullscreen" allowFullScreen />
    </div><figcaption><strong>{label}</strong><a className="card-action" href={`https://www.youtube.com/watch?v=${id}`} target="_blank" rel="noopener noreferrer">{watch} ↗</a></figcaption>
  </figure>;
}
const motivationReferences = [
  ["Scribd", "https://www.scribd.com/document/414161805/Sample-Motivation-Letter-for-Undergraduate-Scholarship"],
  ["Pinterest", "https://www.pinterest.com/pin/842947255287408736/"],
];

const referenceCopy = {
  ar: ["نماذج خارجية لخطاب الدافع", "لاحظ كيف يوضح المثال سبب اختيار البرنامج ويدعم الدافع بتجربة محددة. استخدم النماذج لفهم البناء، لا لنسخ النص، واتبع تعليمات المنحة.", "نموذج خطاب دافع لمنحة بكالوريوس (بالإنجليزية)", "مثال مرئي لتنسيق خطاب الدافع (بالإنجليزية)"],
  en: ["External motivation letter examples", "Look at how an example explains the choice of programme and backs up the writer’s motivation with a specific experience. Use the examples to study structure, not to copy wording, and follow the scholarship’s instructions.", "Sample motivation letter for an undergraduate scholarship (English)", "Visual example of motivation letter formatting (English)"],
  fr: ["Exemples externes de lettres de motivation", "Repérez comment un exemple justifie le choix du programme et s’appuie sur une expérience concrète. Inspirez-vous de la structure sans recopier le texte et suivez les consignes de la bourse.", "Exemple de lettre de motivation pour une bourse de premier cycle (en anglais)", "Exemple visuel de mise en page d’une lettre de motivation (en anglais)"],
};

function MotivationReferences({locale}) {
  const [title, note, ...labels] = referenceCopy[locale];
  return <section className="detail-panel mt-large" aria-labelledby="motivation-references">
    <h2 id="motivation-references">{title}</h2>
    <p>{note}</p>
    <ul>{motivationReferences.map(([source, href], index) =>
      <li key={source}><a className="card-action" href={href} target="_blank" rel="noopener noreferrer">{labels[index]} · <bdi>{source}</bdi> ↗</a></li>
    )}</ul>
  </section>;
}

export function ApplicationGuide({locale="ar", topic}) {
  const t=copy[locale] ?? copy.ar;
  const a=actions[t.lang];
  const base=careerPath(t.lang);
  const isCv=topic==="cv";
  const title=isCv?t.cv:t.motivation;
  const steps=isCv?t.cvSteps:t.motivationSteps;
  const example=isCv?t.cvExample:t.motivationExample;
  const practice=isCv?t.cvPractice:t.motivationPractice;
  const checks=isCv?t.cvCheck:t.motivationCheck;
  const videos=isCv?[["fZXNPbbXA6M",t.video1],["LHhuS7JF9Co",t.video2]]:[["FoQ6CEC0OiY",a.motivationVideo1],["__JZd8XPUVI",a.motivationVideo2]];
  return <article className="section container" lang={t.lang} dir={t.lang==="ar"?"rtl":"ltr"}>
    <Link className="card-action" href={base}>← {a.back}</Link>
    <div className="detail-panel mt-large"><h1>{title}</h1><p>{t.intro}</p></div>
    <Lesson id={topic} title={t.practice} steps={steps} example={example} practice={practice} checks={checks} t={t}/>
    {!isCv?<MotivationReferences locale={t.lang}/>:null}
    <section className="mt-large" aria-labelledby="guide-video-title">
      <h2 id="guide-video-title">{t.videos}</h2>
      <div className="guide-video-grid">{videos.map(([id, label]) => <GuideVideo key={id} id={id} label={label} lang={t.lang}/>)}</div>
      {isCv?<p id="europass"><a className="card-action" href={t.lang==="fr"?"https://europass.europa.eu/fr/create-europass-cv":"https://europass.europa.eu/en/create-europass-cv"} target="_blank" rel="noopener noreferrer">{t.official} ↗</a></p>:null}
    </section>
  </article>;
}

const entryGuides={
 en:[
 ["Motivation letter","Explain why this programme and why now.",["One precise reason for choosing the programme","One piece of evidence from your experience","What you plan to do next"],"Fictional example: a student noticed their team did not track attendance and tested a simple record. They link the experience to a module on programme evaluation rather than only saying they love community work."],
 ["Personal statement","Focus on how your experience shaped your interests and approach. Document titles vary; follow the actual prompt.",["Choose a real situation","Explain your role and what changed in your thinking","Connect it to your next academic step"],"Fictional example: a researcher revised her project question after finding that her sample did not reflect the intended group. The point is to explain the decision, not pretend the project was perfect."],
 ["Recommendation letter","Your referee writes in their own voice based on what they saw, not on your behalf.",["Ask early","Share the programme, deadline and submission method","Offer examples your referee can verify"],"Fictional example: remind your lecturer of a project they supervised and your role in it, and share the official instructions. They decide what to attest to and use the required submission channel."]
 ],
 fr:[
 ["Lettre de motivation","Expliquez pourquoi ce programme et pourquoi maintenant.",["Une raison précise de choisir le programme","Un élément concret tiré de votre expérience","Ce que vous comptez faire ensuite"],"Exemple fictif : un étudiant constate que son équipe ne suit pas les présences et teste un registre simple. Il relie cette expérience à un cours d’évaluation des programmes, plutôt que de dire seulement qu’il aime l’action communautaire."],
 ["Déclaration personnelle","Expliquez comment une expérience a façonné vos intérêts et votre manière de travailler. Les intitulés varient : suivez la consigne exacte.",["Choisissez une situation réelle","Décrivez votre rôle et ce qui a changé dans votre réflexion","Reliez-la à votre prochaine étape académique"],"Exemple fictif : une chercheuse reformule sa question après avoir constaté que son échantillon ne représentait pas le groupe visé. Il s’agit d’expliquer cette décision, non de prétendre que le projet était parfait."],
 ["Lettre de recommandation","Le référent écrit lui-même, à partir de ce qu’il a observé, et non à votre place.",["Demandez son accord tôt","Partagez le programme, le délai et le mode d’envoi","Présentez des exemples qu’il peut vérifier"],"Exemple fictif : rappelez à votre enseignant un projet qu’il a encadré et votre rôle, puis communiquez les consignes. Il choisit ce dont il peut témoigner et utilise le canal demandé."]
 ]
};
export default function ApplicationLessons({locale="ar", existingMotivationAnchor=false}) {
  const t = copy[locale] ?? copy.ar;
  const a = actions[t.lang];
  const base = careerPath(t.lang);
  const motivationAnchor=existingMotivationAnchor||t.lang!=="ar"?"motivation-lesson":"motivation-letter";
  return <section className="mt-large" aria-labelledby="application-lessons-title" lang={t.lang} dir={t.lang==="ar"?"rtl":"ltr"}>
    <h2 id="application-lessons-title">{t.name}</h2><p>{t.intro}</p>
    <div className="learning-links">
      <Link className="filter-pill" href={`${base}/motivation-letter`}>{a.motivation}</Link>
      <Link className="filter-pill" href={`${base}/cv`}>{a.cv}</Link>
    </div>
    <Lesson id={motivationAnchor} title={t.motivation} steps={t.motivationSteps} example={t.motivationExample} practice={t.motivationPractice} checks={t.motivationCheck} t={t}/>
    <p id="motivation-letters"><Link className="card-action" href={`${base}/motivation-letter`}>{a.motivation} →</Link></p>
    <Lesson id="cv" title={t.cv} steps={t.cvSteps} example={t.cvExample} practice={t.cvPractice} checks={t.cvCheck} t={t}/>
    <p id="europass"><Link className="card-action" href={`${base}/cv#europass`}>{t.official} →</Link></p>
    <details className="detail-panel guide-fold mt-large" id="eligibility-checklist" open>
      <summary>{t.lang==="ar"?"كيف تقرأ شروط التقديم؟":t.lang==="fr"?"Comment vérifier les conditions d’admission ?":"How to check application requirements"}</summary>
      <p>{t.lang==="ar"?"افتح الإعلان الرسمي للدورة. افحص الجنسية أو الإقامة، المؤهل والعمر، اللغة والمستندات، وأي ترشيح أو موعد داخلي. إذا كان الشرط غير واضح فلا تفترض أنك مؤهل.":t.lang==="fr"?"Lisez l’appel officiel. Vérifiez nationalité ou résidence, diplôme et âge, langue et pièces, ainsi que toute nomination et échéance interne. En cas de doute, ne présumez pas votre admissibilité.":"Read the official call. Check nationality or residence, degree and age, language and documents, and any nomination or internal deadline. If a requirement is unclear, don’t assume you qualify."}</p>
    </details>
    {t.lang!=="ar" ? <div className="guide-stack mt-large"><h3>{t.lang==="fr"?"Choisir le document demandé":"Choose the document requested"}</h3>{entryGuides[t.lang].map(([title,desc,steps,example],i)=><details className="detail-panel guide-fold" key={title} id={["motivation-letter","personal-statement","recommendation-letter"][i]}><summary>{title}</summary><p>{desc}</p><ol>{steps.map(step=><li key={step}>{step}</li>)}</ol><p>{example}</p>{i===0?<Link className="card-action" href={`${base}/motivation-letter`}>{a.motivation} →</Link>:null}</details>)}</div> : null}
  </section>;
}
