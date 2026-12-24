"use client";

import { useRouter } from "next/navigation";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { league, student, subjectIds, subjects } from "@/lib/data";
import type { Lang } from "@/lib/i18n";
import { goals, type Profile } from "@/lib/profile";
import { cornerButton, FocusFrame } from "./focus";
import { GlyphBack, GlyphClose, Hudhud, StarIcon } from "./icons";
import { useCount, useDay, useT, useVisitKey } from "./store";
import { SubjectTile } from "./ui";

export function Welcome() {
  const visit = useVisitKey();
  return <Steps key={visit} />;
}

const steps = ["language", "name", "class", "subject", "goal", "ready"] as const;

function Steps() {
  const { lang, profile, saveProfile } = useDay();
  const t = useT();
  const count = useCount();
  const router = useRouter();
  const [index, setIndex] = useState(0);
  // Only what was changed here. Anything else comes from the saved profile.
  const [changes, setChanges] = useState<Partial<Profile>>({});
  const draft: Partial<Profile> = { ...profile, ...changes };
  const change = (next: Partial<Profile>) => setChanges((all) => ({ ...all, ...next }));
  const step = steps[index];
  const title = useRef<HTMLHeadingElement>(null);

  // A new step replaces the whole screen, so move the reader to its question.
  useEffect(() => {
    if (index > 0) title.current?.focus();
  }, [index]);

  const first = draft.first?.trim() ?? "";
  const last = draft.last?.trim() ?? "";
  const complete = {
    language: true,
    name: first !== "" && last !== "",
    class: Boolean(draft.classId),
    subject: Boolean(draft.subject),
    goal: Boolean(draft.goal),
    ready: true,
  }[step];

  function next() {
    if (!complete) return;
    if (step !== "ready") return setIndex(index + 1);
    saveProfile({ first, last, classId: draft.classId!, subject: draft.subject!, goal: draft.goal! });
    router.push(`/${lang}`);
  }

  const heading = {
    language: "اختر لغتك · Choose your language",
    name: t("ما اسمك؟", "What is your name?"),
    class: t("ما فصلك؟", "Which class are you in?"),
    subject: t("بأي مادة تبدأ؟", "Which subject comes first?"),
    goal: t("ما هدفك كل يوم؟", "What’s your daily goal?"),
    ready: t(`أهلاً يا ${first}!`, `Welcome, ${first}!`),
  }[step];

  const corner =
    index > 0 ? (
      <button type="button" onClick={() => setIndex(index - 1)} aria-label={t("السؤال السابق", "Previous question")} className={cornerButton}>
        <GlyphBack size={26} className="rtl:-scale-x-100" />
      </button>
    ) : profile ? (
      <button type="button" onClick={() => router.push(`/${lang}`)} aria-label={t("إغلاق", "Close")} className={cornerButton}>
        <GlyphClose size={26} />
      </button>
    ) : null;

  return (
    <form
      onSubmit={(event) => {
        event.preventDefault();
        next();
      }}
    >
      <FocusFrame
        scene
        corner={corner}
        step={index + 1}
        steps={steps.length}
        progressLabel={t("خطوات البداية", "Getting started")}
        footer={
          <button type="submit" aria-disabled={!complete} className="btn w-full sm:w-auto sm:min-w-56">
            {step === "ready" ? t("ابدأ التعلم", "Start learning") : t("متابعة", "Continue")}
          </button>
        }
      >
        {(step === "language" || step === "ready") && <Hudhud size={130} className="mx-auto mb-5" />}
        <h1 ref={title} tabIndex={-1} className="mb-7 text-center text-[2.25rem] leading-tight outline-none">
          {step === "language" && (
            <>
              <span className="block">اختر لغتك</span>
              <span lang="en" dir="ltr" className="block">Choose your language</span>
            </>
          )}
          {step === "ready" && <span className="highlight">{heading}</span>}
          {step !== "language" && step !== "ready" && heading}
        </h1>

        {step === "language" && (
          <Options name="language" label={heading} columns>
            {(["ar", "en"] as Lang[]).map((code) => (
              <Option key={code} name="language" checked={code === lang} onPick={() => router.replace(`/${code}/welcome`)} center>
                <span lang={code}>{code === "ar" ? "العربية" : "English"}</span>
              </Option>
            ))}
          </Options>
        )}

        {step === "name" && (
          <div className="mx-auto w-full max-w-[380px] space-y-5">
            <NameField id="first" label={t("الاسم الأول", "First name")} autoComplete="given-name" value={draft.first ?? ""} onChange={(value) => change({ first: value })} />
            <NameField id="last" label={t("اسم العائلة", "Last name")} autoComplete="family-name" value={draft.last ?? ""} onChange={(value) => change({ last: value })} />
          </div>
        )}

        {step === "class" && (
          <>
            <p className="-mt-6 mb-6 text-center text-lg text-muted">{t(student.grade)}</p>
            <Options name="class" label={heading} columns>
              {league.map((row) => (
                <Option key={row.id} name="class" checked={draft.classId === row.id} onPick={() => change({ classId: row.id })} center>
                  {t(row.name)}
                </Option>
              ))}
            </Options>
          </>
        )}

        {step === "subject" && (
          <Options name="subject" label={heading} columns>
            {subjectIds.map((id) => (
              <Option key={id} name="subject" checked={draft.subject === id} onPick={() => change({ subject: id })}>
                <SubjectTile subject={id} size={44} /> {t(subjects[id].name)}
              </Option>
            ))}
          </Options>
        )}

        {step === "goal" && (
          <Options name="goal" label={heading}>
            {goals.map((goal) => (
              <Option key={goal.points} name="goal" checked={draft.goal === goal.points} onPick={() => change({ goal: goal.points })}>
                <span data-tone="yellow" className="paper grid size-10 place-items-center rounded-full"><StarIcon size={22} /></span>
                <span className="flex-1">{t(goal.label)}</span>
                <span className="font-medium">{t(`${count(goal.points, "point")} في اليوم`, `${count(goal.points, "point")} a day`)}</span>
              </Option>
            ))}
          </Options>
        )}

        {step === "ready" && (
          <p className="mx-auto max-w-md text-center text-xl">
            {t(
              `كل شيء جاهز. تبدأ بمادة ${subjects[draft.subject!].name.ar}، وهدفك ${count(draft.goal!, "point")} في اليوم.`,
              `You’re all set. You start with ${subjects[draft.subject!].name.en}, and your goal is ${count(draft.goal!, "point")} a day.`,
            )}
          </p>
        )}
      </FocusFrame>
    </form>
  );
}

