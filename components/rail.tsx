"use client";

import Link from "next/link";
import { pointsFor, today, week } from "@/lib/data";
import { FlameIcon, GlyphCheck, Hudhud, StarIcon, WalletIcon } from "./icons";
import { useCount, useDay, useT } from "./store";
import { Bar } from "./ui";

export function Stats() {
  const { lang, streak, points, balance } = useDay();
  const t = useT();
  const count = useCount();
  const item = "flex items-center gap-1.5 rounded-xl px-2 py-1.5 text-lg font-bold tabular-nums";
  return (
    <div className="flex items-center justify-between gap-1">
      <Link href={`/${lang}/attendance`} className={`${item} hover:bg-sunk`} aria-label={t(`حضور متواصل: ${count(streak, "day")}`, `Attendance streak: ${count(streak, "day")}`)}>
        <FlameIcon size={28} /> {streak}
      </Link>
      <span className={item}>
        <StarIcon size={28} /> {points}
        <span className="sr-only">{t("نقطة", "points")}</span>
      </span>
      <Link href={`/${lang}/canteen`} className={`${item} hover:bg-sunk`} aria-label={t(`رصيد الكانتين: ${count(balance, "pound")}`, `Canteen balance: ${count(balance, "pound")}`)}>
        <WalletIcon size={28} /> {balance}
      </Link>
    </div>
  );
}

export function CheckInCard() {
  const { checkedIn, checkIn, lang } = useDay();
  const t = useT();
  const first = week[today.dayIndex].periods[0];
  return (
    <section className="card p-5">
      <div className="flex items-start justify-between gap-3">
        <div>
          <h2 className="text-xl font-bold leading-snug">
            {checkedIn ? t("أنت حاضر اليوم", "You’re in today") : t("سجّل حضورك", "Check in for today")}
          </h2>
          <p className="mt-1 text-muted">
            {checkedIn
              ? t("سيؤكد معلم الحصة الأولى حضورك.", "Your first teacher will confirm it.")
              : t(`${today.label.ar}. تبدأ الحصة الأولى ${first.time}.`, `${today.label.en}. First class starts at ${first.time}.`)}
          </p>
        </div>
        <Hudhud size={76} className="-mt-1 shrink-0 rtl:-scale-x-100" />
      </div>
      {checkedIn ? (
        <Link href={`/${lang}/schedule`} className="press press-plain mt-4 w-full">
          {t("شاهد حصص اليوم", "See today’s classes")}
        </Link>
      ) : (
        <button type="button" onClick={checkIn} data-tone="sky" className="press mt-4 w-full">
          {t("أنا حاضر", "I’m here")}
        </button>
      )}
    </section>
  );
}

export function Quests() {
  const { checkedIn, homeworkToday, lessonsToday, earnedToday, goal, lang } = useDay();
  const t = useT();
  const count = useCount();
  const quests = [
    { id: "in", label: t("سجّل حضورك", "Check in"), done: checkedIn ? 1 : 0, points: pointsFor.checkIn, href: "attendance" },
    { id: "lesson", label: t("راجع درساً واحداً", "Review one lesson"), done: Math.min(1, lessonsToday), points: pointsFor.lesson, href: "" },
    { id: "homework", label: t("سلّم واجب اليوم", "Hand in one homework"), done: Math.min(1, homeworkToday), points: pointsFor.homework, href: "homework" },
  ];
  return (
    <section className="card p-5">
      <h2 className="text-xl font-bold">{t("مهام اليوم", "Daily quests")}</h2>
      <p className="mt-1 text-muted">
        {earnedToday >= goal
          ? t(`حققت هدفك اليوم: ${count(goal, "point")}.`, `You reached today’s goal of ${count(goal, "point")}.`)
          : t(`كسبت ${earnedToday} من ${count(goal, "point")} اليوم.`, `${earnedToday} of ${count(goal, "point")} earned today.`)}
      </p>
      <ul className="mt-3 space-y-4">
        {quests.map((quest) => (
          <li key={quest.id} className="flex items-center gap-3">
            {quest.done ? (
              <span className="grid size-10 shrink-0 place-items-center rounded-full bg-sun text-sun-ink">
                <GlyphCheck size={24} />
              </span>
            ) : (
              <StarIcon size={40} className="shrink-0" />
            )}
            <div className="min-w-0 flex-1">
              <div className="mb-1 flex justify-between gap-2">
                <Link href={`/${lang}/${quest.href}`} className="font-bold hover:underline">{quest.label}</Link>
                <span className="shrink-0 text-muted">{count(quest.points, "point")}</span>
              </div>
              <Bar value={quest.done} max={1} label={quest.label} gold />
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}

export function ClassLeague() {
  const { standings, classId } = useDay();
  const t = useT();
  const rank = standings.findIndex((row) => row.id === classId);
  const gap = rank > 0 ? standings[rank - 1].points - standings[rank].points : 0;
  return (
    <section className="card p-5">
      <h2 className="text-xl font-bold">{t("دوري الفصول", "Class league")}</h2>
      <p className="mt-1 text-muted">
        {rank === 0
          ? t("فصلك في المركز الأول.", "Your class is in first place.")
          : t(
              `باقي ${gap} نقطة لتلحقوا بفصل ${standings[rank - 1].name.ar}.`,
              `${gap} points to catch ${standings[rank - 1].name.en}.`,
            )}
      </p>
      <ol className="mt-3 space-y-1">
        {standings.map((row, index) => {
          const mine = row.id === classId;
          return (
            <li
              key={row.id}
              className={`flex items-center gap-3 rounded-xl px-3 py-1.5 text-lg ${mine ? "bg-select font-bold text-select-ink" : ""}`}
            >
              <span className="w-5 text-center font-bold tabular-nums">{index + 1}</span>
              <span className="flex-1">
                {t(row.name)} {mine && <span className="text-base font-medium">{t("(فصلك)", "(you)")}</span>}
              </span>
              <span className="tabular-nums">{row.points.toLocaleString("en-US")}</span>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
