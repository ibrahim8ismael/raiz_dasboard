import type { Metadata } from "next";
import { Bricolage_Grotesque, Hanken_Grotesk, IBM_Plex_Sans_Arabic, Zain } from "next/font/google";
import { notFound } from "next/navigation";
import { DayProvider } from "@/components/store";
import { dirOf, isLang, langs } from "@/lib/i18n";
import "../globals.css";

// The landing page's fonts: Zain and IBM Plex for Arabic, Bricolage and Hanken for English.
// Only the Arabic pair is preloaded, because Arabic is the default language. The English pair has no
// stand-in font: that would be Arial, which would also draw the Arabic words on English pages.
const zain = Zain({ variable: "--font-zain", weight: "800", subsets: ["arabic", "latin"] });
const plex = IBM_Plex_Sans_Arabic({ variable: "--font-plex", weight: ["400", "500", "600"], subsets: ["arabic", "latin"] });
const bricolage = Bricolage_Grotesque({ variable: "--font-bricolage", subsets: ["latin"], preload: false, adjustFontFallback: false });
const hanken = Hanken_Grotesk({ variable: "--font-hanken", subsets: ["latin"], preload: false, adjustFontFallback: false });
const fonts = [zain, plex, bricolage, hanken].map((font) => font.variable).join(" ");

export const metadata: Metadata = {
  title: { default: "Raiz", template: "%s | Raiz" },
  description: "لوحة الطالب في Raiz. The Raiz student dashboard.",
};

export function generateStaticParams() {
  return langs.map((lang) => ({ lang }));
}

export default async function RootLayout({ children, params }: LayoutProps<"/[lang]">) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  return (
    <html lang={lang} dir={dirOf(lang)} className={fonts}>
      <body>
        <DayProvider lang={lang}>{children}</DayProvider>
      </body>
    </html>
  );
}
