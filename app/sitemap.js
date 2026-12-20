import { opportunitySources } from "@/lib/data/opportunity-sources";
import { learningResources } from "@/lib/data/learning-resources";
import { englishResources, germanResources } from "@/lib/data/language-resources";
import { languageTests } from "@/lib/data/language-tests";
import { researchResources } from "@/lib/data/research-resources";

const base = process.env.NEXT_PUBLIC_SITE_URL || "https://mutaah-platform.vercel.app";
const staticRoutes = ["/", "/opportunities", "/academy", "/languages", "/languages/english", "/languages/german", "/language-tests", "/career", "/research", "/about", "/contact"];
const dynamicRoutes = [
  ...opportunitySources.map((x) => `/opportunity-sources/${x.slug}`),
  ...learningResources.map((x) => `/academy/resources/${x.slug}`),
  ...englishResources.map((x) => `/languages/english/resources/${x.slug}`),
  ...germanResources.map((x) => `/languages/german/resources/${x.slug}`),
  ...languageTests.map((x) => `/language-tests/${x.slug}`),
  ...researchResources.map((x) => `/research/resources/${x.slug}`),
];
export default function sitemap() {
  return [...staticRoutes, ...dynamicRoutes].map((route) => ({ url: `${base}${route}`, lastModified: new Date() }));
}
