"use client";

import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { allLessons, subjects } from "@/lib/data";
import { isRight, questions as allQuestions, type Question } from "@/lib/questions";
import { cornerButton, FocusFrame, Modal } from "./focus";
import { Food, GlyphCheck, GlyphClose, Hudhud } from "./icons";
import { useCount, useDay, useT, useVisitKey } from "./store";
import { useRevealed } from "./ui";

export function Practice({ id }: { id: string }) {
  const visit = useVisitKey();
  return <Session key={visit} id={id} />;
}

/** What the student has put in so far for the question on screen. */
type Draft =
  | { kind: "choice"; index: number }
  | { kind: "write"; text: string }
  | { kind: "pairs"; mistakes: number };
type Result = { ok: boolean; response: string };

function useAnswerText() {
  const t = useT();
  return (question: Question) => {
    if (question.kind === "choice") return t(question.options[question.answer].label);
    if (question.kind === "write") return question.answers[0];
    return question.pairs.map(([a, b]) => `${t(a)} = ${t(b)}`).join("\n");
  };
}

function Session({ id }: { id: string }) {
  const { lang, finishLesson } = useDay();
  const t = useT();
  const answerText = useAnswerText();
  const router = useRouter();
  const lesson = allLessons.find((item) => item.id === id)!;
  const questions = allQuestions[id];

  /** Questions still to answer. A wrong one goes to the back and comes round again. */
  const [queue, setQueue] = useState(() => questions.map((_, index) => index));
  const [turn, setTurn] = useState(0);
  const [draft, setDraft] = useState<Draft | null>(null);
  const [checked, setChecked] = useState<Result | null>(null);
  /** First attempts only: these make the scorecard. */
  const [results, setResults] = useState<Record<number, Result>>({});
  const [earned, setEarned] = useState(0);
  const [leaving, setLeaving] = useState(false);
  const title = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    if (turn > 0) title.current?.focus();
  }, [turn]);

  const current = queue[0];
  const home = () => router.push(`/${lang}`);

  if (current === undefined) {
    return <Finished questions={questions} results={results} earned={earned} title={title} onContinue={home} />;
  }
  const question = questions[current];
  const canCheck = draft !== null && (draft.kind !== "write" || draft.text.trim() !== "");

  function check() {
    if (!draft) return;
    const result: Result =
      draft.kind === "choice" && question.kind === "choice"
        ? { ok: draft.index === question.answer, response: t(question.options[draft.index].label) }
        : draft.kind === "write" && question.kind === "write"
          ? { ok: isRight(draft.text, question.answers), response: draft.text.trim() }
          : { ok: true, response: answerText(question) };
    setChecked(result);
    // Matching always ends right, but wrong tries on the way count against the first attempt.
    const firstTry = draft.kind === "pairs" ? { ...result, ok: draft.mistakes === 0 } : result;
    setResults((all) => (current in all ? all : { ...all, [current]: firstTry }));
  }

  function next() {
    const rest = queue.slice(1);
    const nextQueue = checked?.ok ? rest : [...rest, current];
    if (nextQueue.length === 0) setEarned(finishLesson(lesson.subject, id));
    setQueue(nextQueue);
    setDraft(null);
    setChecked(null);
    setTurn(turn + 1);
  }

  return (
    <form
      data-tone={subjects[lesson.subject].tone}
      onSubmit={(event) => {
        event.preventDefault();
        if (checked) next();
        else if (canCheck) check();
      }}
    >
      <FocusFrame
        corner={
          <button
            type="button"
            aria-label={t("اخرج من الدرس", "Leave the lesson")}
            onClick={() => (turn === 0 && !checked ? home() : setLeaving(true))}
            className={cornerButton}
          >
            <GlyphClose size={26} />
          </button>
        }
        step={questions.length - queue.length + (checked?.ok ? 1 : 0)}
        steps={questions.length}
        progressLabel={t(`تقدمك في درس ${lesson.title.ar}`, `Progress in ${lesson.title.en}`)}
        look={checked ? (checked.ok ? "right" : "wrong") : "plain"}
        footer={
          <>
            <div role="status" className="min-w-0">
              {checked && (
                <div className="pop flex items-center gap-4">
                  <span className="hidden size-16 shrink-0 place-items-center rounded-full bg-page sm:grid">
                    {checked.ok ? <GlyphCheck size={38} /> : <GlyphClose size={34} />}
                  </span>
                  <div className="font-bold">
                    <p className="text-2xl leading-tight">{checked.ok ? t("إجابة صحيحة!", "Correct!") : t("الإجابة الصحيحة:", "Correct answer:")}</p>
                    {!checked.ok && <p className="whitespace-pre-line text-xl"><bdi>{answerText(question)}</bdi></p>}
                  </div>
                </div>
              )}
            </div>
            <button
              type="submit"
              data-tone={checked ? (checked.ok ? "leaf" : "rose") : undefined}
              aria-disabled={!checked && !canCheck}
              className="press w-full shrink-0 sm:w-auto sm:min-w-44"
            >
              {checked ? t("متابعة", "Continue") : t("تحقق", "Check")}
            </button>
          </>
        }
      >
        <h1 ref={title} tabIndex={-1} className="mb-7 text-[1.75rem] font-extrabold leading-snug outline-none">
          {t(question.ask)}
        </h1>
        {question.kind === "choice" && (
          <Choice key={turn} question={question} picked={draft?.kind === "choice" ? draft.index : null} checked={checked !== null} onPick={(index) => setDraft({ kind: "choice", index })} />
        )}
        {question.kind === "write" && (
          <Write key={turn} question={question} text={draft?.kind === "write" ? draft.text : ""} checked={checked !== null} onType={(text) => setDraft({ kind: "write", text })} />
        )}
        {question.kind === "pairs" && (
          <Pairs key={turn} question={question} onDone={(mistakes) => setDraft({ kind: "pairs", mistakes })} />
        )}
      </FocusFrame>

      <Modal open={leaving} onClose={() => setLeaving(false)} label={t("الخروج من الدرس", "Leave the lesson")} className="max-w-md">
        <div className="text-center">
          <Hudhud size={110} className="mx-auto" />
          <h2 className="mt-4 text-2xl font-extrabold">{t("تخرج الآن؟", "Leave now?")}</h2>
          <p className="mb-6 mt-1 text-lg">{t("ستبدأ هذا الدرس من أوله في المرة القادمة.", "You’ll start this lesson from the beginning next time.")}</p>
          <button type="button" data-tone="sky" onClick={() => setLeaving(false)} className="press w-full">{t("أكمل الدرس", "Keep going")}</button>
          <button type="button" onClick={home} className="mt-3 w-full rounded-xl py-2.5 text-lg font-bold text-wrong-ink hover:bg-sunk">{t("اخرج", "Leave")}</button>
        </div>
      </Modal>
    </form>
  );
}

