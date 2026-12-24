import type { Metadata } from "next";
import { Attendance } from "@/components/screens";

export async function generateMetadata({ params }: PageProps<"/[lang]/attendance">): Promise<Metadata> {
  return { title: (await params).lang === "ar" ? "الحضور" : "Attendance" };
}

export default function Page() {
  return <Attendance />;
}
