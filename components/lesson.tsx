"use client";

import Link from "next/link";
import { useState } from "react";
import { allLessons, homework, pointsFor, subjects } from "@/lib/data";
import { GlyphCheck, Hudhud } from "./icons";
import { useCount, useDay, usePageState, useT } from "./store";
import { Bar, SubjectTile } from "./ui";

export function LessonPlan({ id }: { id: string }) {
  const { lang, lessonState, finishLesson, setSubject, files } = useDay();
  const t = useT();
  const count = useCount();
  const lesson = allLessons.find((item) => item.id === id)!;
  const [justFinished, setJustFinished] = usePageState(false);
  const state = lessonState(lesson.subject, id);
  const [ticked, setTicked] = useState<number[]>(state === "done" ? lesson.goals.map((_, i) => i) : []);
  const task = homework.find((item) => item.lessonId === id);
  const back = (
    <Link href={`/${lang}`} onClick={() => setSubject(lesson.subject)} className="press press-plain">
      {t("ارجع إلى دروسي", "Back to my lessons")}
    </Link>
  );

  if (justFinished) {
    return (
      <div role="status" className="flex flex-col items-center py-16 text-center">
        <Hudhud size={150} />
        <h1 className="mt-6 text-3xl font-extrabold">{t("أحسنت!", "Well done!")}</h1>
        <p className="mb-8 mt-2 text-xl">
          {t(
            `راجعت درس «${lesson.title.ar}» وكسبت ${count(pointsFor.lesson, "point")}.`,
            `You reviewed “${lesson.title.en}” and earned ${count(pointsFor.lesson, "point")}.`,
          )}
        </p>
        {back}
      </div>
    );
  }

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
        <h2 className="mb-1 text-xl font-bold">{t("أهداف الدرس", "Lesson goals")}</h2>
        <p className="mb-4 text-muted">
          {state === "locked"
            ? t("هذا ما ستتعلمه عندما يصل الفصل إلى الدرس.", "What you’ll learn when the class gets here.")
            : t("ضع علامة على كل هدف تستطيع شرحه بكلماتك.", "Tick each goal you can explain in your own words.")}
        </p>
        {state !== "locked" && (
          <div className="mb-4">
            <Bar value={ticked.length} max={lesson.goals.length} label={t("الأهداف التي راجعتها", "Goals reviewed")} />
          </div>
        )}
        <ul className="space-y-2">
          {lesson.goals.map((goal, index) => {
            const on = ticked.includes(index);
            if (state === "locked") {
              return <li key={index} className="rounded-xl bg-sunk px-4 py-3 text-lg">{t(goal)}</li>;
            }
            return (
              <li key={index}>
                <label className={`flex cursor-pointer items-center gap-3 rounded-xl border-2 px-4 py-3 text-lg has-focus-visible:outline-3 has-focus-visible:outline-offset-2 has-focus-visible:outline-sky ${on ? "border-select-line bg-select text-select-ink" : "border-line hover:bg-sunk"}`}>
                  <input
                    type="checkbox"
                    className="sr-only"
                    checked={on}
                    onChange={() => setTicked(on ? ticked.filter((i) => i !== index) : [...ticked, index])}
                  />
                  <span aria-hidden="true" className={`grid size-7 shrink-0 place-items-center rounded-lg border-2 ${on ? "border-tone bg-tone text-white" : "border-line-deep"}`}>
                    {on && <GlyphCheck size={20} />}
                  </span>
                  {t(goal)}
                </label>
              </li>
            );
          })}
        </ul>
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
        {state === "current" && (
          <button
            type="button"
            className="press flex-1"
            disabled={ticked.length < lesson.goals.length}
            onClick={() => {
              finishLesson(lesson.subject, id);
              setJustFinished(true);
            }}
          >
            {t("أنهيت المراجعة", "I’ve reviewed it")}
          </button>
        )}
        {back}
      </div>
    </article>
  );
}
