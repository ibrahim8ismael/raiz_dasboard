"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { subjects, type SubjectId } from "@/lib/data";

/** Scrolls an element fully into view when it appears, for cards that open near a screen edge. */
export function useRevealed<T extends HTMLElement>() {
  const element = useRef<T>(null);
  useEffect(() => {
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    element.current?.scrollIntoView({ block: "nearest", behavior: calm ? "auto" : "smooth" });
  }, []);
  return element;
}

/** A square with the subject's own sign: √, H₂, ض, Aa. */
export function SubjectTile({ subject, size = 48 }: { subject: SubjectId; size?: number }) {
  return (
    <span
      data-tone={subjects[subject].tone}
      aria-hidden="true"
      className="grid shrink-0 place-items-center rounded-2xl bg-tone font-bold leading-none text-white"
      style={{ width: size, height: size, fontSize: size * 0.48 }}
    >
      {subjects[subject].glyph}
    </span>
  );
}

export function Bar({ value, max, label, gold }: { value: number; max: number; label: string; gold?: boolean }) {
  return (
    <div
      role="progressbar"
      aria-label={label}
      aria-valuenow={value}
      aria-valuemin={0}
      aria-valuemax={max}
      className="h-4 w-full overflow-hidden rounded-full bg-line"
    >
      <div
        className={`fill-bar h-full rounded-full ${gold ? "bg-sun" : "bg-tone"}`}
        style={{ width: `${Math.min(100, (value / max) * 100)}%` }}
      />
    </div>
  );
}

export function PageTitle({ children, note }: { children: ReactNode; note?: ReactNode }) {
  return (
    <header className="mb-6">
      <h1 className="text-3xl font-extrabold leading-tight">{children}</h1>
      {note && <p className="mt-1 text-lg text-muted">{note}</p>}
    </header>
  );
}
