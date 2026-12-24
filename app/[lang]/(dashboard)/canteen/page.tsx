import type { Metadata } from "next";
import { Canteen } from "@/components/screens";

export async function generateMetadata({ params }: PageProps<"/[lang]/canteen">): Promise<Metadata> {
  return { title: (await params).lang === "ar" ? "الكانتين" : "Canteen" };
}

export default function Page() {
  return <Canteen />;
}
