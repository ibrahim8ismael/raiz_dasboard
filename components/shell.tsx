"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { student } from "@/lib/data";
import {
  AttendanceIcon, CanteenIcon, GlyphMore, GlyphPerson, GradesIcon, HomeworkIcon, LearnIcon, NewsIcon, ScheduleIcon, SupportIcon,
} from "./icons";
import { CheckInCard, ClassLeague, Quests, Stats } from "./rail";
import { useDay, useT } from "./store";

const items = [
  { path: "", label: { ar: "دروسي", en: "Learn" }, Icon: LearnIcon },
  { path: "schedule", label: { ar: "الجدول", en: "Timetable" }, Icon: ScheduleIcon },
  { path: "homework", label: { ar: "الواجبات", en: "Homework" }, Icon: HomeworkIcon },
  { path: "grades", label: { ar: "الدرجات", en: "Grades" }, Icon: GradesIcon },
  { path: "attendance", label: { ar: "الحضور", en: "Attendance" }, Icon: AttendanceIcon },
  { path: "news", label: { ar: "الأخبار", en: "News" }, Icon: NewsIcon },
  { path: "canteen", label: { ar: "الكانتين", en: "Canteen" }, Icon: CanteenIcon },
  { path: "support", label: { ar: "بلّغ بسرية", en: "Private help" }, Icon: SupportIcon },
];
/** The phone bar holds four of these. The rest open from "More". */
const onPhoneBar = ["", "schedule", "homework", "canteen"];

