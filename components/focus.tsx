"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { GlyphClose } from "./icons";
import { useT } from "./store";
import { Bar } from "./ui";

/** A full-screen task: a progress bar on top, one thing in the middle, one action at the bottom. */
export function FocusFrame({
  corner, step, steps, progressLabel, footer, look = "plain", children,
}: {
  corner: ReactNode;
  step: number;
  steps: number;
  progressLabel: string;
  footer: ReactNode;
  look?: "plain" | "right" | "wrong";
  children: ReactNode;
}) {
  const footerLook = {
    plain: "border-line",
    right: "border-transparent bg-select text-select-ink",
    wrong: "border-transparent bg-wrong text-wrong-ink",
  }[look];
  return (
    <div className="flex min-h-dvh flex-col">
      <header className="mx-auto flex w-full max-w-[1000px] items-center gap-4 px-4 pt-6 sm:gap-6 sm:px-8 sm:pt-10">
        {corner}
        <Bar value={step} max={steps} label={progressLabel} />
      </header>
      <main className="mx-auto flex w-full max-w-[600px] flex-1 flex-col justify-center px-4 py-8">{children}</main>
      <footer className={`sticky bottom-0 z-10 border-t-2 bg-page ${footerLook}`}>
        <div className="mx-auto flex w-full max-w-[1000px] flex-col gap-4 px-4 py-4 sm:min-h-28 sm:flex-row sm:items-center sm:justify-between sm:px-8">
          {footer}
        </div>
      </footer>
    </div>
  );
}

export const cornerButton = "grid size-11 shrink-0 place-items-center rounded-xl text-muted hover:bg-sunk";

/** A real <dialog>: the browser keeps focus inside, and Escape closes it. */
export function Modal({ open, onClose, label, className, children }: {
  open: boolean;
  onClose: () => void;
  label: string;
  className?: string;
  children: ReactNode;
}) {
  const t = useT();
  const dialog = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const element = dialog.current;
    if (!open || !element) return;
    element.showModal();
    return () => element.close();
  }, [open]);

  return (
    <dialog
      ref={dialog}
      aria-label={label}
      onCancel={onClose}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
      className={`m-auto max-h-[92dvh] w-[calc(100%-2rem)] overflow-y-auto rounded-3xl bg-page text-ink backdrop:bg-black/50 ${className}`}
    >
      <div className="relative p-5 sm:p-10">
        <button type="button" onClick={onClose} aria-label={t("إغلاق", "Close")} className={`${cornerButton} absolute end-2 top-2`}>
          <GlyphClose size={24} />
        </button>
        {children}
      </div>
    </dialog>
  );
}
