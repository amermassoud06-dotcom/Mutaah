import {localizedLanguageResource} from "./data/localized-language-resources.js";
// Use counterpart pages where supported, and the nearest localized section for Arabic-only archives.
const exact = new Set(["","about","opportunities","libya","academy","languages","languages/english","languages/german","languages/french","language-tests","career","career/motivation-letter","career/cv","career/supporting-documents","career/examples","research","ausbildung","secondary","exchanges","contact","privacy","terms"]);
const groupFallback={academy:"academy",languages:"languages","language-tests":"language-tests",career:"career",research:"research","opportunity-sources":"opportunities"};
const validFragment=/^[a-zA-Z0-9_-]+$/;
const queryKeys=new Set(["q","category","scope","destination","level","eligibility","call","base","stage","researchQ"]);
export function languageRoute(pathname, search, target){
 const bits=(typeof pathname==="string"?pathname:"/").split("/").filter(Boolean);
 if(["en","fr"].includes(bits[0]))bits.shift();
 const arOnly=["admin","owner-setup","account","reset-password","guardian-consent"].includes(bits[0]);
 if(arOnly)return target==="ar"?"/"+bits.join("/"):"/"+target;
 const base=bits.join("/");
 const detail=bits.length===2&&["opportunities","language-tests","programmes"].includes(bits[0])&&validFragment.test(bits[1]);
 const localizedResource=bits.length===4&&bits[0]==="languages"&&bits[2]==="resources"&&localizedLanguageResource(bits[1],bits[3],target);
 const researchCall=bits.length===3&&bits[0]==="research"&&bits[1]==="calls"&&validFragment.test(bits[2]);
 const academyResource=bits.length===3&&bits[0]==="academy"&&bits[1]==="resources"&&validFragment.test(bits[2]);
 const researchResource=bits.length===3&&bits[0]==="research"&&bits[1]==="resources"&&validFragment.test(bits[2]);
 const supported=exact.has(base)||detail||localizedResource||researchCall||academyResource||researchResource;
 const equivalent=target==="ar"?base:supported?base:groupFallback[bits[0]]||"";
 const prefix=target==="en"||target==="fr"?"/"+target:"";
 const query=new URLSearchParams();
 if(supported&&["opportunities","research"].includes(equivalent)){
  for(const [k,v] of new URLSearchParams(search||""))if(queryKeys.has(k)&&v.length<=100&&!query.has(k))query.set(k,v);
 }
 return (prefix+(equivalent?"/"+equivalent:"")||"/")+(query.size?"?"+query:"");
}
