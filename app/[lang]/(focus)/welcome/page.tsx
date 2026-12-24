import type { Metadata } from "next";
import { Welcome } from "@/components/welcome";

export async function generateMetadata({ params }: PageProps<"/[lang]/welcome">): Promise<Metadata> {
  return { title: (await params).lang === "ar" ? "أهلاً بك" : "Welcome" };
}

export default function Page() {
  return <Welcome />;
}
