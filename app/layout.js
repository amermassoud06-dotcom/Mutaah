import "./globals.css";
import { headers } from "next/headers";
import { InternationalHeader } from "@/components/international-shell";
import SiteHeader from "@/components/site-header";
import SiteFooter from "@/components/site-footer";

export const metadata = {
  title: {
    default: "متاح | MUTAAH — الفرص والتعليم والتأهيل",
    template: "%s | متاح MUTAAH",
  },
  description: "منصة لاكتشاف المنح والزمالات والبرامج الصيفية والتطوع، وتطوير المهارات، ودعم الطلاب والباحثين.",
  applicationName: "MUTAAH",
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://mutaah-platform.vercel.app"),
};

export default async function RootLayout({ children }) {
  const requestHeaders=await headers();
  const language=requestHeaders.get("x-mutaah-display-language");
  const pathname=requestHeaders.get("x-mutaah-pathname")||"/";
  const search=requestHeaders.get("x-mutaah-search")||"";
  const isInternational = language === "en" || language === "fr";
  return (
    <html lang={isInternational ? language : "ar"} dir={isInternational ? "ltr" : "rtl"}>
      <body>
        {isInternational ? <InternationalHeader language={language} pathname={pathname} search={search} /> : <SiteHeader pathname={pathname} search={search} />}
        <main>{children}</main>
        <SiteFooter locale={isInternational?language:"ar"}/>
      </body>
    </html>
  );
}
