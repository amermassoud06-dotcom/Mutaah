import {calls} from "@/lib/data/research-calls";
import { opportunitySources } from "@/lib/data/opportunity-sources";
import { learningResources } from "@/lib/data/learning-resources";
import { englishResources, germanResources } from "@/lib/data/language-resources";
import { languageTests } from "@/lib/data/language-tests";
import { researchResources } from "@/lib/data/research-resources";

import { publicProgrammeGuides, programmeHref } from "@/lib/data/programme-guides";

const base = process.env.NEXT_PUBLIC_SITE_URL || "https://mutaah-platform.vercel.app";
const staticRoutes = ["/", "/opportunities", "/academy", "/languages", "/languages/english", "/languages/german", "/languages/french", "/en/languages/french", "/fr/languages/french", "/language-tests", "/career", "/career/cv", "/career/motivation-letter", "/en/career/cv", "/en/career/motivation-letter", "/fr/career/cv", "/fr/career/motivation-letter", "/research", "/about", "/contact", "/secondary", "/exchanges", "/en", "/fr", "/libya", "/en/libya", "/fr/libya", "/en/research", "/fr/research", "/en/secondary", "/fr/secondary", "/en/exchanges", "/fr/exchanges"];
const dynamicRoutes = [
  ...calls.flatMap(call=>["","/en","/fr"].map(prefix=>prefix+"/research/calls/"+call.slug)),
  ...Object.keys(publicProgrammeGuides).flatMap(slug=>["ar","en","fr"].map(locale=>programmeHref(locale,slug))),
  ...opportunitySources.map((x) => `/opportunity-sources/${x.slug}`),
  ...learningResources.flatMap(x=>["","/en","/fr"].map(p=>p+"/academy/resources/"+x.slug)),
  ...englishResources.map((x) => `/languages/english/resources/${x.slug}`),
  ...germanResources.map((x) => `/languages/german/resources/${x.slug}`),
  ...languageTests.map((x) => `/language-tests/${x.slug}`),
  ...researchResources.flatMap(x=>["","/en","/fr"].map(p=>p+"/research/resources/"+x.slug)),
];
export default function sitemap() {
  return [...staticRoutes, ...dynamicRoutes].map((route) => ({ url: `${base}${route}`, lastModified: new Date() }));
}
