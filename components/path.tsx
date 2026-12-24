"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { homework, pointsFor, subjectIds, subjects, units, type Lesson } from "@/lib/data";
import { GlyphCheck, GlyphLock, GlyphPencil, GlyphStar, GlyphTrophy, Hudhud } from "./icons";
import { CheckInCard, ClassLeague, Quests } from "./rail";
import { useCount, useDay, usePageState, useT, type LessonState } from "./store";
import { SubjectTile } from "./ui";

/** How far each step sits from the centre line, in pixels, before it repeats. */
const wave = [0, -44, -70, -44, 0, 44, 70, 44];

export function LearnHome() {
  const { subject, setSubject, finished } = useDay();
  const t = useT();
  const [openId, setOpenId] = usePageState<string | null>(null);

  return (
    <>
      <h1 className="sr-only">{t("دروسي", "My lessons")}</h1>
      <div className="mb-6 lg:hidden">
        <CheckInCard />
      </div>

      <div role="group" aria-label={t("اختر المادة", "Choose a subject")} className="grid grid-cols-4 gap-2">
        {subjectIds.map((id) => {
          const active = id === subject;
          return (
            <button
              key={id}
              type="button"
              aria-pressed={active}
              onClick={() => {
                setSubject(id);
                setOpenId(null);
              }}
              className={`flex flex-col items-center gap-1.5 rounded-2xl border-2 px-1 py-2.5 font-bold leading-tight sm:text-lg ${
                active ? "border-select-line bg-select text-select-ink" : "border-line hover:bg-sunk"
              }`}
            >
              <SubjectTile subject={id} size={40} />
              {t(shortName[id])}
            </button>
          );
        })}
      </div>

      <div data-tone={subjects[subject].tone}>
        {units[subject].map((unit, unitIndex) => {
          const before = units[subject].slice(0, unitIndex).reduce((sum, u) => sum + u.lessons.length, 0);
          const done = Math.max(0, Math.min(unit.lessons.length, finished[subject] - before));
          return (
            <section key={unitIndex} className="mb-10" aria-labelledby={`unit-${unitIndex}`}>
              <div className="sticky top-[52px] z-20 bg-page pb-2 pt-4 lg:top-0">
                <div className="flex items-center justify-between gap-4 rounded-2xl bg-tone px-5 py-3.5 font-bold text-white">
                  <h2 id={`unit-${unitIndex}`} className="text-[1.375rem] leading-snug">
                    {t(`الوحدة ${unitIndex + 1}: ${unit.title.ar}`, `Unit ${unitIndex + 1}: ${unit.title.en}`)}
                  </h2>
                  <p className="shrink-0 text-xl tabular-nums">
                    {t(`${done} من ${unit.lessons.length}`, `${done} of ${unit.lessons.length}`)}
                  </p>
                </div>
              </div>

              <div className="relative">
                {unit.lessons.length > 2 && (
                  <div
                    className={`pointer-events-none absolute top-[200px] ${unitIndex % 2 ? "start-[4%] ltr:-scale-x-100" : "end-[4%] rtl:-scale-x-100"}`}
                  >
                    <Hudhud size={112} />
                  </div>
                )}
                <ol className="pt-14">
                  {unit.lessons.map((lesson, index) => (
                    <Step
                      key={lesson.id}
                      lesson={lesson}
                      offset={wave[index % wave.length] * (unitIndex % 2 ? -1 : 1)}
                      open={openId === lesson.id}
                      showStart={openId === null}
                      onToggle={() => setOpenId(openId === lesson.id ? null : lesson.id)}
                      onClose={() => setOpenId(null)}
                    />
                  ))}
                </ol>
              </div>
            </section>
          );
        })}
      </div>

      <div className="space-y-5 lg:hidden">
        <Quests />
        <ClassLeague />
      </div>
    </>
  );
}

const shortName = {
  math: subjects.math.name,
  science: subjects.science.name,
  arabic: { ar: "العربية", en: "Arabic" },
  english: { ar: "الإنجليزية", en: "English" },
};

function StepGlyph({ kind, state }: { kind: Lesson["kind"]; state: LessonState }) {
  if (kind === "exam") return <GlyphTrophy size={36} />;
  if (state === "locked") return <GlyphLock size={36} />;
  if (state === "done") return <GlyphCheck size={36} />;
  return kind === "quiz" ? <GlyphPencil size={36} /> : <GlyphStar size={36} />;
}

