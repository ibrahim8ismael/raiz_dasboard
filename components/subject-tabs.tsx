"use client";

import { subjectIds, subjects } from "@/lib/data";
import { useDay, useT } from "./store";

/** Short enough to fit four across a phone. */
export const shortName = {
  math: subjects.math.name,
  science: subjects.science.name,
  arabic: { ar: "العربية", en: "Arabic" },
  english: { ar: "الإنجليزية", en: "English" },
};

/** The subjects as folder tabs. `attached` tabs sit on the folder below them, which must have the subject's tone. */
export function SubjectTabs({ attached, onChange }: { attached?: boolean; onChange?: () => void }) {
  const { subject, setSubject } = useDay();
  const t = useT();
  return (
    <div role="group" aria-label={t("اختر المادة", "Choose a subject")} className={`grid grid-cols-4 items-end gap-1 ${attached ? "-mb-px" : ""}`}>
      {subjectIds.map((id) => (
        <button
          key={id}
          type="button"
          data-tone={subjects[id].tone}
          aria-pressed={id === subject}
          onClick={() => {
            setSubject(id);
            onChange?.();
          }}
          className={`flex flex-col items-center px-1 leading-tight sm:text-lg ${attached ? "rounded-t-[14px]" : "rounded-[14px]"} ${
            id === subject ? "paper pb-3 pt-3.5 font-semibold" : "bg-tab pb-2 pt-2.5 font-medium hover:bg-tone"
          }`}
        >
          <span aria-hidden="true" className="display text-[1.75rem]">{subjects[id].glyph}</span>
          {t(shortName[id])}
        </button>
      ))}
    </div>
  );
}