/* --------------------------------------------------------- question kinds */

type Of<K extends Question["kind"]> = Extract<Question, { kind: K }>;

function Choice({ question, picked, checked, onPick }: {
  question: Of<"choice">;
  picked: number | null;
  checked: boolean;
  onPick: (index: number) => void;
}) {
  const t = useT();
  const pictures = question.options.some((option) => option.drawing);
  const look = (index: number) => {
    if (checked && index === question.answer) return "right";
    if (index !== picked) return undefined;
    return checked ? "wrong" : "picked";
  };
  return (
    <div role="radiogroup" aria-label={t(question.ask)} className={pictures ? "grid grid-cols-2 gap-3" : "space-y-3"}>
      {question.options.map((option, index) => (
        <label key={index} className={`option justify-center text-center ${pictures ? "flex-col py-5" : "py-3.5 text-xl"}`} data-look={look(index)} data-still={checked}>
          <input type="radio" name="answer" checked={index === picked} disabled={checked} onChange={() => onPick(index)} className="sr-only" />
          {option.drawing && <Food drawing={option.drawing} size={104} />}
          <span dir="auto">{t(option.label)}</span>
        </label>
      ))}
    </div>
  );
}

function Write({ question, text, checked, onType }: {
  question: Of<"write">;
  text: string;
  checked: boolean;
  onType: (text: string) => void;
}) {
  const t = useT();
  return (
    <div>
      <div className="mb-6 flex items-center gap-5">
        <Hudhud size={104} className="shrink-0 -scale-x-100 rtl:scale-x-100" />
        <p dir="auto" className="card flex-1 px-5 py-4 text-center text-2xl font-bold">{t(question.show)}</p>
      </div>
      <label htmlFor="answer" className="mb-1.5 block text-lg font-bold">{t("إجابتك", "Your answer")}</label>
      <input
        id="answer"
        dir="auto"
        value={text}
        readOnly={checked}
        autoComplete="off"
        autoCapitalize="none"
        spellCheck={false}
        onChange={(event) => onType(event.target.value)}
        className="field text-2xl"
      />
    </div>
  );
}

