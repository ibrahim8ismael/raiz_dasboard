"use client";

import { createContext, useContext, useEffect, useState, useSyncExternalStore, type ReactNode } from "react";
import { browserStore, inCookie, inSession } from "@/lib/browser-store";
import {
  canteenBalance, finishedAtStart, homework, league, lessonsOf, pointsAtStart, pointsFor,
  streakBeforeToday, student, subjectIds, type SubjectId,
} from "@/lib/data";
import type { Lang, Text } from "@/lib/i18n";
import { goals, profileCookie, readProfile, type Profile } from "@/lib/profile";

export type LessonState = "done" | "current" | "locked";

/** What the student did today. Kept until the browser tab closes. */
type Actions = {
  subject: SubjectId | null;
  checkedIn: boolean;
  finished: Record<SubjectId, number>;
  /** Homework id to file name. */
  files: Record<string, string>;
  joined: string[];
  spent: number;
};
const nothingYet: Actions = {
  subject: null, checkedIn: false, finished: finishedAtStart, files: {}, joined: [], spent: 0,
};

const actionStore = browserStore<Actions>(nothingYet, inSession("school-os-day"), (saved) => ({
  ...nothingYet,
  ...(saved as Partial<Actions>),
}));
const profileStore = browserStore<Profile | null>(null, inCookie(profileCookie), readProfile);

const update = (change: Partial<Actions>) => actionStore.set({ ...actionStore.get(), ...change });

function lessonState(finished: Actions["finished"], subject: SubjectId, lessonId: string): LessonState {
  const lessons = lessonsOf(subject);
  const index = lessons.findIndex((item) => item.id === lessonId);
  if (index < finished[subject]) return "done";
  return index === finished[subject] && !lessons[index].opens ? "current" : "locked";
}

function useStudentDay() {
  const actions = useSyncExternalStore(actionStore.subscribe, actionStore.get, actionStore.getOnServer);
  const profile = useSyncExternalStore(profileStore.subscribe, profileStore.get, profileStore.getOnServer);
  const { checkedIn, finished, files, joined, spent } = actions;

  const lessonsToday = subjectIds.reduce((sum, id) => sum + finished[id] - finishedAtStart[id], 0);
  const homeworkToday = Object.keys(files).length;
  const earnedToday =
    (checkedIn ? pointsFor.checkIn : 0) +
    lessonsToday * pointsFor.lesson +
    homeworkToday * pointsFor.homework;
  const classId = profile?.classId ?? student.defaultClass;

  return {
    profile,
    saveProfile(next: Profile) {
      profileStore.set(next);
      update({ subject: next.subject });
    },
    classId,
    goal: profile?.goal ?? goals[1].points,
    subject: actions.subject ?? profile?.subject ?? "math",
    setSubject: (subject: SubjectId) => update({ subject }),
    checkedIn,
    checkIn: () => update({ checkedIn: true }),
    finished,
    lessonState: (subject: SubjectId, lessonId: string) => lessonState(finished, subject, lessonId),
    /** Returns the points earned: nothing when the lesson was already finished. */
    finishLesson(subject: SubjectId, lessonId: string) {
      const now = actionStore.get().finished;
      if (lessonState(now, subject, lessonId) !== "current") return 0;
      update({ finished: { ...now, [subject]: now[subject] + 1 } });
      return pointsFor.lesson;
    },
    files,
    handIn: (id: string, file: string) => update({ files: { ...files, [id]: file } }),
    openHomework: homework.filter((item) => !item.handedIn && !(item.id in files)),
    joined,
    toggleJoined: (id: string) =>
      update({ joined: joined.includes(id) ? joined.filter((other) => other !== id) : [...joined, id] }),
    balance: canteenBalance - spent,
    pay: (amount: number) => update({ spent: spent + amount }),
    lessonsToday, homeworkToday, earnedToday,
    points: pointsAtStart + earnedToday,
    streak: streakBeforeToday + (checkedIn ? 1 : 0),
    standings: league
      .map((row) => (row.id === classId ? { ...row, points: row.points + earnedToday } : row))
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

/** A key that changes when the student leaves the page, to start a whole component afresh. */
export function useVisitKey() {
  const [visit, setVisit] = useState(0);
  useEffect(() => () => setVisit((n) => n + 1), []);
  return visit;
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
