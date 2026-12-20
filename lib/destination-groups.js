// Canonical destination codes; legacy records without a code use their stated country.
export const destinations = [
 ["eu","الاتحاد الأوروبي","European Union","Union européenne"],
 ["uk","المملكة المتحدة","United Kingdom","Royaume-Uni"],
 ["usa","الولايات المتحدة","United States","États-Unis"],
 ["china","الصين","China","Chine"],
 ["japan","اليابان","Japan","Japon"],
 ["turkey","تركيا","Türkiye","Turquie"],
 ["saudi","السعودية","Saudi Arabia","Arabie saoudite"],
 ["uae","الإمارات","United Arab Emirates","Émirats arabes unis"],
 ["canada","كندا","Canada","Canada"],
 ["australia","أستراليا","Australia","Australie"],
 ["other","دول أخرى","Other countries","Autres pays"],
];
export const destinationLabel = (key,lang="ar") => destinations.find(d=>d[0]===key)?.[{ar:1,en:2,fr:3}[lang]||1] || "";
export const destinationKey = key => typeof key==="string" && destinations.some(d=>d[0]===key) ? key : "";
const countries={
 eu:"european union|union europeenne|الاتحاد الاوروبي|austria|autriche|النمسا|belgium|belgique|بلجيكا|bulgaria|bulgarie|بلغاريا|croatia|croatie|كرواتيا|cyprus|chypre|قبرص|czechia|czech republic|tchequie|التشيك|denmark|danemark|الدنمارك|estonia|estonie|استونيا|finland|finlande|فنلندا|france|فرنسا|germany|allemagne|المانيا|greece|grece|اليونان|hungary|hongrie|المجر|ireland|irlande|ايرلندا|ايرلندة|italy|italie|ايطاليا|latvia|lettonie|لاتفيا|lithuania|lituanie|ليتوانيا|luxembourg|لوكسمبورغ|malta|malte|مالطا|netherlands|holland|pays bas|هولندا|poland|pologne|بولندا|portugal|البرتغال|romania|roumanie|رومانيا|slovakia|slovaquie|سلوفاكيا|slovenia|slovenie|سلوفينيا|spain|espagne|اسبانيا|sweden|suede|السويد",
 uk:"united kingdom|uk|u k|great britain|britain|royaume uni|england|scotland|wales|northern ireland|irlande du nord|المملكة المتحدة|بريطانيا|انجلترا|انكلترا|اسكتلندا|ويلز|ايرلندا الشمالية",
 usa:"united states(?: of america)?|usa|u s a|u s|etats unis|الولايات المتحدة(?: الامريكية)?|امريكا",
 china:"china|chine|الصين",
 japan:"japan|japon|اليابان",
 turkey:"turkey|turkiye|turquie|تركيا",
 saudi:"saudi arabia|arabie saoudite|السعودية|المملكة العربية السعودية",
 uae:"united arab emirates|uae|u a e|emirats arabes unis|الامارات(?: العربية المتحدة)?",
 canada:"canada|كندا",
 australia:"australia|australie|استراليا"
};
const split = p => "(^|[^[:alnum:]])(?:"+p+")($|[^[:alnum:]])";
const wholeOther = Object.values(countries).join("|");
const knownEU = ["cybersure-erasmus-mundus-2027","europubhealth-plus-2027-2029"];
// Fixed identifier and parameterized patterns. Filter before SQL LIMIT.
export function addDestinationFilter(clauses,values,input){
 const key=destinationKey(input);
 if(!key)return;
 const stored="NULLIF(detail_content ->> 'destination_group','')";
 const host="regexp_replace(lower(translate(COALESCE(country,''), 'أإآٱÀÂÄÉÈÊËÎÏÔÖÙÛÜÇàâäéèêëîïôöùûüç', 'ااااAAAEEEEIIOOUUUCaaaeeeeiioouuuc')), '[-.]', ' ', 'g')";
 values.push(key);const manual=stored+" = $"+values.length;
 const unknown=stored+" IS NULL";
 let fallback;
 if(key==="other"){
   values.push(split(wholeOther+"|libya|libye|ليبيا|ليبيا فقط|عدة دول اوروبية|europe|اوروبا|international|دولي|دولية|multiple countries|عدة دول|remote|online|عن بعد"));fallback=host+" <> '' AND NOT ("+host+" ~ $"+values.length+")";
 } else {
   const sep="(^|[^[:alnum:]])";
   const target=key==="eu" ? countries.eu.replace("|ireland|irlande|ايرلندا|ايرلندة", "|(?<!northern )ireland|irlande(?!"+sep+"du nord)|ايرلندا(?!"+sep+"الشمالية)|ايرلندة") : countries[key];
   values.push(split(target));fallback=host+" ~ $"+values.length;
   if(key==="eu"){values.push(knownEU);fallback="("+fallback+" OR slug = ANY($"+values.length+"::text[]))";}
 }
 clauses.push("(geographic_scope = 'international' AND ("+manual+" OR ("+unknown+" AND "+fallback+")))");
}
