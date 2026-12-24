import type { Metadata } from "next";
import { LearnHome } from "@/components/path";

export async function generateMetadata({ params }: PageProps<"/[lang]">): Promise<Metadata> {
  return { title: { absolute: (await params).lang === "ar" ? "دروسي | School OS" : "Learn | School OS" } };
}

export default function Page() {
  return <LearnHome />;
}
