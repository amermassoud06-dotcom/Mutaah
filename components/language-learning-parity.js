import Link from "next/link";
import SectionHeading from "@/components/section-heading";
import LanguageTiles from "@/components/language-tiles";
import LanguageLevels from "@/components/language-levels";
import Notice from "@/components/notice";
import ResourceCard from "@/components/resource-card";
import VideoPlayer from "@/components/video-player";
import { LanguageVideoGuide } from "@/components/language-study-extras";
import { BookingGuide, ReadingGuide } from "@/components/open-launch-guides";
import { cambridgeBooks, englishPath, germanExamPractice, germanPath } from "@/lib/data/language-paths";
import { languageTests } from "@/lib/data/language-tests";
import { localizedLanguageExam } from "@/lib/data/language-exam-copy";
import { ausbildungVideo } from "@/lib/data/videos";

const languageIndex={ar:0,en:1,fr:2};
const copy=(locale,...text)=>text[languageIndex[locale]??0];
const prefix=locale=>locale==="ar"?"":"/"+locale;
const links={
 edraak:"https://www.edraak.org/programs/learning-path/encpd-vv1/",
 ielts:"https://www.ielts.org/take-a-test/preparation-resources/sample-test-questions",
 cambridge:"https://www.cambridgeenglish.org/resources/",
 trainingSearch:"https://www.make-it-in-germany.com/en/study-vocational-training/training-in-germany/find",
 trainingListings:"https://web.arbeitsagentur.de/ausbildungssuche/berufsausbildung-suche?kat=0&seite=0",
 trainingVisa:"https://www.make-it-in-germany.com/en/visa-recognition/visa-types/training",
 tripoliVisa:"https://tripolis.diplo.de/ly-ar/service/visa-einreise/2066356-2066356",
};
function External({href,children,className}){
 return <a className={className} href={href} target="_blank" rel="noopener noreferrer">{children} <span aria-hidden="true">↗</span></a>;
}
function Cta({id,title,description,href,label,primary=false,locale}){
 return <div id={id} className="inline-cta"><div><h3>{title}</h3><p>{description}</p></div><Link href={href} className={`button button-${primary?"primary":"outline"}`}>{label} <span aria-hidden="true">{locale==="ar"?"←":"→"}</span></Link></div>;
}
export function LanguageHubGuide({locale="ar"}){
 const t=(...a)=>copy(locale,...a),p=prefix(locale);
 return <>
   <SectionHeading eyebrow={t("اختر مسارك","Choose your path","Choisissez votre parcours")} title={t("الإنجليزية والألمانية والفرنسية","English, German and French","Anglais, allemand et français")} description={t("لكل لغة صفحة مستقلة ومحتوى ومراجع واختبارات خاصة بها.","Each language has its own learning page, resources and exam guide.","Chaque langue dispose de sa page d’apprentissage, de ressources et d’un guide des examens.")}/>
   <LanguageTiles locale={locale}/>
   <Cta locale={locale} title={t("تريد معرفة الاختبار المناسب؟","Which test is right for you?","Quel test vous convient ?")} description={t("قارن بين اختبارات اللغة قبل التسجيل أو دفع الرسوم.","Compare language exams before registering or paying.","Comparez les examens de langue avant de vous inscrire ou de payer.")} href={p+"/language-tests"} label={t("دليل اختبارات اللغة","Language exam guide","Guide des examens de langue")} primary/>
 </>;
}
export function EnglishGermanGuide({language,locale="ar"}){
 const t=(...a)=>copy(locale,...a),p=prefix(locale),english=language==="english";
 return <>
   {english?<div className="inline-cta english-placement"><div><h3>{t("مش عارف مستواك؟ ابدأ بإدراك","Not sure of your level? Start with Edraak","Vous hésitez sur votre niveau ? Commencez avec Edraak")}</h3><p>{t("برنامج إدراك التفاعلي يضم ستة مستويات. اختبار تحديد المستوى يوجّهك للمسار المناسب داخل البرنامج.","Edraak’s interactive programme has six levels. Its placement test helps you choose a starting point.","Le programme interactif d’Edraak propose six niveaux. Son test de positionnement vous aide à choisir par où commencer.")}</p></div><External className="button button-primary" href={links.edraak}>{t("افتح برنامج إدراك","Open Edraak (Arabic interface)","Ouvrir Edraak (interface arabe)")}</External></div>:null}
   <SectionHeading eyebrow="A1 · A2 · B1 · B2 · C1" title={english?t("اختر مستوى التعلّم","Choose your level","Choisissez votre niveau"):t("ابدأ من مستواك","Start at your level","Commencez à votre niveau")} description={english?t("تمارين الاستماع من المجلس الثقافي البريطاني، وتدريبات كامبريدج بحسب نطاق المستوى.","British Council listening and Cambridge practice by level.","Compréhension orale du British Council et exercices Cambridge par niveau."):t("برنامج طريق نيكو يغطي A1 إلى B1. ثم تنتقل إلى مواد الاستماع والفهم المتقدمة من دويتشه فيله.","Nicos Weg covers A1 to B1. Then move on to Deutsche Welle’s advanced listening and comprehension practice.","Nicos Weg couvre les niveaux A1 à B1. Poursuivez avec les exercices avancés de compréhension orale de Deutsche Welle.")}/>
   <LanguageLevels resources={english?englishPath:germanPath} language={language} locale={locale}/>
   {english?<details className="detail-panel guide-fold mt-large">
      <summary>{t("كتب كامبريدج حسب المستوى","Cambridge books by level","Livres Cambridge par niveau")}</summary>
      <p>{t("روابط مباشرة للناشر، دون نسخ غير مرخّصة.","Direct links to the publisher, no unauthorised copies.","Liens directs vers l’éditeur, sans copies non autorisées.")}</p>
      <ul>{cambridgeBooks.map(([level,title,href])=><li key={title}><bdi>{level}</bdi> · <External href={href}><bdi>{title}</bdi></External></li>)}</ul>
    </details>:<LanguageVideoGuide language="german" locale={locale}/>}
   {english?<ReadingGuide locale={locale}/>:null}
   {english?<Cta locale={locale} title={t("دليل اختبارات اللغة الإنجليزية","English exam guide","Guide des examens d’anglais")} description={t("EF SET وIELTS وTOEFL وDuolingo English Test، مع توضيح الفروق بينها.","Compare EF SET, IELTS, TOEFL and the Duolingo English Test.","Comparez EF SET, l’IELTS, le TOEFL et le Duolingo English Test.")} href={p+"/language-tests#english-exams"} label={t("استعرض الاختبارات","Explore the exams","Voir les examens")} primary/>
    :<>
      <Cta locale={locale} title={t("تستعد لامتحان غوته؟","Preparing for a Goethe exam?","Vous préparez un examen Goethe ?")} description={t("نماذج التدريب الرسمية في قسم اختبارات اللغة.","Find official practice papers in the language exam guide.","Retrouvez les sujets d’entraînement officiels dans le guide des examens.")} href={p+"/language-tests#german-exams"} label={t("نماذج الامتحانات","Practice papers","Sujets d’entraînement")} primary/>
      <Cta id="ausbildung" locale={locale} title={t("مهتم بالتدريب المهني في ألمانيا؟","Interested in vocational training in Germany?","La formation professionnelle en Allemagne vous intéresse ?")} description={t("دليل مستقل للبحث عن التدريب ومتطلبات اللغة والتأشيرة.","A separate guide to training, language requirements and visas.","Un guide distinct sur la recherche, les exigences linguistiques et le visa.")} href={p+"/ausbildung"} label={t("دليل الأوسبيلدونغ","Ausbildung guide","Guide de l’Ausbildung")}/>
    </>}
 </>;
}
export function LanguageExamGuide({locale="ar"}){
 const t=(...a)=>copy(locale,...a),p=prefix(locale);
 return <>
  <Notice tone="warning">{t("لا تفترض أن شهادة أو نتيجة اختبار واحدة مقبولة لدى جميع الجامعات أو الجهات المانحة. تحقق من متطلبات البرنامج المحدد قبل الحجز.","Not every university or funder accepts the same certificates and test results. Check your programme’s requirements before booking.","Les universités et les organismes de financement n’acceptent pas tous les mêmes certificats et résultats. Vérifiez les critères de votre programme avant de réserver.")}</Notice>
  <section id="english-exams">
  <SectionHeading eyebrow={t("تحديد المستوى والشهادات","Placement and certificates","Positionnement et certification")} title={t("اختبارات الإنجليزية","English exams","Examens d’anglais")} description={t("اختبارات تحديد المستوى واختبارات الشهادات الرسمية.","Placement tests and official certificate exams.","Tests de positionnement et examens officiels de certification.")}/>
  <div className="resource-grid">{languageTests.filter(test=>!["duolingo-app","goethe-zertifikat","french-tests"].includes(test.slug)).map(test=>{
   const e=localizedLanguageExam(test,locale);
   return <ResourceCard key={e.slug} title={e.title} provider={e.provider} description={e.description} href={p+"/language-tests/"+e.slug} meta={e.kind} icon="✓" locale={locale}/>;
  })}</div>
  </section>
  <details className="detail-panel guide-fold mt-large"><summary>{t("نماذج الاختبارات الرسمية من آيلتس وكامبريدج","Official IELTS and Cambridge practice papers","Sujets officiels IELTS et Cambridge")}</summary>
    <ul><li><External href={links.ielts}>{t("نماذج آيلتس الأكاديمي والتدريب العام","IELTS Academic and General Training samples","Exemples IELTS Academic et General Training")}</External></li>
    <li><External href={links.cambridge}>{t("موارد كامبريدج بحسب الاختبار","Cambridge resources by exam","Ressources Cambridge par examen")}</External></li></ul>
  </details>
  <section className="detail-panel mt-large" id="german-exams"><h2>{t("اختبارات الألمانية · Goethe-Zertifikat","German exams · Goethe-Zertifikat","Examens d’allemand · Goethe-Zertifikat")}</h2>
    <p>{t("اختر مستواك لفتح نماذج التدريب الرسمية من معهد غوته. النماذج للتدريب وليست للتسجيل في الامتحان.","Choose your level to open official Goethe-Institut practice material. These resources are for practice, not exam registration.","Choisissez votre niveau pour ouvrir les ressources officielles du Goethe-Institut. Elles servent à vous entraîner, pas à vous inscrire à l’examen.")}</p>
    <div className="learning-links">{germanExamPractice.map(({level,href})=><External className="button button-secondary" key={level} href={href}>{t("نموذج","Sample","Sujet")} <bdi>{level}</bdi></External>)}</div>
  </section>
  <Cta locale={locale} title={t("اختبارات الفرنسية","French exams","Examens de français")} description={t("دليل شهادات DELF وDALF واختبار TCF.","Guide to DELF, DALF and TCF.","Guide du DELF, du DALF et du TCF.")} href={p+"/language-tests/french-tests"} label={t("عرض التفاصيل","Read details","Voir les détails")}/>
  <BookingGuide locale={locale}/>
 </>;
}
export function LanguageExamDetailGuide({exam,locale="ar"}){
 const t=(...a)=>copy(locale,...a),p=prefix(locale),e=localizedLanguageExam(exam,locale);
 return <>
 <div className="detail-layout">
  <div className="detail-main"><div className="detail-panel"><span className="detail-label">{t("نوع الخدمة","Type","Type")}</span><h2>{e.kind}</h2><p>{e.description}</p></div><Notice tone="warning">{e.note}</Notice></div>
  <aside className="detail-aside"><div className="detail-panel sticky-panel"><span className="detail-label">{t("الموقع الرسمي","Official website","Site officiel")}</span><h3>{e.provider}</h3><p>{t("راجع الشروط والرسوم ومتطلبات التسجيل وقبول النتيجة لدى المؤسسة المستهدفة.","Check the rules, fees and registration requirements, and confirm the result is accepted by your target institution.","Vérifiez les critères, les frais et les conditions d’inscription, ainsi que l’acceptation du résultat par l’établissement visé.")}</p><External className="button button-primary button-full" href={e.website}>{t("زيارة الموقع الرسمي","Visit the official website","Ouvrir le site officiel")}</External><Link className="back-link" href={p+"/language-tests"}>{t("العودة إلى اختبارات اللغة","Back to language exams","Retour aux examens de langue")}</Link></div></aside>
 </div><BookingGuide locale={locale} only={e.slug}/>
 </>;
}
export function AusbildungGuide({locale="ar"}){
 const t=(...a)=>copy(locale,...a),p=prefix(locale);
 return <>
    <SectionHeading title={t("ابدأ من هنا","Start here","Par où commencer ?")} description={t("شروط القبول واللغة تعتمد على المهنة والبرنامج. راجع الجهة التي تقدّم إليها ولا تعتمد على شرح عام بدل تعليماتها.","Admission and language requirements depend on the profession and programme. Follow the provider’s instructions rather than relying on general guidance.","Les conditions d’admission et de langue varient selon le métier et le programme. Suivez les instructions de l’organisme plutôt que de vous fier à un guide général.")}/>
    <ol className="detail-panel ausbildung-steps">
      <li><strong>{t("اختَر مهنة وابحث عن تدريب لدى شركة أو مدرسة مهنية.","Choose a profession and look for training with a company or vocational school.","Choisissez un métier et cherchez une formation en entreprise ou en école professionnelle.")}</strong>{" "}<External href={links.trainingSearch}>{t("دليل البحث الرسمي","Official search guide (English)","Guide officiel de recherche (anglais)")}</External> · <External href={links.trainingListings}>{t("ابحث في إعلانات التدريب","Browse apprenticeships (German)","Voir les offres de formation (allemand)")}</External></li>
      <li><strong>{t("راجع المستوى الذي تطلبه جهة التدريب.","Check the German level required by the provider.","Vérifiez le niveau exigé par l’organisme.")}</strong>{" "}<Link href={p+"/languages/german"}>{t("دليل اللغة الألمانية","German learning guide","Guide d’allemand")}</Link> · <Link href={p+"/language-tests#german-exams"}>{t("نماذج اختبارات الألمانية","German exam practice","Sujets d’allemand")}</Link></li>
      <li><strong>{t("بعد العقد أو القبول، راجع التأشيرة وإثبات التمويل.","After securing a contract or acceptance, check the visa and financing requirements.","Après le contrat ou l’admission, vérifiez les conditions de visa et de financement.")}</strong>{" "}{t("راتب التدريب قد يُحتسب ضمن إثبات المعيشة؛ الإعفاء من الحساب المغلق ليس تلقائياً.","Training pay may count as proof of means; exemption from a blocked account is not automatic.","La rémunération de la formation peut être prise en compte ; la dispense de compte bloqué n’est pas automatique.")}{" "}<External href={links.trainingVisa}>{t("شروط تأشيرة التدريب","Training visa requirements (English)","Conditions du visa de formation (anglais)")}</External> · <External href={links.tripoliVisa}>{t("إجراءات التأشيرة للمقيمين في ليبيا","Visa procedures for Libya residents (Arabic)","Démarches de visa pour les résidents en Libye (arabe)")}</External></li>
    </ol>
    <SectionHeading title={t("شرح بالعربية","Explanation in Arabic","Explication en arabe")} description={t("فيديو مستقل للفهم الأولي. تحقّق من حالة التمويل والتأشيرة من الروابط الرسمية أعلاه.","An independent introduction. Confirm financing and visa rules through the official links above.","Une introduction indépendante. Vérifiez les règles de financement et de visa sur les sites officiels ci-dessus.")}/>
    <VideoPlayer videoId={ausbildungVideo.id} title={t(ausbildungVideo.title,"Ausbildung in Germany: Is a blocked account necessary?","Ausbildung en Allemagne : faut-il un compte bloqué ?")} description={t(ausbildungVideo.description,"An independent video in Arabic by Mohamed Abouzid.","Vidéo indépendante en arabe de Mohamed Abouzid.")} linkLabel={t("شاهد على YouTube","Watch on YouTube","Voir sur YouTube")}/>
 </>;
}
