import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { LessonPlan } from "@/components/lesson";
import { allLessons } from "@/lib/data";

export function generateStaticParams() {
  return allLessons.map(({ id }) => ({ id }));
}

export async function generateMetadata({ params }: PageProps<"/[lang]/lessons/[id]">): Promise<Metadata> {
  const { lang, id } = await params;
  const lesson = allLessons.find((item) => item.id === id);
  return { title: lesson?.title[lang === "ar" ? "ar" : "en"] };
}

export default function Page({ params }: PageProps<"/[lang]/lessons/[id]">) {
  return (
    <Suspense fallback={<Placeholder />}>
      <Lesson params={params} />
    </Suspense>
  );
}

async function Lesson({ params }: Pick<PageProps<"/[lang]/lessons/[id]">, "params">) {
  const { id } = await params;
  if (!allLessons.some((item) => item.id === id)) notFound();
  return <LessonPlan id={id} />;
}

function Placeholder() {
  return (
    <div aria-hidden="true">
      <div className="mb-6 flex items-center gap-4">
        <div className="size-16 rounded-2xl bg-line" />
        <div className="h-9 w-56 rounded-xl bg-line" />
      </div>
      <div className="h-64 rounded-2xl bg-sunk" />
    </div>
  );
}
