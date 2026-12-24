import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { Practice } from "@/components/practice";
import { allLessons } from "@/lib/data";
import { questions } from "@/lib/questions";

type Props = PageProps<"/[lang]/lessons/[id]/practice">;

export function generateStaticParams() {
  return Object.keys(questions).map((id) => ({ id }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang, id } = await params;
  const lesson = allLessons.find((item) => item.id === id);
  return { title: lesson?.title[lang === "ar" ? "ar" : "en"] };
}

export default function Page({ params }: Props) {
  return (
    <Suspense fallback={<div className="min-h-dvh" />}>
      <Lesson params={params} />
    </Suspense>
  );
}

/** Lessons the class has not reached have no questions, so they are not found here. */
async function Lesson({ params }: Pick<Props, "params">) {
  const { id } = await params;
  if (!Object.hasOwn(questions, id)) notFound();
  return <Practice id={id} />;
}
