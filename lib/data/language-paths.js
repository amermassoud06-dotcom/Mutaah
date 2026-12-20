export const germanPath = {
  A1: { href: "https://learngerman.dw.com/ar/nicos-weg/c-36519911", label: "ابدأ Nicos Weg A1", description: "دروس ألمانية للمبتدئين من دويتشه فيله بواجهة عربية." },
  A2: { href: "https://learngerman.dw.com/ar/nicos-weg/c-36519923", label: "ابدأ Nicos Weg A2", description: "تابع قصة نيكو في دروس الألمانية من دويتشه فيله بواجهة عربية." },
  B1: { href: "https://learngerman.dw.com/de/nicos-weg/c-36519718", label: "ابدأ Nicos Weg B1", description: "المرحلة الثالثة من مسار دويتشه فيله، والدروس هنا بالألمانية." },
  B2: { href: "https://www.dw.com/videothema", label: "تدرّب مع DW Video-Thema", description: "مقاطع بالألمانية مع تمارين للفهم والمفردات. ليست امتداداً لدورة نيكو." },
  C1: { href: "https://www.dw.com/alltagsdeutsch", label: "تدرّب مع DW Alltagsdeutsch", description: "مواد صوتية بالألمانية للتدرب على فهم الموضوعات المتقدمة." },
};

export const englishPath = Object.fromEntries(["A1", "A2", "B1", "B2", "C1"].map(level => [level, {
  href: `https://learnenglish.britishcouncil.org/free-resources/listening/${level.toLowerCase()}`,
  label: `تدريبات الاستماع ${level}`,
  description: "تسجيلات وتمارين تفاعلية بالإنجليزية من المجلس الثقافي البريطاني.",
  practice: `https://www.cambridgeenglish.org/learning-english/activities-for-learners/?level=${["A1","A2"].includes(level) ? "basic" : level === "C1" ? "proficient" : "independent"}`,
}]));

export const cambridgeBooks = [
  ["A1–B1", "Essential Grammar in Use", "https://shop.cambridge.org/english/product/2700140114"],
  ["B1–B2", "English Grammar in Use", "https://shop.cambridge.org/english/product/2800506028"],
  ["C1–C2", "Advanced Grammar in Use", "https://shop.cambridge.org/english/product/2700216595"],
];

export const germanExamPractice = ["A1", "A2", "B1", "B2", "C1"].map(level => ({
  level,
  href: `https://www.goethe.de/en/spr/prf/ueb/p${level.toLowerCase()}.html`,
}));
