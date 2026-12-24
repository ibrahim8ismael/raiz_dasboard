import type { Metadata } from "next";
import { News } from "@/components/screens";

export async function generateMetadata({ params }: PageProps<"/[lang]/news">): Promise<Metadata> {
  return { title: (await params).lang === "ar" ? "الأخبار" : "News" };
}

export default function Page() {
  return <News />;
}