function Pairs({ question, onDone }: { question: Of<"pairs">; onDone: (mistakes: number) => void }) {
  const t = useT();
  const [picked, setPicked] = useState<{ side: 0 | 1; pair: number } | null>(null);
  const [missed, setMissed] = useState<{ side: 0 | 1; pair: number }[]>([]);
  const [matched, setMatched] = useState<number[]>([]);
  const [mistakes, setMistakes] = useState(0);
  const size = question.pairs.length;
  // The second column is shifted, the same way each time, so partners never face each other.
  const columns = [question.pairs.map((_, i) => i), question.pairs.map((_, i) => (i + 2) % size)] as const;

  function pick(side: 0 | 1, pair: number) {
    setMissed([]);
    if (!picked || picked.side === side) return setPicked({ side, pair });
    setPicked(null);
    if (picked.pair !== pair) {
      setMistakes(mistakes + 1);
      return setMissed([picked, { side, pair }]);
    }
    const all = [...matched, pair];
    setMatched(all);
    if (all.length === size) onDone(mistakes);
  }

  const has = (list: { side: 0 | 1; pair: number }[], side: 0 | 1, pair: number) =>
    list.some((item) => item.side === side && item.pair === pair);

  return (
    <div className="grid grid-cols-2 gap-3 sm:gap-5">
      {([0, 1] as const).map((side) => (
        <ul key={side} className="space-y-3">
          {columns[side].map((pair) => {
            const done = matched.includes(pair);
            const on = picked !== null && has([picked], side, pair);
            return (
              <li key={pair}>
                <button
                  type="button"
                  aria-pressed={on}
                  disabled={done}
                  onClick={() => pick(side, pair)}
                  className="option min-h-16 w-full justify-center text-center"
                  data-look={done ? "matched" : has(missed, side, pair) ? "wrong" : on ? "picked" : undefined}
                  data-still={done}
                >
                  <span dir="auto">{t(question.pairs[pair][side])}</span>
                </button>
              </li>
            );
          })}
        </ul>
      ))}
      <p role="status" className="sr-only">
        {missed.length > 0
          ? t("ليسا زوجاً. حاول مرة أخرى.", "Not a pair. Try again.")
          : t(`وصّلت ${matched.length} من ${size}`, `${matched.length} of ${size} matched`)}
      </p>
    </div>
  );
}

/* ---------------------------------------------------- result and scorecard */

function Finished({ questions, results, earned, title, onContinue }: {
  questions: Question[];
  results: Record<number, Result>;
  earned: number;
  title: React.RefObject<HTMLHeadingElement | null>;
  onContinue: () => void;
}) {
  const t = useT();
  const count = useCount();
  const [reviewing, setReviewing] = useState(false);
  const right = questions.filter((_, index) => results[index]?.ok).length;
  return (
    <div className="flex min-h-dvh flex-col">
      <main className="mx-auto flex w-full max-w-[600px] flex-1 flex-col items-center justify-center px-4 py-10 text-center">
        <Hudhud size={170} />
        <h1 ref={title} tabIndex={-1} className="mt-6 text-4xl font-extrabold outline-none">{t("أكملت الدرس!", "Lesson complete!")}</h1>
        <p className="mt-2 text-xl">
          {right === questions.length
            ? t("كل إجاباتك صحيحة من أول مرة.", "Every answer right the first time.")
            : t(`أجبت عن ${right} من ${questions.length} من أول مرة.`, `${right} of ${questions.length} right the first time.`)}
        </p>
        <p className="mt-6 flex items-center gap-2 rounded-2xl bg-sun px-6 py-3 text-xl font-bold text-sun-ink">
          {earned > 0
            ? t(`كسبت ${count(earned, "point")}`, `You earned ${count(earned, "point")}`)
            : t("مراجعة جيدة! كسبت نقاط هذا الدرس من قبل.", "Good review! You already have this lesson’s points.")}
        </p>
      </main>
      <footer className="sticky bottom-0 border-t-2 border-line bg-page">
        <div className="mx-auto flex w-full max-w-[1000px] flex-col-reverse gap-3 px-4 py-4 sm:min-h-28 sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <button type="button" onClick={() => setReviewing(true)} className="press press-plain w-full sm:w-auto sm:min-w-44">{t("راجع إجاباتك", "Review lesson")}</button>
          <button type="button" onClick={onContinue} className="press w-full sm:w-auto sm:min-w-44">{t("متابعة", "Continue")}</button>
        </div>
      </footer>
      <Modal open={reviewing} onClose={() => setReviewing(false)} label={t("بطاقة إجاباتك", "Your scorecard")} className="max-w-[900px]">
        <Scorecard questions={questions} results={results} />
      </Modal>
    </div>
  );
}

