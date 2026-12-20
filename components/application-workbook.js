"use client";

import { useState } from "react";

const sheets = {
  motivation: { title: "خطاب الدافع", prompts: [
    ["لماذا هذا البرنامج؟", "اذكر عنصرًا محددًا من البرنامج، مثل مساق أو محور تدريبي."],
    ["ما الدليل من تجربتك؟", "دوّن موقفًا واحدًا: دورك، ما فعلته، وما نتج عنه."],
    ["ماذا ستفعل بعده؟", "حدّد أول خطوة عملية وكيف ستعرف أنها نجحت."],
  ] },
  personal: { title: "البيان الشخصي", prompts: [
    ["ما اللحظة التي تريد أن تبدأ بها؟", "اختر موقفًا حقيقيًا يُظهر كيف اتخذت قرارًا أو غيّرت رأيك."],
    ["ماذا فعلت وماذا تعلّمت؟", "حدّد ما كان تحت مسؤوليتك وما تعلّمته من النتيجة."],
    ["كيف يرتبط المسار بخطوتك التالية؟", "اربط التجربة بسؤال أو مهارة تريد تطويرها."],
  ] },
  reference: { title: "خطاب التوصية", prompts: [
    ["من يستطيع تقييمك مباشرة؟", "اكتب صفة الموصي وكيف عرف عملك، من غير إدخال بياناته الشخصية."],
    ["ما الأمثلة التي يمكنه التحقق منها؟", "دوّن مشروعًا أو مقررًا أشرف عليه وما أنجزته فيه."],
    ["ما طريقة الإرسال وآخر موعد؟", "راجع هل ترسل الجهة النموذج مباشرة للموصي وما المطلوب منه."],
  ] },
};

const translations={
 en:{
  labels:["Preparation workbook","Organise your evidence before writing. Notes stay on this page and are not sent to MUTAAH. Copy or download them before leaving.","Document type","Download notes","Copy notes","Notes copied.","Could not copy. Download your notes instead.","Notes file ready to download.","My preparation notes, not a draft letter"],
  sheets:{
   motivation:{title:"Motivation letter",prompts:[["Why this programme?","Name a specific feature, such as a module or training theme."],["What evidence comes from your experience?","Note one situation: your role, action and result."],["What will you do next?","Identify your first practical step and how you would measure success."]]},
   personal:{title:"Personal statement",prompts:[["Which moment would you open with?","Choose a real situation that shows how you made a decision or changed your mind."],["What did you do and learn?","Identify your responsibility and what the outcome taught you."],["How does this relate to your next step?","Connect the experience to a question or skill you want to develop."]]},
   reference:{title:"Recommendation letter",prompts:[["Who can assess you directly?","Note the referee’s role and how they know your work; omit personal details."],["Which examples can they verify?","Note a project or course they supervised and what you achieved."],["How and when is it submitted?","Check whether the organiser sends the form directly and what the referee must do."]]}
  }
 },
 fr:{
  labels:["Carnet de préparation","Organisez vos éléments concrets avant de rédiger. Les notes restent sur cette page et ne sont pas envoyées à MUTAAH. Copiez-les ou téléchargez-les avant de quitter la page.","Type de document","Télécharger les notes","Copier les notes","Notes copiées.","Impossible de copier. Téléchargez vos notes.","Le fichier de notes est prêt.","Mes notes de préparation, pas un brouillon de lettre"],
  sheets:{
   motivation:{title:"Lettre de motivation",prompts:[["Pourquoi ce programme ?","Indiquez un élément précis, par exemple un cours ou un thème de formation."],["Quel exemple concret pouvez-vous donner ?","Notez une situation : votre rôle, votre action et le résultat."],["Que ferez-vous ensuite ?","Précisez votre première étape concrète et comment vous en évaluerez le succès."]]},
   personal:{title:"Déclaration personnelle",prompts:[["Par quel moment commencer ?","Choisissez une situation réelle où vous avez pris une décision ou changé d’avis."],["Qu’avez-vous fait et appris ?","Précisez votre responsabilité et ce que le résultat vous a appris."],["Quel lien avec votre prochaine étape ?","Reliez cette expérience à une question ou à une compétence à développer."]]},
   reference:{title:"Lettre de recommandation",prompts:[["Qui peut vous évaluer directement ?","Précisez le rôle du référent et comment il connaît votre travail, sans inscrire ses données personnelles."],["Quels exemples peut-il vérifier ?","Notez un projet ou un cours supervisé et ce que vous y avez accompli."],["Comment et quand envoyer la lettre ?","Vérifiez si l’organisme envoie directement un formulaire et ce que le référent doit faire."]]}
  }
 }
};
const arabicLabels=["دفتر التحضير","رتّب أدلتك قبل الكتابة. الملاحظات تبقى في هذه الصفحة أثناء استخدامها، ولا تُرسل إلى متاح. انسخها أو نزّلها قبل إغلاق الصفحة.","نوع المستند","نزّل ملاحظاتي","انسخ الملاحظات","نُسخت ملاحظاتك.","تعذّر النسخ. يمكنك تنزيل الملاحظات بدلاً من ذلك.","جُهّز ملف الملاحظات للتنزيل.","ملاحظاتي للتحضير، وليست مسودة خطاب"];

export default function ApplicationWorkbook({locale="ar"}={}) {
  const translated=translations[locale];
  const localizedSheets=translated?.sheets ?? sheets;
  const t=translated?.labels ?? arabicLabels;
  const [kind, setKind] = useState("motivation");
  const [notes, setNotes] = useState({});
  const [notice, setNotice] = useState("");
  const sheet = localizedSheets[kind];
  const values = notes[kind] || {};
  const exportText = () => [sheet.title, t[8], ...sheet.prompts.map(([label], index) => `${label}\n${(values[index] || "").trim()}`)].join("\n\n");
  const hasNotes = Object.values(values).some((value) => value.trim());
  async function copy() {
    try { await navigator.clipboard.writeText(exportText()); setNotice(t[5]); }
    catch { setNotice(t[6]); }
  }
  function download() {
    const url = URL.createObjectURL(new Blob([exportText()], { type: "text/plain;charset=utf-8" }));
    const link = document.createElement("a");
    link.href = url;
    link.download = `mutaah-${kind}-notes.txt`;
    link.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    setNotice(t[7]);
  }

  return <section id="application-workbook" className="detail-panel preparation-workbook" aria-labelledby="workbook-title">
    <h2 id="workbook-title">{t[0]}</h2>
    <p>{t[1]}</p>
    <label htmlFor="application-sheet">{t[2]}</label>
    <select id="application-sheet" value={kind} onChange={(event) => { setKind(event.target.value); setNotice(""); }}>
      {Object.entries(localizedSheets).map(([id, value]) => <option value={id} key={id}>{value.title}</option>)}
    </select>
    {sheet.prompts.map(([label, prompt], index) => <label key={label}>{label}
      <small>{prompt}</small>
      <textarea rows={3} maxLength={1200} value={values[index] || ""} onChange={(event) => setNotes(old => ({ ...old, [kind]: { ...old[kind], [index]: event.target.value } }))} />
    </label>)}
    <div className="learning-links">
      <button className="button button-primary" type="button" disabled={!hasNotes} onClick={download}>{t[3]}</button>
      <button className="button button-outline" type="button" disabled={!hasNotes} onClick={copy}>{t[4]}</button>
    </div>
    <p role="status">{notice}</p>
  </section>;
}
