const examCopy={
  "ef-set":{
   en:["Online English assessment","Online English placement test with CEFR results. Check whether your university or funder accepts it as an alternative to its required test.","Verify the target institution accepts the result before relying on it in a formal application."],
   fr:["Évaluation d’anglais en ligne","Test de positionnement en anglais avec résultats selon le CECR. Vérifiez si votre université ou l’organisme de financement l’accepte à la place du test demandé.","Vérifiez que l’établissement visé accepte le résultat avant de vous en servir dans une candidature officielle."],
  },
  "ielts":{
   en:["Official language test","Academic or General Training, depending on your purpose. Confirm the required version and approved booking centre before registering.","Check availability, centres, dates and fees in Libya directly before booking.","IELTS partners"],
   fr:["Examen de langue officiel","Version Academic ou General Training, selon votre objectif. Confirmez la version demandée et le centre agréé avant de vous inscrire.","Vérifiez directement la disponibilité, les centres, les dates et les frais en Libye avant de réserver.","Partenaires IELTS"],
  },
  "toefl":{
   en:["Official language test","An academic English test. Check the required version and the institution’s policy for accepting results.","Confirm which version is accepted by the university or receiving institution."],
   fr:["Examen de langue officiel","Un test d’anglais académique. Vérifiez la version requise et la politique de l’établissement concernant les résultats.","Confirmez la version acceptée par l’université ou l’organisme destinataire."],
  },
  "duolingo-english-test":{
   en:["Online language exam","This test is separate from the Duolingo learning app. Check university acceptance, identification and device requirements before booking.","Acceptance varies by university and programme. Confirm with the receiving institution before booking."],
   fr:["Examen de langue en ligne","Ce test est distinct de l’application Duolingo. Vérifiez son acceptation par l’université, ainsi que les exigences d’identité et de matériel avant de réserver.","L’acceptation varie selon l’université et le programme. Vérifiez auprès de l’établissement avant de réserver."],
  },
  "duolingo-app":{
   en:["Learning app, not a certification exam","An app for daily practice. Completing lessons does not automatically give you a recognised proficiency certificate.","The Duolingo learning app and the Duolingo English Test are separate.","Duolingo","Duolingo app"],
   fr:["Application d’apprentissage, pas un examen de certification","Une application pour s’exercer chaque jour. Terminer les leçons ne donne pas automatiquement un certificat reconnu.","L’application Duolingo et le Duolingo English Test sont distincts.","Duolingo","Application Duolingo"],
  },
  "goethe-zertifikat":{
   en:["Official German exam","German exams by CEFR level. Check centres and dates with the official provider.","Check exam centres and dates in Libya directly.","Goethe-Institut"],
   fr:["Examen officiel d’allemand","Examens d’allemand par niveau du CECR. Consultez l’organisme officiel pour les centres et les dates.","Vérifiez directement les centres et dates d’examen en Libye.","Goethe-Institut"],
  },
  "french-tests":{
   en:["French certificates and tests","DELF covers A1 to B2 and DALF covers C1 and C2. The TCF is different: choose its version based on your purpose and the receiving institution’s requirements.","Check which exam is accepted, then ask the approved centre about dates and fees. Campus France Libya is for enquiries, not booking."],
   fr:["Diplômes et tests de français","Le DELF couvre les niveaux A1 à B2, et le DALF les niveaux C1 et C2. Le TCF est différent : choisissez sa version selon votre objectif et les critères de l’établissement destinataire.","Vérifiez l’examen accepté, puis contactez le centre agréé pour connaître les dates et les frais. Campus France Libye renseigne mais ne prend pas les inscriptions."],
  },
};
export function localizedLanguageExam(exam,locale){
 const translated=examCopy[exam.slug]?.[locale];
 if(!translated)return exam;
 const [kind,description,note,provider=exam.provider,title=exam.title]=translated;
 return {...exam,kind,description,note,provider,title};
}
