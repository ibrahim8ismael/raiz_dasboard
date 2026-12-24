import type { Metadata } from "next";
import { LearnHome } from "@/components/path";

export async function generateMetadata({ params }: PageProps<"/[lang]">): Promise<Metadata> {
  return { title: { absolute: (await params).lang === "ar" ? "دروسي | Raiz" : "Learn | Raiz" } };
}

export default function Page() {
  return <LearnHome />;
}
