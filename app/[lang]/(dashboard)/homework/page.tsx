import type { Metadata } from "next";
import { HomeworkList } from "@/components/screens";

export async function generateMetadata({ params }: PageProps<"/[lang]/homework">): Promise<Metadata> {
  return { title: (await params).lang === "ar" ? "الواجبات" : "Homework" };
}

export default function Page() {
  return <HomeworkList />;
}
