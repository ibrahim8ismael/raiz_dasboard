"use client";

import Link from "next/link";
import { useState } from "react";
import {
  grades, homework, isSchoolDay, menu, month, news, percent, presentBeforeToday, subjectIds, subjects,
  supportTopics, today, week, type Homework,
} from "@/lib/data";
import { Food, GlyphCheck, Hudhud } from "./icons";
import { useCount, useDay, usePageState, useT } from "./store";
import { Bar, PageTitle, SubjectTile } from "./ui";

/* --------------------------------------------------------------- timetable */

export function Timetable() {
  const { lang } = useDay();
  const t = useT();
  const [day, setDay] = useState(today.dayIndex);
  return (
    <>
      <PageTitle note={t(today.label)}>{t("الجدول الدراسي", "Timetable")}</PageTitle>
      <div role="group" aria-label={t("اختر اليوم", "Choose a day")} className="mb-5 grid grid-cols-5 gap-1 rounded-full bg-white p-1.5 shadow-[0_4px_12px_rgb(0_0_0/0.07)]">
        {week.map((item, index) => (
          <button
            key={index}
            type="button"
            aria-pressed={index === day}
            onClick={() => setDay(index)}
            className={`h-11 rounded-full text-sm font-medium min-[380px]:text-base sm:text-lg ${index === day ? "bg-ink text-white" : "hover:bg-wash"}`}
          >
            {t(item.day)}
          </button>
        ))}
      </div>
      <ol className="space-y-3">
        {week[day].periods.map((period) =>
          "break" in period ? (
            <li key={period.time} className="flex items-center gap-4 rounded-2xl bg-wash px-6 py-2.5 text-lg">
              <span className="w-14 tabular-nums">{period.time}</span> {t(period.break)}
            </li>
          ) : (
            <li key={period.time} data-tone={subjects[period.subject].tone} className="card flex flex-wrap items-center gap-x-4 gap-y-3 px-4 py-3">
              <span className="w-14 text-lg font-semibold tabular-nums">{period.time}</span>
              <SubjectTile subject={period.subject} />
              <div className="min-w-0 flex-1 basis-40">
                <h2 className="text-2xl">{t(subjects[period.subject].name)}</h2>
                <p className="text-muted">
                  {t(period.room)}{t("، ", ", ")}{t(period.substitute ?? subjects[period.subject].teacher)}
                </p>
              </div>
              <Link href={`/${lang}/lessons/${period.lessonId}`} className="btn btn-plain w-full sm:w-auto">
                {t("خطة الدرس", "Lesson plan")}
              </Link>
            </li>
          ),
        )}
      </ol>
    </>
  );
}

/* ---------------------------------------------------------------- homework */

export function HomeworkList() {
  const { openHomework, files } = useDay();
  const t = useT();
  const justNow = homework.filter((item) => item.id in files);
  const earlier = homework.filter((item) => item.handedIn);
  return (
    <>
      <PageTitle
        note={
          openHomework.length === 0
            ? t("لا يوجد واجب مطلوب الآن.", "Nothing to hand in right now.")
            : t(`عدد الواجبات المطلوبة: ${openHomework.length}`, `${openHomework.length} to hand in`)
        }
      >
        {t("الواجبات", "Homework")}
      </PageTitle>

      {openHomework.length === 0 ? (
        <div data-tone="green" className="card flex items-center gap-5 p-5">
          <Hudhud size={96} className="shrink-0" />
          <p className="display text-2xl">{t("سلّمت كل واجباتك. استمتع بوقتك!", "All handed in. Enjoy your time!")}</p>
        </div>
      ) : (
        <ul className="space-y-4">
          {openHomework.map((item) => <OpenHomework key={item.id} item={item} />)}
        </ul>
      )}

      <h2 className="mb-3 mt-10 text-3xl">{t("تم التسليم", "Handed in")}</h2>
      <ul className="space-y-3">
        {[...justNow, ...earlier].map((item) => {
          const score = item.handedIn?.score;
          return (
            <li key={item.id} id={item.id} data-tone={subjects[item.subject].tone} className="card scroll-mt-20 p-4">
              <div className="flex flex-wrap items-center gap-x-4">
                <SubjectTile subject={item.subject} />
                <div className="min-w-0 flex-1 basis-28">
                  <h3 className="text-2xl">{t(item.title)}</h3>
                  <p className="truncate text-muted">
                    {item.handedIn
                      ? t(`سلّمته يوم ${item.handedIn.on.ar}`, `Handed in on ${item.handedIn.on.en}`)
                      : t(`سلّمته اليوم: ${files[item.id]}`, `Handed in today: ${files[item.id]}`)}
                  </p>
                </div>
                <p className="ms-auto shrink-0 font-semibold">
                  {score === undefined
                    ? <span className="text-muted">{t("لم يُصحح بعد", "Not marked yet")}</span>
                    : <span className="text-2xl tabular-nums">{t(`${score} من ${item.handedIn!.outOf}`, `${score} / ${item.handedIn!.outOf}`)}</span>}
                </p>
              </div>
              {item.handedIn?.note && <TeacherNote>{t(item.handedIn.note)}</TeacherNote>}
            </li>
          );
        })}
      </ul>
    </>
  );
}

