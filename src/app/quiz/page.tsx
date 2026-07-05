"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { QUESTION_BANK } from "@/lib/quiz/questionBank";
import type { QuizResponse, LikertResponseValue } from "@/lib/quiz/questionTypes";
import { quizSession } from "@/lib/client/session";

const LIKERT_LABELS: Record<LikertResponseValue, string> = {
  1: "Strongly disagree",
  2: "Disagree",
  3: "Neutral",
  4: "Agree",
  5: "Strongly agree",
};

export default function QuizPage() {
  const router = useRouter();
  const questions = useMemo(() => QUESTION_BANK, []);
  const [index, setIndex] = useState(0);
  const [responses, setResponses] = useState<Record<string, QuizResponse["value"]>>({});
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Resume an in-progress quiz after a refresh/reload instead of silently
  // wiping answers already given.
  useEffect(() => {
    const draft = quizSession.getDraft();
    if (Object.keys(draft.responses).length > 0) {
      setResponses(draft.responses as Record<string, QuizResponse["value"]>);
      setIndex(Math.min(draft.index, questions.length - 1));
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const question = questions[index];
  const total = questions.length;
  const progress = Math.round(((index + (responses[question.id] !== undefined ? 1 : 0)) / total) * 100);
  const currentValue = responses[question.id];
  const isLast = index === total - 1;

  async function goNext(nextResponses: Record<string, QuizResponse["value"]>) {
    if (isLast) {
      await submit(nextResponses);
      return;
    }
    setIndex((i) => Math.min(total - 1, i + 1));
  }

  function goBack() {
    setError(null);
    setIndex((i) => Math.max(0, i - 1));
  }

  function selectValue(value: QuizResponse["value"]) {
    const next = { ...responses, [question.id]: value };
    setResponses(next);
    quizSession.saveDraft(index + 1, next);
    // Small delay so the user sees their selection register before advancing.
    setTimeout(() => goNext(next), 180);
  }

  async function submit(finalResponses: Record<string, QuizResponse["value"]>) {
    setSubmitting(true);
    setError(null);
    try {
      const payload: QuizResponse[] = Object.entries(finalResponses).map(([questionId, value]) => ({
        questionId,
        value,
      }));
      quizSession.saveResponses(payload);

      const res = await fetch("/api/quiz/score", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ responses: payload }),
      });
      if (!res.ok) throw new Error("Something went wrong scoring your quiz.");
      const data = await res.json();
      quizSession.saveResult({ code: data.code, scores: data.scores });
      quizSession.clearDraft();
      router.push("/result");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong. Please try again.");
      setSubmitting(false);
    }
  }

  return (
    <main className="flex min-h-screen flex-col">
      <div className="mx-auto flex w-full max-w-lg flex-1 flex-col px-6 py-8">
        {/* Progress */}
        <div className="flex items-center gap-3">
          <button
            onClick={goBack}
            disabled={index === 0}
            className="text-sm text-white/40 transition hover:text-white/70 disabled:opacity-0"
            aria-label="Previous question"
          >
            ← Back
          </button>
          <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-white/10">
            <div
              className="h-full rounded-full bg-orange-400 transition-all duration-300"
              style={{ width: `${progress}%` }}
            />
          </div>
          <span className="w-12 text-right text-xs text-white/40">
            {index + 1}/{total}
          </span>
        </div>

        {/* Question */}
        <div key={question.id} className="animate-fade-up mt-12 flex flex-1 flex-col">
          <p className="text-xs font-medium uppercase tracking-[0.14em] text-white/40">
            {spectrumLabel(question.spectrum)}
          </p>
          <h2 className="mt-4 text-2xl font-semibold leading-snug sm:text-3xl">{question.prompt}</h2>

          <div className="mt-10 flex flex-1 flex-col justify-center gap-3">
            {question.format === "forcedChoice" ? (
              <>
                <ChoiceButton
                  selected={currentValue === "A"}
                  onClick={() => selectValue("A")}
                  text={question.optionA.text}
                />
                <ChoiceButton
                  selected={currentValue === "B"}
                  onClick={() => selectValue("B")}
                  text={question.optionB.text}
                />
              </>
            ) : (
              <div className="flex flex-col gap-2.5">
                {([1, 2, 3, 4, 5] as LikertResponseValue[]).map((v) => (
                  <ChoiceButton
                    key={v}
                    selected={currentValue === v}
                    onClick={() => selectValue(v)}
                    text={LIKERT_LABELS[v]}
                  />
                ))}
              </div>
            )}
          </div>

          {error && <p className="mt-4 text-sm text-red-400">{error}</p>}
          {submitting && <p className="mt-4 text-sm text-white/50">Scoring your answers…</p>}
        </div>
      </div>
    </main>
  );
}

function ChoiceButton({ selected, onClick, text }: { selected: boolean; onClick: () => void; text: string }) {
  return (
    <button
      onClick={onClick}
      className={`rounded-2xl border px-5 py-4 text-left text-[15px] leading-snug transition ${
        selected
          ? "border-orange-400 bg-orange-400/10 text-white"
          : "border-white/12 bg-white/[0.03] text-white/85 hover:border-white/25 hover:bg-white/[0.06]"
      }`}
    >
      {text}
    </button>
  );
}

function spectrumLabel(id: string): string {
  switch (id) {
    case "riskTemperament":
      return "Risk temperament";
    case "originOfCapital":
      return "Origin of capital";
    case "decisionStyle":
      return "Decision style";
    case "valuesOrientation":
      return "Values orientation";
    default:
      return "";
  }
}
