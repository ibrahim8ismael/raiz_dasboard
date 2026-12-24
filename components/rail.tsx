"use client";

import Link from "next/link";
import { pointsFor, today, week } from "@/lib/data";
import { FlameIcon, Hudhud, StarIcon, WalletIcon } from "./icons";
import { useCount, useDay, useT } from "./store";
import { Bar, Mark } from "./ui";

export function Stats() {
  const { lang, streak, points, balance } = useDay();
  const t = useT();
  const count = useCount();
  const item = "flex h-9 items-center gap-1.5 rounded-full bg-tab px-3.5 text-lg font-semibold tabular-nums";
  return (
    <div className="flex items-center justify-between gap-2">
      <Link href={`/${lang}/attendance`} data-tone="peach" className={`${item} hover:bg-tone`} aria-label={t(`حضور متواصل: ${count(streak, "day")}`, `Attendance streak: ${count(streak, "day")}`)}>
        <FlameIcon size={22} /> {streak}
      </Link>
      <span data-tone="yellow" className={item}>
        <StarIcon size={22} /> {points}
        <span className="sr-only">{t("نقطة", "points")}</span>
      </span>
      <Link href={`/${lang}/canteen`} data-tone="green" className={`${item} hover:bg-tone`} aria-label={t(`رصيد الكانتين: ${count(balance, "pound")}`, `Canteen balance: ${count(balance, "pound")}`)}>
        <WalletIcon size={22} /> {balance}
      </Link>
    </div>
  );
}

export function CheckInCard() {
  const { checkedIn, checkIn, lang } = useDay();
  const t = useT();
  const first = week[today.dayIndex].periods[0];
  return (
    <section className="scene rounded-[18px] p-5 pb-6 shadow-lift [--hills:64px] [--rip-height:20px] [--rip:600px_20px]">
      {/* eslint-disable-next-line @next/next/no-img-element -- a decorative drawing that needs no resizing */}
      <img src="/paper/cloud.svg" alt="" width={230} height={106} className="pointer-events-none absolute -end-20 -top-6 -z-10" />
      <div aria-hidden="true" className="hills" />
      <h2 className="text-[1.75rem]">{checkedIn ? t("أنت حاضر اليوم", "You’re in today") : t("سجّل حضورك", "Check in for today")}</h2>
      <p className="mt-1">
        {checkedIn
          ? t("سيؤكد معلم الحصة الأولى حضورك.", "Your first teacher will confirm it.")
          : t(`${today.label.ar}. تبدأ الحصة الأولى ${first.time}.`, `${today.label.en}. First class starts at ${first.time}.`)}
      </p>
      <div className="mt-4 flex items-end justify-between gap-3">
        {checkedIn ? (
          <Link href={`/${lang}/schedule`} className="btn btn-plain">{t("شاهد حصص اليوم", "See today’s classes")}</Link>
        ) : (
          <button type="button" onClick={checkIn} className="btn min-w-36">{t("أنا حاضر", "I’m here")}</button>
        )}
        <Hudhud size={84} className="-my-3 shrink-0 ltr:me-1 rtl:-scale-x-100" />
      </div>
    </section>
  );
}

export function Quests() {
  const { checkedIn, homeworkToday, lessonsToday, earnedToday, goal, lang } = useDay();
  const t = useT();
  const count = useCount();
  const quests = [
    { id: "in", label: t("سجّل حضورك", "Check in"), done: checkedIn, points: pointsFor.checkIn, href: "attendance" },
    { id: "lesson", label: t("راجع درساً واحداً", "Review one lesson"), done: lessonsToday > 0, points: pointsFor.lesson, href: "" },
    { id: "homework", label: t("سلّم واجب اليوم", "Hand in one homework"), done: homeworkToday > 0, points: pointsFor.homework, href: "homework" },
  ];
  return (
    <section className="card p-4" data-tone="yellow">
      <h2 className="text-[1.625rem]">{t("مهام اليوم", "Daily quests")}</h2>
      <p className="mb-2">
        {earnedToday >= goal
          ? t(`حققت هدفك اليوم: ${count(goal, "point")}.`, `You reached today’s goal of ${count(goal, "point")}.`)
          : t(`كسبت ${earnedToday} من ${count(goal, "point")} اليوم.`, `${earnedToday} of ${count(goal, "point")} earned today.`)}
      </p>
      <Bar value={earnedToday} max={goal} label={t("هدف اليوم", "Today’s goal")} />
      <ul className="mt-3">
        {quests.map((quest) => (
          <li key={quest.id} className="flex items-center gap-3 border-t border-line first:border-0 last:-mb-2">
            <Mark done={quest.done} />
            <Link href={`/${lang}/${quest.href}`} className="flex-1 py-3 font-medium leading-snug hover:underline">
              {quest.label}
              <span className="sr-only">{quest.done ? t("، تمت", ", done") : ""}</span>
            </Link>
            <span className="shrink-0 tabular-nums">{count(quest.points, "point")}</span>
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
    <section className="card p-4" data-tone="blue">
      <h2 className="text-[1.625rem]">{t("دوري الفصول", "Class league")}</h2>
      <p>
        {rank === 0
          ? t("فصلك في المركز الأول.", "Your class is in first place.")
          : t(
              `باقي ${gap} نقطة لتلحقوا بفصل ${standings[rank - 1].name.ar}.`,
              `${gap} points to catch ${standings[rank - 1].name.en}.`,
            )}
      </p>
      <ol className="-mx-1.5 mt-2">
        {standings.map((row, index) => {
          const mine = row.id === classId;
          return (
            <li key={row.id} className={`flex items-center gap-3 px-3 py-1.5 text-lg ${mine ? "rounded-[10px] bg-white font-semibold" : ""}`}>
              <span className="w-4 text-center font-semibold tabular-nums">{index + 1}</span>
              <span className="flex-1">
                {t(row.name)} {mine && <span className="text-base font-normal">{t("(فصلك)", "(you)")}</span>}
              </span>
              <span className="tabular-nums">{row.points.toLocaleString("en-US")}</span>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
