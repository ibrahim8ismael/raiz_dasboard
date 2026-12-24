"use client";

import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import {
  canteenBalance, finishedAtStart, homework, league, lessonsOf, pointsAtStart, pointsFor,
  streakBeforeToday, student, subjectIds, type SubjectId,
} from "@/lib/data";
import type { Lang, Text } from "@/lib/i18n";

export type LessonState = "done" | "current" | "locked";

/**
 * Everything the student does in this session. It lives in memory only:
 * a reload starts the sample day again.
 */
function useStudentDay() {
  const [subject, setSubject] = useState<SubjectId>("math");
  const [checkedIn, setCheckedIn] = useState(false);
  const [finished, setFinished] = useState(finishedAtStart);
  const [files, setFiles] = useState<Record<string, string>>({});
  const [joined, setJoined] = useState<string[]>([]);
  const [spent, setSpent] = useState(0);

  const lessonsToday = subjectIds.reduce((sum, id) => sum + finished[id] - finishedAtStart[id], 0);
  const homeworkToday = Object.keys(files).length;
  const earnedToday =
    (checkedIn ? pointsFor.checkIn : 0) +
    lessonsToday * pointsFor.lesson +
    homeworkToday * pointsFor.homework;

  function lessonState(id: SubjectId, lessonId: string): LessonState {
    const lessons = lessonsOf(id);
    const index = lessons.findIndex((item) => item.id === lessonId);
    if (index < finished[id]) return "done";
    return index === finished[id] && !lessons[index].opens ? "current" : "locked";
  }

  return {
    subject, setSubject,
    checkedIn, checkIn: () => setCheckedIn(true),
    finished, lessonState,
    finishLesson(id: SubjectId, lessonId: string) {
      if (lessonState(id, lessonId) !== "current") return;
      setFinished((all) => ({ ...all, [id]: all[id] + 1 }));
    },
    files,
    handIn: (id: string, file: string) => setFiles((all) => ({ ...all, [id]: file })),
    openHomework: homework.filter((item) => !item.handedIn && !(item.id in files)),
    joined,
    toggleJoined: (id: string) =>
      setJoined((all) => (all.includes(id) ? all.filter((other) => other !== id) : [...all, id])),
    balance: canteenBalance - spent,
    pay: (amount: number) => setSpent((total) => total + amount),
    lessonsToday, homeworkToday,
    points: pointsAtStart + earnedToday,
    streak: streakBeforeToday + (checkedIn ? 1 : 0),
    standings: league
      .map((row) => (row.id === student.classId ? { ...row, points: row.points + earnedToday } : row))
      .sort((a, b) => b.points - a.points),
  };
}

type Day = ReturnType<typeof useStudentDay> & { lang: Lang };
const DayContext = createContext<Day | null>(null);

export function DayProvider({ lang, children }: { lang: Lang; children: ReactNode }) {
  const day = useStudentDay();
  return <DayContext value={{ ...day, lang }}>{children}</DayContext>;
}

export function useDay() {
  const day = useContext(DayContext);
  if (!day) throw new Error("useDay needs a DayProvider above it");
  return day;
}

/**
 * State that goes back to its first value when the student leaves the page.
 * Pass a string, a boolean or null: a new object each render would reset it.
 * Next.js keeps visited pages alive in the background, so plain state would
 * still be there on return. Leaving the page runs the effect's cleanup.
 */
export function usePageState<T>(initial: T) {
  const [value, setValue] = useState<T>(initial);
  useEffect(() => () => setValue(initial), [initial]);
  return [value, setValue] as const;
}

/** Returns t("عربي", "English"), which also accepts a Text from the data. */
export function useT() {
  const { lang } = useDay();
  return (ar: string | Text, en?: string) =>
    typeof ar === "string" ? (lang === "ar" ? ar : (en ?? ar)) : ar[lang];
}

/** Arabic changes the noun with the number: 10 جنيهات, 20 جنيهاً, 100 جنيه. */
export function useCount() {
  const { lang } = useDay();
  return (n: number, noun: "point" | "day" | "pound") => {
    const rest = n % 100;
    const form = rest >= 3 && rest <= 10 ? 0 : rest > 10 ? 1 : 2;
    const words = {
      point: [["نقاط", "نقطة", "نقطة"][form], n === 1 ? "point" : "points"],
      day: [["أيام", "يوماً", "يوم"][form], n === 1 ? "day" : "days"],
      pound: [["جنيهات", "جنيهاً", "جنيه"][form], "EGP"],
    }[noun];
    return `${n} ${lang === "ar" ? words[0] : words[1]}`;
  };
}
