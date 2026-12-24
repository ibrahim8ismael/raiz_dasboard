import type { Metadata } from "next";
import { Baloo_Bhaijaan_2 } from "next/font/google";
import { notFound } from "next/navigation";
import { Shell } from "@/components/shell";
import { DayProvider } from "@/components/store";
import { dirOf, isLang, langs } from "@/lib/i18n";
import "../globals.css";

// One rounded family that covers both Arabic and Latin.
const baloo = Baloo_Bhaijaan_2({ variable: "--font-baloo", subsets: ["arabic", "latin"] });

export const metadata: Metadata = {
  title: { default: "School OS", template: "%s | School OS" },
  description: "لوحة الطالب في School OS. The School OS student dashboard.",
};

export function generateStaticParams() {
  return langs.map((lang) => ({ lang }));
}

export default async function RootLayout({ children, params }: LayoutProps<"/[lang]">) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  return (
    <html lang={lang} dir={dirOf(lang)} className={baloo.variable}>
      <body>
        <DayProvider lang={lang}>
          <Shell>{children}</Shell>
        </DayProvider>
      </body>
    </html>
  );
}
