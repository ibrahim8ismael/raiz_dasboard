"use client";

import { subjectIds, subjects } from "@/lib/data";
import { useDay, useT } from "./store";
import { SubjectTile } from "./ui";

/** Short enough to fit four across a phone. */
export const shortName = {
  math: subjects.math.name,
  science: subjects.science.name,
  arabic: { ar: "العربية", en: "Arabic" },
  english: { ar: "الإنجليزية", en: "English" },
};

export function SubjectTabs({ onChange }: { onChange?: () => void }) {
  const { subject, setSubject } = useDay();
  const t = useT();
  return (
    <div role="group" aria-label={t("اختر المادة", "Choose a subject")} className="grid grid-cols-4 gap-2">
      {subjectIds.map((id) => (
        <button
          key={id}
          type="button"
          aria-pressed={id === subject}
          onClick={() => {
            setSubject(id);
            onChange?.();
          }}
          className={`flex flex-col items-center gap-1.5 rounded-2xl border-2 px-1 py-2.5 font-bold leading-tight sm:text-lg ${
            id === subject ? "border-select-line bg-select text-select-ink" : "border-line hover:bg-sunk"
          }`}
        >
          <SubjectTile subject={id} size={40} />
          {t(shortName[id])}
        </button>
      ))}
    </div>
  );
}
