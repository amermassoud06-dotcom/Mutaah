import "./globals.css";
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

export default function RootLayout({ children }) {
  return (
    <html lang="ar" dir="rtl">
      <body>
        <SiteHeader />
        <main>{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
