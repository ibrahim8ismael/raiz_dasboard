"use client";

import Link from "next/link";
import { allLessons, homework, pointsFor, subjects } from "@/lib/data";
import { questions } from "@/lib/questions";
import { GlyphStar } from "./icons";
import { useCount, useDay, useT } from "./store";
import { SubjectTile } from "./ui";

export function LessonPlan({ id }: { id: string }) {
  const { lang, lessonState, setSubject, files } = useDay();
  const t = useT();
  const count = useCount();
  const lesson = allLessons.find((item) => item.id === id)!;
  const state = lessonState(lesson.subject, id);
  const task = homework.find((item) => item.lessonId === id);

  return (
    <article data-tone={subjects[lesson.subject].tone}>
      <header className="mb-6 flex items-center gap-4">
        <SubjectTile subject={lesson.subject} size={64} />
        <div>
          <h1 className="text-3xl font-extrabold leading-tight">{t(lesson.title)}</h1>
          <p className="text-lg text-muted">
            {t(subjects[lesson.subject].name)}{t("، ", ", ")}{t(subjects[lesson.subject].teacher)}
          </p>
        </div>
      </header>

      <section className="card p-5">
        <h2 className="mb-3 text-xl font-bold">{t("أهداف الدرس", "Lesson goals")}</h2>
        <ul className="space-y-2">
          {lesson.goals.map((goal, index) => (
            <li key={index} className="flex items-center gap-3 rounded-xl bg-sunk px-4 py-3 text-lg">
              <GlyphStar size={24} className="shrink-0 text-tone" /> {t(goal)}
            </li>
          ))}
        </ul>
        {state === "locked" && (
          <p className="mt-4 text-lg text-muted">
            {lesson.opens
              ? t(`يفتح التدريب بعد أن يشرحه معلمك: ${lesson.opens.ar}.`, `Practice opens after your teacher covers it: ${lesson.opens.en}.`)
              : t("يفتح التدريب بعد أن تكمل الدرس السابق.", "Practice opens after you finish the lesson before it.")}
          </p>
        )}
      </section>

      {task && (
        <section className="card mt-5 flex flex-wrap items-center justify-between gap-3 p-5">
          <div>
            <h2 className="text-xl font-bold">{t(task.title)}</h2>
            <p className="text-muted">
              {task.handedIn || task.id in files
                ? t("سلّمت هذا الواجب.", "You handed this in.")
                : t(`موعد التسليم: ${task.due.ar}`, `Due: ${task.due.en}`)}
            </p>
          </div>
          <Link href={`/${lang}/homework#${task.id}`} className="press press-plain">{t("افتح الواجب", "Open homework")}</Link>
        </section>
      )}

      <div className="mt-8 flex flex-wrap gap-3">
        {state !== "locked" && id in questions && (
          <Link href={`/${lang}/lessons/${id}/practice`} className="press flex-1">
            {state === "current"
              ? t(`ابدأ واكسب ${count(pointsFor.lesson, "point")}`, `Start for ${count(pointsFor.lesson, "point")}`)
              : t("تدرّب مرة أخرى", "Practise again")}
          </Link>
        )}
        <Link href={`/${lang}`} onClick={() => setSubject(lesson.subject)} className="press press-plain">
          {t("ارجع إلى دروسي", "Back to my lessons")}
        </Link>
      </div>
    </article>
  );
}
