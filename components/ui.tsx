"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { subjects, type SubjectId } from "@/lib/data";
import { GlyphCheck } from "./icons";

/** Scrolls an element fully into view when it appears, for cards that open near a screen edge. */
export function useRevealed<T extends HTMLElement>() {
  const element = useRef<T>(null);
  useEffect(() => {
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    element.current?.scrollIntoView({ block: "nearest", behavior: calm ? "auto" : "smooth" });
  }, []);
  return element;
}

/** A square of coloured paper with the subject's own sign: x², H₂, ض, Aa. */
export function SubjectTile({ subject, size = 48 }: { subject: SubjectId; size?: number }) {
  return (
    <span
      data-tone={subjects[subject].tone}
      aria-hidden="true"
      className="paper display grid shrink-0 place-items-center rounded-xl leading-none"
      style={{ width: size, height: size, fontSize: size * 0.5, lineHeight: 1 }}
    >
      {subjects[subject].glyph}
    </span>
  );
}

export function Bar({ value, max, label }: { value: number; max: number; label: string }) {
  return (
    <div
      role="progressbar"
      aria-label={label}
      aria-valuenow={value}
      aria-valuemin={0}
      aria-valuemax={max}
      className="h-3 w-full overflow-hidden rounded-[4px] bg-white shadow-[inset_0_0_0_1px_var(--line)]"
    >
      <div className="fill-bar h-full rounded-[4px] bg-bar" style={{ width: `${Math.min(100, (value / max) * 100)}%` }} />
    </div>
  );
}

/** Done, or still to do: the round marks of the landing page's school day. */
export function Mark({ done }: { done: boolean }) {
  return (
    <span className={`grid size-8 shrink-0 place-items-center rounded-full border-2 border-ink ${done ? "bg-ink text-white" : "bg-white"}`}>
      {done && <GlyphCheck size={18} />}
    </span>
  );
}

export function PageTitle({ children, note }: { children: ReactNode; note?: ReactNode }) {
  return (
    <header className="mb-6">
      <h1 className="text-[2.5rem] leading-tight">{children}</h1>
      {note && <p className="mt-1 text-lg text-muted">{note}</p>}
    </header>
  );
}
