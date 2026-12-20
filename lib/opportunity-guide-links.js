const rules = [
  [/(?:السيرة الذاتية|سيرة ذاتية)\s+(?:بنموذج\s+|بصيغة\s+|وفق\s+)?(?:Europass|يوروباس|أوروباس)|\b(?:Europass\s+(?:CV|résumé|resume)|CV\s+Europass|Europass)\b|(?:يوروباس|أوروباس)/giu, "/career#europass"],
  [/(?:السيرة الذاتية|السير الذاتية|سيرة ذاتية)|\b(?:curriculum vitae|CVs?|résumés?)\b/giu, "/career#cv"],
  [/(?:شروط (?:القبول|الأهلية|التقديم)|متطلبات (?:القبول|التقديم))|\b(?:eligibility (?:requirements|criteria)|admission requirements|conditions d['’](?:admission|éligibilité)|critères d['’]éligibilité)\b/giu, "/career#eligibility-checklist"],
  [/(?:خطاب|خطابات|رسالة|رسائل|خطابَي|خطابي|خطابين|خطابان)\s+(?:النية|نيّة|نية|الدافع|دافع|التحفيز|تحفيز)|\b(?:motivation letters?|letters? of (?:motivation|intent)|lettres? de motivation)\b/giu, "/career#motivation-letter"],
  [/(?:البيان الشخصي|بيان شخصي|بيان الغرض)|\b(?:personal statements?|statements? of purpose)\b/giu, "/career#personal-statement"],
  [/(?:خطاب|خطابات|رسالة|رسائل|خطابا|خطابَي|خطابي|خطابين)\s+(?:التوصية|توصية)|\b(?:recommendation letters?|letters? of recommendation|reference letters?)\b/giu, "/career#recommendation-letter"],
  [/\b(?:IELTS|TOEFL|Duolingo English Test)\b/giu, "/language-tests"],
  [/(?:(?:ال)?لغة\s+(?:ال)?[إا]نجليزية|بالإنجليزية|بالانجليزية|الإنجليزية|الانجليزية)|\bEnglish(?: language)?\b/giu, "/languages/english"],
  [/(?:(?:ال)?لغة\s+(?:ال)?[أا]لمانية|بالألمانية|بالالمانية|الألمانية|الالمانية)|\bGerman(?: language)?\b/giu, "/languages/german"],
  [/(?:الأوسبيلدونغ|الاوسبيلدونغ|التدريب المهني في ألمانيا)|\bAusbildung\b/giu, "/ausbildung"],
];

export function opportunityGuideParts(value) {
  const source = String(value || "");
  const matches = rules.flatMap(([rule,href]) => {
    const hit = [...source.matchAll(rule)];
    return hit.map(match => ({ index:match.index, value:match[0], href }));
  }).sort((a,b) => a.index - b.index || b.value.length - a.value.length);
  let cursor = 0;
  const seen = new Set();
  const pieces = [];
  for (const m of matches) {
    if (m.index < cursor || seen.has(m.href)) continue;
    if (m.index > cursor) pieces.push({value:source.slice(cursor,m.index)});
    pieces.push(m);
    seen.add(m.href);
    cursor = m.index + m.value.length;
  }
  if (cursor < source.length) pieces.push({value:source.slice(cursor)});
  return pieces;
}
