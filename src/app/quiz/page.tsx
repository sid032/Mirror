"use client";

import { useState, useCallback } from "react";
import { useRouter } from "next/navigation";
import { quizQuestions } from "../../lib/quiz-data";
import { computePersonalityCode, computeSpectrumScores } from "../../lib/recommendation-engine";
import { saveQuizAnswers, savePersonalityCode, saveSpectrumScores, saveQuizSessionId } from "../../lib/store";
import { saveQuizSession } from "../../lib/supabase/data";
import { useAuth } from "../../lib/supabase/auth-context";
import { QuizAnswer } from "../../lib/types";

const SPECTRUM_LABELS: Record<string, { label: string; color: string }> = {
  risk: { label: "Risk Temperament", color: "bg-blue-500" },
  origin: { label: "Origin of Capital", color: "bg-amber-500" },
  decision: { label: "Decision Style", color: "bg-emerald-500" },
  values: { label: "Values Orientation", color: "bg-purple-500" },
};

export default function QuizPage() {
  const router = useRouter();
  const { user } = useAuth();
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<QuizAnswer[]>([]);
  const [selectedValue, setSelectedValue] = useState<number | null>(null);
  const [isTransitioning, setIsTransitioning] = useState(false);

  const question = quizQuestions[currentQuestion];
  const progress = ((currentQuestion) / quizQuestions.length) * 100;
  const spectrum = SPECTRUM_LABELS[question.spectrum];

  const handleAnswer = useCallback(
    (value: number) => {
      setSelectedValue(value);
      setIsTransitioning(true);

      const newAnswer: QuizAnswer = { questionId: question.id, value };
      const existingIdx = answers.findIndex((a) => a.questionId === question.id);
      const updatedAnswers =
        existingIdx >= 0
          ? answers.map((a, i) => (i === existingIdx ? newAnswer : a))
          : [...answers, newAnswer];

      setTimeout(() => {
        setAnswers(updatedAnswers);

        if (currentQuestion < quizQuestions.length - 1) {
          setCurrentQuestion(currentQuestion + 1);
          setSelectedValue(null);
        } else {
          // Quiz complete
          saveQuizAnswers(updatedAnswers);
          const code = computePersonalityCode(updatedAnswers);
          const scores = computeSpectrumScores(updatedAnswers);
          savePersonalityCode(code);
          saveSpectrumScores(scores);

          // Persist to Supabase if logged in
          if (user) {
            saveQuizSession(user.id, updatedAnswers, code, scores)
              .then((sessionId) => saveQuizSessionId(sessionId))
              .catch(() => { /* localStorage fallback already saved */ });
          }
          router.push(`/results/${code}`);
        }
        setIsTransitioning(false);
      }, 400);
    },
    [answers, currentQuestion, question.id, router, user]
  );

  const handleBack = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1);
      const prevQuestion = quizQuestions[currentQuestion - 1];
      const prevAnswer = answers.find((a) => a.questionId === prevQuestion.id);
      setSelectedValue(prevAnswer?.value ?? null);
    }
  };

  return (
    <div className="page-enter min-h-screen flex flex-col">
      {/* Progress bar */}
      <div className="sticky top-14 z-40 bg-[var(--background)] border-b border-[var(--border)]">
        <div className="mx-auto max-w-2xl px-4 py-3">
          <div className="flex items-center justify-between text-sm mb-2">
            <div className="flex items-center gap-2">
              <span className={`inline-block w-2 h-2 rounded-full ${spectrum.color}`} />
              <span className="text-gray-400">{spectrum.label}</span>
            </div>
            <span className="text-gray-500">
              {currentQuestion + 1} / {quizQuestions.length}
            </span>
          </div>
          <div className="w-full h-1.5 rounded-full bg-[var(--surface)]">
            <div
              className="progress-bar h-full rounded-full bg-gradient-to-r from-indigo-500 to-purple-500"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>
      </div>

      {/* Question */}
      <div className="flex-1 flex items-center justify-center px-4 py-12">
        <div
          className={`w-full max-w-2xl transition-all duration-300 ${
            isTransitioning ? "opacity-0 translate-x-8" : "opacity-100 translate-x-0"
          }`}
        >
          <h2 className="text-2xl sm:text-3xl font-bold mb-10 leading-snug text-balance">
            {question.text}
          </h2>

          <div className="space-y-4">
            {/* Option A (pole A) */}
            <button
              onClick={() => handleAnswer(1)}
              className={`w-full text-left rounded-xl border p-5 transition-all ${
                selectedValue === 1
                  ? "border-indigo-500 bg-indigo-500/10"
                  : "border-[var(--border)] bg-[var(--surface)] hover:border-gray-600 hover:bg-[var(--surface-light)]"
              }`}
            >
              <p className="text-sm sm:text-base text-gray-200">{question.optionA}</p>
            </button>

            {/* Likert middle options */}
            <div className="flex items-center gap-3 px-4 py-3">
              <span className="text-xs text-gray-500 whitespace-nowrap">Strongly A</span>
              <div className="flex-1 flex justify-between gap-2">
                {[1, 2, 3, 4, 5].map((val) => (
                  <button
                    key={val}
                    onClick={() => handleAnswer(val)}
                    className={`flex-1 h-10 rounded-lg border transition-all flex items-center justify-center text-sm font-medium ${
                      selectedValue === val
                        ? "border-indigo-500 bg-indigo-500 text-white"
                        : "border-[var(--border)] bg-[var(--surface)] hover:border-gray-500 text-gray-400"
                    }`}
                  >
                    {val}
                  </button>
                ))}
              </div>
              <span className="text-xs text-gray-500 whitespace-nowrap">Strongly B</span>
            </div>

            {/* Option B (pole B) */}
            <button
              onClick={() => handleAnswer(5)}
              className={`w-full text-left rounded-xl border p-5 transition-all ${
                selectedValue === 5
                  ? "border-indigo-500 bg-indigo-500/10"
                  : "border-[var(--border)] bg-[var(--surface)] hover:border-gray-600 hover:bg-[var(--surface-light)]"
              }`}
            >
              <p className="text-sm sm:text-base text-gray-200">{question.optionB}</p>
            </button>
          </div>

          {/* Navigation */}
          <div className="flex justify-between mt-10">
            <button
              onClick={handleBack}
              disabled={currentQuestion === 0}
              className="px-4 py-2 text-sm text-gray-400 hover:text-white disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
            >
              &larr; Back
            </button>
            <div className="text-xs text-gray-600">
              Click an option or use the scale above
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