function Step({
  lesson, offset, open, showStart, onToggle, onClose,
}: {
  lesson: Lesson;
  offset: number;
  open: boolean;
  showStart: boolean;
  onToggle: () => void;
  onClose: () => void;
}) {
  const { subject, lessonState } = useDay();
  const t = useT();
  const row = useRef<HTMLLIElement>(null);
  const button = useRef<HTMLButtonElement>(null);
  const state = lessonState(subject, lesson.id);
  const stateLabel = {
    done: t("انتهيت منه", "finished"),
    current: t("درسك الآن", "up next"),
    locked: t("مغلق", "locked"),
  }[state];

  useEffect(() => {
    if (!open) return;
    const onPointer = (event: PointerEvent) => {
      if (!row.current?.contains(event.target as Node)) onClose();
    };
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      onClose();
      button.current?.focus();
    };
    document.addEventListener("pointerdown", onPointer);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onPointer);
      document.removeEventListener("keydown", onKey);
    };
  }, [open, onClose]);

  return (
    <li ref={row} className={`relative isolate mb-7 flex justify-center ${open ? "z-[25]" : ""} ${state === "current" ? "mt-[76px] first:mt-0" : ""}`}>
      <div className="relative" style={{ insetInlineStart: offset }}>
        {state === "current" && (
          <>
            <span aria-hidden="true" className="absolute -inset-x-3 -bottom-5 -top-3 rounded-full border-[7px] border-line" />
            {showStart && (
              <span
                aria-hidden="true"
                className="bob pointer-events-none absolute -top-14 left-1/2 z-10 -ml-14 w-28 rounded-xl border-2 border-line bg-page py-1.5 text-center text-[1.1875rem] font-bold text-tone after:absolute after:-bottom-[9px] after:left-1/2 after:-ml-2 after:size-4 after:rotate-45 after:border-b-2 after:border-r-2 after:border-line after:bg-page"
              >
                {t("ابدأ", "Start")}
              </span>
            )}
          </>
        )}
        <button
          ref={button}
          type="button"
          data-state={state}
          data-gold={lesson.kind === "exam" && state === "done"}
          aria-expanded={open}
          aria-label={`${t(lesson.title)}، ${stateLabel}`}
          onClick={onToggle}
          className="node relative"
        >
          <StepGlyph kind={lesson.kind} state={state} />
        </button>
      </div>
      {open && <StepCard lesson={lesson} state={state} offset={offset} />}
    </li>
  );
}

function StepCard({ lesson, state, offset }: { lesson: Lesson; state: LessonState; offset: number }) {
  const { lang, subject, files } = useDay();
  const t = useT();
  const count = useCount();
  const { lessons } = units[subject].find((unit) => unit.lessons.includes(lesson))!;
  const task = homework.find((item) => item.lessonId === lesson.id);
  const handedIn = task && (task.handedIn || task.id in files);
  const score = task?.handedIn?.score;
  const locked = state === "locked";
  const card = useRef<HTMLDivElement>(null);

  // A step near the bottom of the screen opens its card below the fold.
  useEffect(() => {
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    card.current?.scrollIntoView({ block: "nearest", behavior: calm ? "auto" : "smooth" });
  }, []);

  const note = {
    done: score !== undefined
      ? t(`انتهيت منه. درجة الواجب ${score} من ${task?.handedIn?.outOf}.`, `Finished. Homework score ${score} out of ${task?.handedIn?.outOf}.`)
      : t("انتهيت منه. راجعه في أي وقت.", "Finished. Review it any time."),
    current: t(
      `الخطوة ${lessons.indexOf(lesson) + 1} من ${lessons.length} في هذه الوحدة`,
      `Step ${lessons.indexOf(lesson) + 1} of ${lessons.length} in this unit`,
    ),
    locked: lesson.opens
      ? t(`يشرحه معلمك: ${lesson.opens.ar}.`, `Your teacher covers it: ${lesson.opens.en}.`)
      : t("أكمل الخطوة السابقة أولاً.", "Finish the step before it first."),
  }[state];

  return (
    <div ref={card} className="absolute inset-x-0 top-[92px] mx-auto w-full max-w-[330px] scroll-mb-28 md:scroll-mb-6">
      <div className={`pop relative rounded-2xl p-5 ${locked ? "border-2 border-line bg-sunk" : "bg-tone text-white"}`}>
        <span
          aria-hidden="true"
          className={`absolute -top-2 size-5 rotate-45 rounded-sm ${locked ? "border-l-2 border-t-2 border-line bg-sunk" : "bg-tone"}`}
          style={{ insetInlineStart: `calc(50% - 10px + ${offset}px)` }}
        />
        <p className="text-[1.375rem] font-bold leading-snug">{t(lesson.title)}</p>
        <p className={`mt-1 text-[1.1875rem] font-bold leading-snug ${locked ? "text-muted" : ""}`}>{note}</p>
        <div className="mt-4 space-y-2">
          <Link
            href={`/${lang}/lessons/${lesson.id}`}
            className={`press w-full ${locked ? "press-plain" : "press-white"}`}
          >
            {state === "current"
              ? t(`ابدأ واكسب ${count(pointsFor.lesson, "point")}`, `Start for ${count(pointsFor.lesson, "point")}`)
              : state === "done"
                ? t("راجع الدرس", "Review lesson")
                : t("شاهد خطة الدرس", "See the lesson plan")}
          </Link>
          {task && !locked && (
            <Link
              href={`/${lang}/homework#${task.id}`}
              className="press w-full"
              style={{ background: "var(--sun)", color: "var(--sun-ink)", boxShadow: "0 4px 0 var(--sun-deep)" }}
            >
              {handedIn ? t("شاهد الواجب", "See homework") : t("سلّم الواجب", "Hand in homework")}
            </Link>
          )}
        </div>
      </div>
    </div>
  );
}
