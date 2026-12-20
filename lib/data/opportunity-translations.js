import translations from "./opportunity-field-translations.json";

export function opportunityTranslation(value, locale){
 const raw=typeof value==="string"?value.trim():"";
 if(!raw||locale==="ar"||!/[\u0600-\u06ff]/u.test(raw))return {text:raw,lang:locale};
 const translated=Object.hasOwn(translations,raw)?translations[raw][locale==="fr"?1:0]:null;
 return translated?{text:translated,lang:locale}:{text:raw,lang:"ar"};
}
