"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { homework, pointsFor, subjects, units, type Lesson } from "@/lib/data";
import { GlyphCheck, GlyphList, GlyphLock, GlyphPencil, GlyphStar, GlyphTrophy, Hudhud } from "./icons";
import { CheckInCard, ClassLeague, Quests } from "./rail";
import { useCount, useDay, usePageState, useT, type LessonState } from "./store";
import { SubjectTabs } from "./subject-tabs";
import { useRevealed } from "./ui";

/** How far each step sits from the centre line, in pixels, before it repeats. */
const wave = [0, -44, -70, -44, 0, 44, 70, 44];

export function LearnHome() {
  const { lang, subject, finished, lessonState } = useDay();
  const t = useT();
  const [openId, setOpenId] = usePageState<string | null>(null);

  return (
    <>
      <h1 className="sr-only">{t("دروسي", "My lessons")}</h1>
      <div className="mb-6 lg:hidden">
        <CheckInCard />
      </div>

      <SubjectTabs attached onChange={() => setOpenId(null)} />

      <div data-tone={subjects[subject].tone}>
        {units[subject].map((unit, unitIndex) => {
          const before = units[subject].slice(0, unitIndex).reduce((sum, u) => sum + u.lessons.length, 0);
          const done = Math.max(0, Math.min(unit.lessons.length, finished[subject] - before));
          return (
            <section key={unitIndex} className="mb-10" aria-labelledby={`unit-${unitIndex}`}>
              <div className={`sticky top-[52px] z-20 bg-page lg:top-0 ${unitIndex > 0 ? "pt-4" : ""}`}>
                <div className={`paper flex items-center justify-between gap-4 py-3 pe-3 ps-5 ${unitIndex > 0 ? "rounded-[18px]" : "rounded-b-[18px]"}`}>
                  <h2 id={`unit-${unitIndex}`} className="flex-1 text-2xl leading-tight sm:text-[1.75rem]">
                    {t(`الوحدة\u00a0${unitIndex + 1}: ${unit.title.ar}`, `Unit\u00a0${unitIndex + 1}: ${unit.title.en}`)}
                  </h2>
                  <p className="shrink-0 text-lg font-medium tabular-nums">
                    {t(`${done} من ${unit.lessons.length}`, `${done} of ${unit.lessons.length}`)}
                  </p>
                  <Link
                    href={`/${lang}/units`}
                    aria-label={t("كل الوحدات", "All units")}
                    title={t("كل الوحدات", "All units")}
                    className="grid size-11 shrink-0 place-items-center rounded-full bg-white hover:bg-[#ececea]"
                  >
                    <GlyphList size={24} />
                  </Link>
                </div>
              </div>

              <div className="relative">
                {unit.lessons.length > 2 && (
                  <div
                    className={`pointer-events-none absolute top-[210px] ${unitIndex % 2 ? "start-[4%] ltr:-scale-x-100" : "end-[4%] rtl:-scale-x-100"}`}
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
                      next={unit.lessons[index + 1] && {
                        offset: wave[(index + 1) % wave.length] * (unitIndex % 2 ? -1 : 1),
                        state: lessonState(subject, unit.lessons[index + 1].id),
                      }}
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

function StepGlyph({ kind, state }: { kind: Lesson["kind"]; state: LessonState }) {
  if (kind === "exam") return <GlyphTrophy size={36} />;
  if (state === "locked") return <GlyphLock size={36} />;
  if (state === "done") return <GlyphCheck size={36} />;
  return kind === "quiz" ? <GlyphPencil size={36} /> : <GlyphStar size={36} />;
}

/** The dashed line to the next step. Black once the student has walked it. */
function Trail({ from, to, drop, walked }: { from: number; to: number; drop: number; walked: boolean }) {
  return (
    <svg
      aria-hidden="true"
      width="200"
      height={drop}
      className={`pointer-events-none absolute left-1/2 top-9 -z-10 -ml-[100px] overflow-visible rtl:-scale-x-100 ${walked ? "text-ink" : "text-ink/25"}`}
    >
      <path
        d={`M${100 + from} 0C${100 + from} ${drop / 2} ${100 + to} ${drop / 2} ${100 + to} ${drop}`}
        fill="none" stroke="currentColor" strokeWidth="3" strokeDasharray="7 7"
      />
    </svg>
  );
}

function Step({
  lesson, offset, open, showStart, onToggle, onClose, next,
}: {
  lesson: Lesson;
  offset: number;
  open: boolean;
  showStart: boolean;
  onToggle: () => void;
  onClose: () => void;
  next?: { offset: number; state: LessonState };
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
    <li ref={row} className={`relative isolate mb-8 flex justify-center ${open ? "z-[25]" : ""} ${state === "current" ? "mt-[88px] first:mt-4" : ""}`}>
      {next && <Trail from={offset} to={next.offset} drop={next.state === "current" ? 160 : 104} walked={state === "done" && next.state !== "locked"} />}
      <div className="relative" style={{ insetInlineStart: offset }}>
        {state === "current" && showStart && (
          <span
            aria-hidden="true"
            className="bob pointer-events-none absolute -top-[60px] left-1/2 z-10 -ml-14 w-28 rounded-full bg-ink py-1.5 text-center text-lg font-medium text-white after:absolute after:-bottom-1 after:left-1/2 after:-ml-1.5 after:size-3 after:rotate-45 after:bg-ink"
          >
            {t("ابدأ", "Start")}
          </span>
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
  const card = useRevealed<HTMLDivElement>();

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
      <div className={`pop relative rounded-[18px] p-5 shadow-lift ring-4 ring-white ${locked ? "bg-white" : "paper"}`}>
        <span
          aria-hidden="true"
          className={`absolute -top-2.5 size-5 rotate-45 border-l-4 border-t-4 border-white ${locked ? "bg-white" : "bg-tone"}`}
          style={{ insetInlineStart: `calc(50% - 10px + ${offset}px)` }}
        />
        <p className="display text-[1.625rem]">{t(lesson.title)}</p>
        <p className={`mt-1 text-lg leading-snug ${locked ? "text-muted" : ""}`}>{note}</p>
        <div className="mt-4 space-y-2">
          <Link href={`/${lang}/lessons/${lesson.id}${locked ? "" : "/practice"}`} className={`btn w-full ${locked ? "btn-plain" : ""}`}>
            {state === "current"
              ? t(`ابدأ واكسب ${count(pointsFor.lesson, "point")}`, `Start for ${count(pointsFor.lesson, "point")}`)
              : state === "done"
                ? t("تدرّب مرة أخرى", "Practise again")
                : t("شاهد خطة الدرس", "See the lesson plan")}
          </Link>
          {task && !locked && (
            <Link href={`/${lang}/homework#${task.id}`} className="btn btn-plain w-full">
              {handedIn ? t("شاهد الواجب", "See homework") : t("سلّم الواجب", "Hand in homework")}
            </Link>
          )}
          {!locked && (
            <Link href={`/${lang}/lessons/${lesson.id}`} className="block py-1 text-center text-lg font-medium underline underline-offset-4">
              {t("خطة الدرس", "Lesson plan")}
            </Link>
          )}
        </div>
      </div>
    </div>
  );
}
