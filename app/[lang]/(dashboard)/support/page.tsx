import type { Metadata } from "next";
import { Support } from "@/components/screens";

export async function generateMetadata({ params }: PageProps<"/[lang]/support">): Promise<Metadata> {
  return { title: (await params).lang === "ar" ? "بلّغ بسرية" : "Private help" };
}

export default function Page() {
  return <Support />;
}