export function Shell({ children }: { children: ReactNode }) {
  const { lang, openHomework, profile } = useDay();
  const t = useT();
  const pathname = usePathname();
  const [, , section = ""] = pathname.split("/");
  const isActive = (path: string) => path === section || (path === "" && (section === "lessons" || section === "units"));
  const other = lang === "ar" ? "en" : "ar";
  const otherHref = pathname.replace(/^\/(ar|en)/, `/${other}`);

  const badge = (path: string) =>
    path === "homework" && openHomework.length > 0 ? (
      <span className="grid size-6 place-items-center rounded-full bg-[#c92a2a] text-sm font-bold text-white">
        {openHomework.length}
        <span className="sr-only">{t("مطلوبة", "to do")}</span>
      </span>
    ) : null;

  const rowClass = (active: boolean) =>
    `flex items-center gap-4 rounded-xl border-2 px-3 py-1.5 text-lg font-bold ${
      active ? "border-select-line bg-select text-select-ink" : "border-transparent hover:bg-sunk"
    }`;

  return (
    <div className="mx-auto flex max-w-[1240px]">
      <a href="#content" className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:z-50 focus:rounded-xl focus:bg-page focus:p-3">
        {t("انتقل إلى المحتوى", "Skip to content")}
      </a>

      <aside className="sticky top-0 hidden h-dvh shrink-0 flex-col overflow-y-auto border-e-2 border-line px-3 py-6 md:flex xl:w-60 xl:px-4">
        <Link href={`/${lang}`} className="mb-6 px-3 text-center font-extrabold leading-none text-leaf xl:text-start" aria-label="School OS">
          <span className="hidden text-3xl xl:inline" dir="ltr">School OS</span>
          <span className="text-2xl xl:hidden" dir="ltr">OS</span>
        </Link>
        <nav aria-label={t("القائمة الرئيسية", "Main menu")} className="flex-1">
          <ul className="space-y-1.5">
            {items.map(({ path, label, Icon }) => (
              <li key={path}>
                <Link
                  href={`/${lang}${path && `/${path}`}`}
                  aria-current={isActive(path) ? "page" : undefined}
                  title={t(label)}
                  className={`${rowClass(isActive(path))} relative`}
                >
                  <Icon size={34} />
                  <span className="sr-only xl:not-sr-only xl:flex-1">{t(label)}</span>
                  <span className="absolute end-0 top-0 xl:static">{badge(path)}</span>
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="mt-6 space-y-3">
          <Link href={otherHref} lang={other} className="press press-plain w-full px-2">
            <span className="xl:hidden">{other === "en" ? "En" : "ع"}</span>
            <span className="hidden xl:inline">{other === "en" ? "English" : "العربية"}</span>
          </Link>
          <Link href={`/${lang}/welcome`} title={t("عدّل بياناتك", "Edit your details")} className="block rounded-xl px-3 py-2 leading-snug hover:bg-sunk">
            <GlyphPerson size={34} className="mx-auto text-muted xl:hidden" />
            <span className="hidden truncate text-lg font-bold xl:block">
              <bdi>{profile ? `${profile.first} ${profile.last}` : "\u00a0"}</bdi>
            </span>
            <span className="hidden text-muted xl:inline">{t(student.grade)}</span>
            <span className="sr-only xl:not-sr-only xl:block xl:font-bold xl:text-select-ink xl:underline xl:underline-offset-4">
              {t("عدّل بياناتك", "Edit your details")}
            </span>
          </Link>
        </div>
      </aside>

      <div className="min-w-0 flex-1">
        <div className="sticky top-0 z-30 border-b-2 border-line bg-page px-4 py-1.5 lg:hidden">
          <Stats />
        </div>
        <div className="mx-auto flex justify-center gap-10 px-4 lg:px-8">
          <main id="content" className="min-w-0 max-w-[600px] flex-1 pb-32 pt-6 md:pb-16">
            {children}
          </main>
          <aside aria-label={t("ملخص اليوم", "Today at a glance")} className="hidden w-[340px] shrink-0 lg:block">
            <div className="space-y-5 py-6">
              <Stats />
              <CheckInCard />
              <Quests />
              <ClassLeague />
            </div>
          </aside>
        </div>
      </div>

      <PhoneBar
        isActive={isActive}
        badge={badge}
        rowClass={rowClass}
        extras={
          <>
            <Link href={otherHref} lang={other} className={rowClass(false)}>
              {other === "en" ? "English" : "العربية"}
            </Link>
            <Link href={`/${lang}/welcome`} className={rowClass(false)}>{t("عدّل بياناتك", "Edit your details")}</Link>
          </>
        }
      />
    </div>
  );
}

function PhoneBar({
  isActive, badge, rowClass, extras,
}: {
  isActive: (path: string) => boolean;
  badge: (path: string) => ReactNode;
  rowClass: (active: boolean) => string;
  extras: ReactNode;
}) {
  const { lang } = useDay();
  const t = useT();
  const [open, setOpen] = useState(false);
  const bar = useRef<HTMLElement>(null);
  const button = useRef<HTMLButtonElement>(null);
  const rest = items.filter((item) => !onPhoneBar.includes(item.path));

  useEffect(() => {
    if (!open) return;
    const onPointer = (event: PointerEvent) => {
      if (!bar.current?.contains(event.target as Node)) setOpen(false);
    };
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setOpen(false);
      button.current?.focus();
    };
    document.addEventListener("pointerdown", onPointer);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onPointer);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const tab = (active: boolean) =>
    `relative flex w-full flex-col items-center rounded-xl border-2 py-1 text-[13px] font-bold min-[380px]:text-sm ${
      active ? "border-select-line bg-select text-select-ink" : "border-transparent"
    }`;

  return (
    <nav
      ref={bar}
      aria-label={t("القائمة الرئيسية", "Main menu")}
      className="fixed inset-x-0 bottom-0 z-40 border-t-2 border-line bg-page px-2 pb-[max(0.5rem,env(safe-area-inset-bottom))] pt-2 md:hidden"
    >
      {open && (
        <ul id="more-menu" className="pop card absolute bottom-full end-2 mb-2 w-60 space-y-1 p-2" onClick={() => setOpen(false)}>
          {rest.map(({ path, label, Icon }) => (
            <li key={path}>
              <Link href={`/${lang}/${path}`} aria-current={isActive(path) ? "page" : undefined} className={rowClass(isActive(path))}>
                <Icon size={30} /> {t(label)}
              </Link>
            </li>
          ))}
          <li>{extras}</li>
        </ul>
      )}
      <ul className="grid grid-cols-5 gap-0.5">
        {items.filter((item) => onPhoneBar.includes(item.path)).map(({ path, label, Icon }) => (
          <li key={path}>
            <Link href={`/${lang}${path && `/${path}`}`} aria-current={isActive(path) ? "page" : undefined} className={tab(isActive(path))}>
              <Icon size={30} />
              {t(label)}
              <span className="absolute end-1 top-0">{badge(path)}</span>
            </Link>
          </li>
        ))}
        <li>
          <button
            ref={button}
            type="button"
            aria-expanded={open}
            aria-controls="more-menu"
            onClick={() => setOpen(!open)}
            className={tab(open || rest.some((item) => isActive(item.path)))}
          >
            <GlyphMore size={30} />
            {t("المزيد", "More")}
          </button>
        </li>
      </ul>
    </nav>
  );
}
