"use client";

import Link from "next/link";
import { subjects, units } from "@/lib/data";
import { GlyphCheck, GlyphLock, Hudhud } from "./icons";
import { useDay, useT } from "./store";
import { SubjectTabs } from "./subject-tabs";
import { Bar, PageTitle } from "./ui";

export function UnitsOverview() {
  const { lang, subject, lessonState } = useDay();
  const t = useT();
  return (
    <>
      <PageTitle note={t("تقدمك في كل وحدة هذا العام", "Your progress in every unit this year")}>{t("الوحدات", "Units")}</PageTitle>
      <SubjectTabs />
      <ol className="mt-6 space-y-5" data-tone={subjects[subject].tone}>
        {units[subject].map((unit, index) => {
          const states = unit.lessons.map((lesson) => lessonState(subject, lesson.id));
          const done = states.filter((state) => state === "done").length;
          const total = unit.lessons.length;
          const nextLesson = unit.lessons[done];
          const started = states.some((state) => state !== "locked");
          return (
            <li key={index} className={`card overflow-hidden ${started ? "" : "bg-sunk"}`}>
              <div className="flex items-start gap-4 p-5">
                <div className="min-w-0 flex-1">
                  <h2 className="text-2xl font-extrabold leading-snug">
                    {t(`الوحدة ${index + 1}: ${unit.title.ar}`, `Unit ${index + 1}: ${unit.title.en}`)}
                  </h2>
                  {started ? (
                    <div className="mt-3 flex items-center gap-3">
                      <Bar value={done} max={total} label={t(`تقدمك في ${unit.title.ar}`, `Progress in ${unit.title.en}`)} />
                      <span className="shrink-0 text-lg font-bold tabular-nums">{t(`${done} من ${total}`, `${done} of ${total}`)}</span>
                    </div>
                  ) : (
                    <p className="mt-1 flex items-center gap-2 text-lg text-muted">
                      <GlyphLock size={20} />
                      {t(`تبدأ في ${unit.lessons[0].opens?.ar}`, `Starts ${unit.lessons[0].opens?.en}`)}
                    </p>
                  )}
                </div>
                {started && <Hudhud size={84} className="-mb-2 shrink-0 rtl:-scale-x-100" />}
              </div>
              <ul className="space-y-1 px-5 text-lg">
                {unit.lessons.map((lesson, position) => (
                  <li key={lesson.id}>
                    <Link href={`/${lang}/lessons/${lesson.id}`} className="flex items-center gap-3 rounded-xl px-2 py-1.5 hover:bg-line/50">
                      <span className={`grid size-7 shrink-0 place-items-center rounded-full ${states[position] === "done" ? "bg-tone text-white" : states[position] === "current" ? "border-[3px] border-tone" : "bg-line text-muted"}`}>
                        {states[position] === "done" && <GlyphCheck size={18} />}
                        {states[position] === "locked" && <GlyphLock size={16} />}
                      </span>
                      <span className={states[position] === "current" ? "font-bold" : ""}>{t(lesson.title)}</span>
                      <span className="sr-only">
                        {{ done: t("انتهيت منه", "finished"), current: t("درسك الآن", "up next"), locked: t("مغلق", "locked") }[states[position]]}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
              <div className="p-5">
                {started && (
                  <Link href={`/${lang}`} className="press w-full">
                    {done === total
                      ? t("راجع الوحدة", "Review unit")
                      : states[done] === "current"
                        ? t("أكمل التعلم", "Continue")
                        : t(`الدرس القادم: ${nextLesson.opens?.ar}`, `Next lesson: ${nextLesson.opens?.en}`)}
                  </Link>
                )}
              </div>
            </li>
          );
        })}
      </ol>
    </>
  );
}
