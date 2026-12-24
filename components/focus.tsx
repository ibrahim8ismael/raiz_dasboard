"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { GlyphClose, Wordmark } from "./icons";
import { useT } from "./store";
import { Bar } from "./ui";

/** A cloud and torn green hills, for a `scene`. */
export function Scenery() {
  return (
    <div aria-hidden="true">
      {/* eslint-disable @next/next/no-img-element -- decorative drawings that need no resizing */}
      <img src="/paper/cloud.svg" alt="" width={520} height={240} className="pointer-events-none absolute -start-44 top-24 -z-10 max-w-none" />
      <img src="/paper/cloud.svg" alt="" width={520} height={240} className="pointer-events-none absolute -end-44 -top-8 -z-10 max-w-none -scale-x-100" />
      {/* eslint-enable @next/next/no-img-element */}
      <div className="hills" />
    </div>
  );
}

/**
 * A full-screen task: a progress bar on top, one thing in the middle, one action at the bottom.
 * `scene` sets it on a white sheet in front of the sky, like the landing page's demo form.
 */
export function FocusFrame({
  corner, step, steps, progressLabel, footer, look = "plain", scene, children,
}: {
  corner: ReactNode;
  step: number;
  steps: number;
  progressLabel: string;
  footer: ReactNode;
  look?: "plain" | "right" | "wrong";
  scene?: boolean;
  children: ReactNode;
}) {
  const header = (
    <header className="mx-auto flex w-full max-w-[1000px] items-center gap-4 px-4 pt-5 sm:gap-6 sm:px-8 sm:pt-8">
      {corner}
      <Bar value={step} max={steps} label={progressLabel} />
      <Wordmark height={20} className="shrink-0" />
    </header>
  );
  if (scene) {
    return (
      <div className="p-2 sm:p-4">
        <div className="scene flex min-h-[calc(100dvh-1rem)] flex-col rounded-[24px] sm:min-h-[calc(100dvh-2rem)]">
          <Scenery />
          {header}
          <main className="mx-auto flex w-full max-w-[640px] flex-1 flex-col justify-center px-4 py-8">
            <div className="sheet px-5 py-8 sm:px-10 sm:py-10">
              {children}
              <div className="mt-8 flex justify-center">{footer}</div>
            </div>
          </main>
        </div>
      </div>
    );
  }
  const footerLook = {
    plain: "border-line bg-page",
    right: "border-transparent bg-right text-right-ink",
    wrong: "border-transparent bg-wrong text-wrong-ink",
  }[look];
  return (
    <div className="flex min-h-dvh flex-col">
      {header}
      <main className="mx-auto flex w-full max-w-[600px] flex-1 flex-col justify-center px-4 py-8">{children}</main>
      <footer className={`sticky bottom-0 z-10 border-t ${footerLook}`}>
        <div className="mx-auto flex w-full max-w-[1000px] flex-col gap-4 px-4 py-4 sm:min-h-28 sm:flex-row sm:items-center sm:justify-between sm:px-8">
          {footer}
        </div>
      </footer>
    </div>
  );
}

export const cornerButton = "grid size-11 shrink-0 place-items-center rounded-full hover:bg-wash";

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
      className={`m-auto max-h-[92dvh] w-[calc(100%-2rem)] overflow-y-auto rounded-[24px] bg-page text-ink backdrop:bg-black/45 ${className}`}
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
