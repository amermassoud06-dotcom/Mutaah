// Nationality eligibility and selection requirements are distinct.
const conditionalRoutes=[
 ["france-excellence-eiffel-2027","https://www.campusfrance.org/en/actu/call-for-france-excellence-eiffel-applications-2027"],
 ["stipendium-hungaricum-2027-2028","https://stipendiumhungaricum.hu/news/apply-for-the-2027-2028-stipendium-hungaricum-scholarship-programme/"],
];
export function isPublicLibyaEligible(item){
 if(!item?.libya_eligibility_basis?.trim())return false;
 if(item.libya_eligibility_status==="confirmed_eligible")return true;
 return item.libya_eligibility_status==="conditional" && conditionalRoutes.some(([slug,source])=>item.slug===slug&&item.official_announcement_url===source);
}
// Constants only; public filter parameters cannot change this gate.
export const publicLibyaEligibilitySql=`(
 NULLIF(BTRIM(libya_eligibility_basis), '') IS NOT NULL AND (
 libya_eligibility_status = 'confirmed_eligible' OR (
 libya_eligibility_status = 'conditional' AND (
 ${conditionalRoutes.map(([slug,source])=>`(slug = '${slug}' AND official_announcement_url = '${source}')`).join(" OR ")}
 )
 )
 )
)`;