function OpenHomework({ item }: { item: Homework }) {
  const { handIn } = useDay();
  const t = useT();
  const [file, setFile] = useState("");
  return (
    <li id={item.id} className="card scroll-mt-20 p-4" data-tone={subjects[item.subject].tone}>
      <div className="flex items-center gap-4">
        <SubjectTile subject={item.subject} />
        <div className="min-w-0 flex-1">
          <h2 className="text-2xl">{t(item.title)}</h2>
          <p className={item.urgent ? "chip mt-1 bg-wrong text-wrong-ink" : ""}>
            {t(`موعد التسليم: ${item.due.ar}`, `Due: ${item.due.en}`)}
          </p>
        </div>
      </div>
      <form
        className="mt-4 flex flex-wrap gap-3"
        onSubmit={(event) => {
          event.preventDefault();
          if (file) handIn(item.id, file);
        }}
      >
        <label className="btn btn-plain min-w-0 flex-1 basis-44 cursor-pointer has-focus-visible:outline-2 has-focus-visible:outline-offset-3">
          <span className="truncate" dir="auto">{file || t("اختر ملفاً أو صورة", "Choose a file or photo")}</span>
          <input
            type="file"
            accept="image/*,.pdf,.doc,.docx"
            className="sr-only"
            onChange={(event) => setFile(event.target.files?.[0]?.name ?? "")}
          />
        </label>
        <button type="submit" className="btn flex-1 basis-44" disabled={!file}>
          {t("سلّم الواجب", "Hand in")}
        </button>
      </form>
    </li>
  );
}

function TeacherNote({ children }: { children: React.ReactNode }) {
  const t = useT();
  return (
    <p className="sticky-note mb-1 mt-5 px-4 py-3 text-lg leading-snug">
      <span className="font-semibold">{t("ملاحظة المعلم: ", "Teacher’s note: ")}</span>
      {children}
    </p>
  );
}

/* ------------------------------------------------------------------ grades */

export function Grades() {
  const t = useT();
  return (
    <>
      <PageTitle note={t("الفصل الدراسي الأول، حتى اليوم", "First term so far")}>{t("الدرجات", "Grades")}</PageTitle>
      <ul className="space-y-5">
        {subjectIds.map((id) => {
          const { items, note } = grades[id];
          const total = percent(items);
          return (
            <li key={id} className="card p-4" data-tone={subjects[id].tone}>
              <div className="flex items-center gap-4">
                <SubjectTile subject={id} />
                <div className="min-w-0 flex-1">
                  <h2 className="text-2xl">{t(subjects[id].name)}</h2>
                  <p className="text-muted">{t(subjects[id].teacher)}</p>
                </div>
                <p className="display text-3xl tabular-nums sm:text-4xl" dir="ltr">{total}%</p>
              </div>
              <div className="mt-4">
                <Bar value={total} max={100} label={t(subjects[id].name)} />
              </div>
              <dl className="mt-3 text-lg">
                {items.map((item) => (
                  <div key={item.title.en} className="flex justify-between gap-4 border-t border-line py-1.5 first:border-0">
                    <dt>{t(item.title)}</dt>
                    <dd className="font-semibold tabular-nums">{t(`${item.score} من ${item.outOf}`, `${item.score} / ${item.outOf}`)}</dd>
                  </div>
                ))}
              </dl>
              <TeacherNote>{t(note)}</TeacherNote>
            </li>
          );
        })}
      </ul>
    </>
  );
}

