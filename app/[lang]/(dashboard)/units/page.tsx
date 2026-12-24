import type { Metadata } from "next";
import { UnitsOverview } from "@/components/units";

export async function generateMetadata({ params }: PageProps<"/[lang]/units">): Promise<Metadata> {
  return { title: (await params).lang === "ar" ? "الوحدات" : "Units" };
}

export default function Page() {
  return <UnitsOverview />;
}
