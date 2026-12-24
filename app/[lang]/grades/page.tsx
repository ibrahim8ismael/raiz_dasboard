import type { Metadata } from "next";
import { Grades } from "@/components/screens";

export async function generateMetadata({ params }: PageProps<"/[lang]/grades">): Promise<Metadata> {
  return { title: (await params).lang === "ar" ? "الدرجات" : "Grades" };
}

export default function Page() {
  return <Grades />;
}
