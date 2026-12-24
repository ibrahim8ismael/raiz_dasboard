import type { Metadata } from "next";
import { Timetable } from "@/components/screens";

export async function generateMetadata({ params }: PageProps<"/[lang]/schedule">): Promise<Metadata> {
  return { title: (await params).lang === "ar" ? "الجدول الدراسي" : "Timetable" };
}

export default function Page() {
  return <Timetable />;
}
