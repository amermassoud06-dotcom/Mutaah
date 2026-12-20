export const studyLevels=[
 ["secondary","الثانوي","Secondary school","Secondaire"],
 ["bachelor","البكالوريوس","Bachelor’s","Licence"],
 ["master","الماجستير","Master’s","Master"],
 ["phd","الدكتوراه","PhD","Doctorat"]
];
export const studyLevelKey=v=>typeof v==="string"&&studyLevels.some(([k])=>k===v)?v:"";
const aliases={
 secondary:"ثانوي|الثانوي|الثانوية|secondary|high school|secondaire|lycee",
 bachelor:"البكالوريوس|بكالوريوس|جامعي|البكالريوس|بكالريوس|اعداد جامعي|undergraduate|bachelor|bachelors|licence",
 master:"ماجستير|الماجستير|master|masters|ماستر|msc|m sc",
 phd:"دكتوراه|الدكتوراه|دكتوراة|الدكتوراة|phd|ph d|doctoral|doctorate|doctorat"
};
export function addStudyLevelFilter(clauses,values,input){
 const key=studyLevelKey(input);if(!key)return;
 values.push(key);const i=values.length;
 values.push("(^|[^[:alnum:]])(?:"+aliases[key]+")($|[^[:alnum:]])");
 clauses.push(`((detail_content ->> 'education_level') = $${i}
 OR (NULLIF(detail_content ->> 'education_level','') IS NULL AND
 regexp_replace(lower(translate(COALESCE(study_level,''),'éÉ','ee')), '[.]',' ','g') ~ $${values.length}))`);
}