/* -------------------------------------------------------------- attendance */

export function Attendance() {
  const { checkedIn, checkIn, streak } = useDay();
  const t = useT();
  const count = useCount();
  const present = presentBeforeToday + (checkedIn ? 1 : 0);
  const absences = Object.entries(month.absences);
  const days = Array.from({ length: month.days }, (_, i) => i + 1);

  return (
    <>
      <PageTitle note={t(month.name)}>{t("الحضور", "Attendance")}</PageTitle>

      <div className="paper-ruled mb-5 flex flex-wrap items-center gap-x-5 gap-y-4 rounded-[18px] px-5 pb-5 pt-2.5">
        <p className="display flex-1 basis-52 text-3xl leading-[40px]">
          {t(`${count(streak, "day")} حضور متواصل`, `${count(streak, "day")} in a row`)}
          <span className="block font-sans text-lg font-normal leading-[40px] tracking-normal">
            {t(`حضرت ${count(present, "day")} هذا الشهر، وغبت ${absences.length}.`, `${count(present, "day")} present this month, ${absences.length} absent.`)}
          </span>
        </p>
        {checkedIn ? (
          <p className="flex items-center gap-2 text-lg font-semibold"><GlyphCheck size={26} /> {t("سجلت حضور اليوم", "Checked in today")}</p>
        ) : (
          <button type="button" onClick={checkIn} className="btn">{t("سجّل حضور اليوم", "Check in for today")}</button>
        )}
      </div>

      <section className="card card-plain p-3 sm:p-4">
        <table className="w-full table-fixed text-center">
          <caption className="sr-only">{t("أيام الحضور والغياب", "Days present and absent")}</caption>
          <thead>
            <tr className="text-sm text-muted sm:text-base">
              {t("أحد,اثنين,ثلاثاء,أربعاء,خميس,جمعة,سبت", "Sun,Mon,Tue,Wed,Thu,Fri,Sat").split(",").map((day) => (
                <th key={day} scope="col" className="pb-2 font-semibold">{day}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {Array.from({ length: Math.ceil((month.days + month.startsOn) / 7) }, (_, weekIndex) => (
              <tr key={weekIndex}>
                {Array.from({ length: 7 }, (_, dayIndex) => {
                  const date = days[weekIndex * 7 + dayIndex - month.startsOn];
                  if (!date) return <td key={dayIndex} />;
                  const absent = date in month.absences;
                  const here = isSchoolDay(date) && !absent && (date < today.date || (date === today.date && checkedIn));
                  const style = absent
                    ? "bg-wrong text-wrong-ink"
                    : here
                      ? "bg-right text-right-ink"
                      : date === today.date
                        ? "border-2 border-ink"
                        : isSchoolDay(date) ? "" : "text-muted";
                  return (
                    <td key={dayIndex} className="p-0.5">
                      <span className={`mx-auto grid size-10 place-items-center rounded-full text-[1.1875rem] font-semibold tabular-nums sm:size-12 ${style}`}>
                        {date}
                        <span className="sr-only">
                          {absent ? t("غياب", "absent") : here ? t("حضور", "present") : date === today.date ? t("اليوم", "today") : ""}
                        </span>
                      </span>
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
        <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-1">
          <li className="flex items-center gap-2"><span className="size-4 rounded-full bg-right" /> {t("حضور", "Present")}</li>
          <li className="flex items-center gap-2"><span className="size-4 rounded-full bg-wrong" /> {t("غياب", "Absent")}</li>
          <li className="flex items-center gap-2"><span className="size-4 rounded-full border-2 border-ink" /> {t("اليوم", "Today")}</li>
        </ul>
      </section>

      <h2 className="mb-3 mt-8 text-3xl">{t("أيام الغياب", "Days missed")}</h2>
      <ul className="space-y-2 text-lg">
        {absences.map(([date, reason]) => (
          <li key={date} className="rounded-xl bg-white px-4 py-3">
            <span className="font-semibold">{t(`${date} ديسمبر`, `${date} December`)}</span>{t("، ", ", ")}{t(reason)}
          </li>
        ))}
      </ul>
    </>
  );
}

/* -------------------------------------------------------------------- news */

export function News() {
  const { joined, toggleJoined } = useDay();
  const t = useT();
  return (
    <>
      <PageTitle note={t("فعاليات المدرسة وأنشطتها", "What’s on at school")}>{t("الأخبار", "News")}</PageTitle>
      <ul className="space-y-4">
        {news.map((item) => {
          const on = joined.includes(item.id);
          return (
            <li key={item.id} data-tone={item.tone} className="card overflow-hidden">
              <p className="paper px-4 pb-2 pt-1 text-lg font-semibold">{t(item.when)}</p>
              <div className="flex flex-wrap items-center gap-4 p-4">
                <div className="flex-1 basis-60">
                  <h2 className="text-2xl leading-snug">{t(item.title)}</h2>
                  <p className="mt-1 text-lg">{t(item.body)}</p>
                </div>
                {item.joinable && (
                  <button type="button" aria-pressed={on} onClick={() => toggleJoined(item.id)} className={`btn ${on ? "btn-plain" : ""}`}>
                    {on ? <><GlyphCheck size={22} /> {t("مشترك", "Joined")}</> : t("شارك", "Join")}
                  </button>
                )}
              </div>
            </li>
          );
        })}
      </ul>
    </>
  );
}

/* ----------------------------------------------------------------- canteen */

export function Canteen() {
  const { balance, pay } = useDay();
  const t = useT();
  const count = useCount();
  const [basket, setBasket] = useState<Record<string, number>>({});
  const [ordered, setOrdered] = usePageState(false);
  const total = menu.reduce((sum, item) => sum + item.price * (basket[item.id] ?? 0), 0);
  const change = (id: string, by: number) => {
    setOrdered(false);
    setBasket((all) => ({ ...all, [id]: Math.max(0, (all[id] ?? 0) + by) }));
  };

  return (
    <>
      <PageTitle note={t(`رصيدك ${count(balance, "pound")}. استلم طلبك في الفسحة.`, `You have ${count(balance, "pound")}. Pick up your order at break.`)}>
        {t("الكانتين", "Canteen")}
      </PageTitle>
      <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3">
        {menu.map((item) => {
          const quantity = basket[item.id] ?? 0;
          const tooMuch = total + item.price > balance;
          return (
            <li key={item.id} className={`card flex flex-col items-center p-3 text-center ${quantity ? "" : "card-plain"}`}>
              <Food drawing={item.drawing} />
              <h2 className="mt-2 text-lg leading-snug">{t(item.name)}</h2>
              <p className="mb-3">{count(item.price, "pound")}</p>
              {quantity === 0 ? (
                <button type="button" className="btn btn-plain mt-auto w-full" disabled={tooMuch} onClick={() => change(item.id, 1)} aria-label={t(`أضف ${item.name.ar}`, `Add ${item.name.en}`)}>
                  {t("أضف", "Add")}
                </button>
              ) : (
                <div className="mt-auto flex w-full items-center justify-between gap-1">
                  <button type="button" className="btn btn-plain px-4" onClick={() => change(item.id, -1)} aria-label={t(`قلل ${item.name.ar}`, `One less ${item.name.en}`)}>−</button>
                  <span className="text-xl font-semibold tabular-nums" aria-live="polite">{quantity}</span>
                  <button type="button" className="btn btn-plain px-4" disabled={tooMuch} onClick={() => change(item.id, 1)} aria-label={t(`زد ${item.name.ar}`, `One more ${item.name.en}`)}>+</button>
                </div>
              )}
            </li>
          );
        })}
      </ul>
      <div className="mt-6" role="status">
        {ordered && (
          <p className="mb-4 flex items-center gap-3 rounded-2xl bg-right px-5 py-4 text-lg font-medium text-right-ink">
            <GlyphCheck size={26} /> {t("تم الطلب. استلمه من شباك الكانتين في الفسحة، 10:15.", "Ordered. Pick it up at the canteen window at break, 10:15.")}
          </p>
        )}
      </div>
      <button
        type="button"
        className="btn w-full"
        disabled={total === 0}
        onClick={() => {
          pay(total);
          setBasket({});
          setOrdered(true);
        }}
      >
        {balance < Math.min(...menu.map((item) => item.price))
          ? t("انتهى رصيدك. يشحنه ولي أمرك.", "Balance used up. A parent can top it up.")
          : total === 0 ? t("اختر ما تريد", "Choose something") : t(`اطلب بـ ${count(total, "pound")}`, `Order for ${count(total, "pound")}`)}
      </button>
    </>
  );
}

/* ----------------------------------------------------------------- support */

export function Support() {
  const t = useT();
  const [topic, setTopic] = usePageState("");
  const [message, setMessage] = usePageState("");
  const [finished, setFinished] = usePageState(false);

  // Topic and message are page state on purpose: a private report must not still be
  // on screen when somebody else opens this page later.
  // There is no backend yet, so this page must never claim that a report was sent.
  if (finished) {
    return (
      <div role="status" className="flex flex-col items-center py-14 text-center">
        <Hudhud size={140} />
        <h1 className="mt-6 text-3xl">{t("هذه نسخة تجريبية", "This is a demo")}</h1>
        <p className="mb-8 mt-2 max-w-md text-xl">
          {t(
            "لم يُرسل بلاغك إلى أحد. إذا احتجت مساعدة الآن، تحدث مع الأخصائي النفسي في المدرسة أو مع شخص كبير تثق به.",
            "Your report was not sent to anyone. If you need help now, talk to the school counsellor or an adult you trust.",
          )}
        </p>
        <button type="button" className="btn btn-plain" onClick={() => setFinished(false)}>{t("ارجع", "Go back")}</button>
      </div>
    );
  }

  return (
    <form
      onSubmit={(event) => {
        event.preventDefault();
        setTopic("");
        setMessage("");
        setFinished(true);
      }}
    >
      <PageTitle note={t("يقرأ بلاغك الأخصائي النفسي فقط، ولا يراه زملاؤك أو معلموك.", "Only the school counsellor reads this. Classmates and teachers can’t see it.")}>
        {t("بلّغ بسرية", "Private help")}
      </PageTitle>
      <fieldset>
        <legend className="mb-3 text-xl font-semibold">{t("ما الموضوع؟", "What is it about?")}</legend>
        <div className="flex flex-wrap gap-2.5">
          {supportTopics.map(({ id, label }) => (
            <label
              key={id}
              className="option !rounded-full !py-2"
              data-look={topic === id ? "picked" : undefined}
            >
              <input type="radio" name="topic" value={id} checked={topic === id} onChange={() => setTopic(id)} className="sr-only" />
              {t(label)}
            </label>
          ))}
        </div>
      </fieldset>
      <label htmlFor="message" className="mb-3 mt-7 block text-xl font-semibold">{t("احكِ لنا ما حدث", "Tell us what happened")}</label>
      <textarea
        id="message"
        rows={6}
        value={message}
        onChange={(event) => setMessage(event.target.value)}
        className="field"
      />
      <button type="submit" className="btn mt-5 w-full" disabled={!topic || !message.trim()}>
        {t("أرسل البلاغ", "Send report")}
      </button>
    </form>
  );
}