function Scorecard({ questions, results }: { questions: Question[]; results: Record<number, Result> }) {
  const t = useT();
  const answerText = useAnswerText();
  const [open, setOpen] = useState<number | null>(null);
  const detail = (question: Question) => {
    if (question.kind === "write") return t(question.show);
    if (question.kind === "pairs") return question.pairs.map(([a]) => t(a)).join(" · ");
    return "";
  };
  return (
    <>
      <h2 className="text-center text-3xl font-extrabold">{t("بطاقة إجاباتك", "Check out your scorecard")}</h2>
      <p className="mb-7 mt-1 text-center text-xl text-muted">{t("اضغط على أي سؤال لترى الحل", "Choose a tile to see the solution")}</p>
      <ul className="grid grid-cols-1 gap-3 min-[420px]:grid-cols-2 md:grid-cols-3 md:gap-4">
        {questions.map((question, index) => {
          const { ok, response } = results[index];
          const shown = open === index;
          return (
            <li key={index} className={`relative rounded-2xl ${ok ? "bg-select text-select-ink" : "bg-wrong text-wrong-ink"}`}>
              <button type="button" aria-expanded={shown} onClick={() => setOpen(shown ? null : index)} className="flex w-full items-start sm:min-h-32 gap-3 rounded-2xl p-4 text-start">
                <span className="min-w-0 flex-1">
                  <span className="block text-lg font-bold leading-snug">{t(question.ask)}</span>
                  <span className="mt-1.5 block"><bdi>{detail(question)}</bdi></span>
                </span>
                <span className="grid size-8 shrink-0 place-items-center rounded-full bg-page">
                  {ok ? <GlyphCheck size={20} /> : <GlyphClose size={18} />}
                  <span className="sr-only">{ok ? t("صحيح", "right") : t("خطأ", "wrong")}</span>
                </span>
              </button>
              {shown && (
                <Solution
                  given={question.kind === "pairs" && !ok ? t("وصّلتها كلها بعد أكثر من محاولة", "All matched, after more than one try") : response}
                  right={answerText(question)}
                />
              )}
            </li>
          );
        })}
      </ul>
    </>
  );
}

/** Inside the tile on a phone, floating over the grid on larger screens. */
function Solution({ given, right }: { given: string; right: string }) {
  const t = useT();
  const box = useRevealed<HTMLDListElement>();
  const arrow =
    "sm:before:absolute sm:before:-top-[9px] sm:before:start-1/2 sm:before:-ms-2 sm:before:size-4 sm:before:rotate-45 sm:before:border-l-2 sm:before:border-t-2 sm:before:border-line sm:before:bg-page";
  return (
    <dl
      ref={box}
      className={`pop mx-3 mb-3 scroll-my-4 rounded-xl border-2 border-line bg-page px-4 py-3 text-ink sm:absolute sm:inset-x-3 sm:top-[calc(100%-1.75rem)] sm:z-10 sm:m-0 ${arrow}`}
    >
      <dt className="font-bold text-muted">{t("إجابتك", "Your answer")}</dt>
      <dd className="mb-2 whitespace-pre-line text-lg"><bdi>{given}</bdi></dd>
      <dt className="font-bold text-muted">{t("الإجابة الصحيحة", "Correct answer")}</dt>
      <dd className="whitespace-pre-line text-lg"><bdi>{right}</bdi></dd>
    </dl>
  );
}