function NameField({ id, label, value, autoComplete, onChange }: {
  id: string;
  label: string;
  value: string;
  autoComplete: string;
  onChange: (value: string) => void;
}) {
  const t = useT();
  const input = useRef<HTMLInputElement>(null);
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-lg font-medium">{label}</label>
      <div className="field flex items-center gap-2 !py-1 pe-1.5">
        <input
          ref={input}
          id={id}
          dir="auto"
          value={value}
          maxLength={30}
          autoComplete={autoComplete}
          onChange={(event) => onChange(event.target.value)}
          className="min-w-0 flex-1 bg-transparent py-1.5 outline-none"
        />
        {value && (
          <button
            type="button"
            aria-label={t(`امسح ${label}`, `Clear ${label.toLowerCase()}`)}
            onClick={() => {
              onChange("");
              input.current?.focus();
            }}
            className="grid size-10 shrink-0 place-items-center rounded-lg text-muted hover:text-ink"
          >
            <GlyphClose size={18} />
          </button>
        )}
      </div>
    </div>
  );
}

function Options({ name, label, columns, children }: { name: string; label: string; columns?: boolean; children: ReactNode }) {
  return (
    <div role="radiogroup" aria-label={label} id={name} className={columns ? "grid grid-cols-1 gap-3 min-[420px]:grid-cols-2" : "space-y-3"}>
      {children}
    </div>
  );
}

function Option({ name, checked, center, onPick, children }: {
  name: string;
  checked: boolean;
  center?: boolean;
  onPick: () => void;
  children: ReactNode;
}) {
  return (
    <label className={`option ${center ? "justify-center py-4 text-xl" : ""}`} data-look={checked ? "picked" : undefined}>
      <input type="radio" name={name} checked={checked} onChange={onPick} className="sr-only" />
      {children}
    </label>
  );
}
