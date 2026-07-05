import type { SpectrumId, SpectrumPole } from "@/lib/personality/spectrums";

/**
 * Two supported item formats, per PRD §5.1: forced-choice and 5-point Likert.
 * Pure true/false is deliberately excluded (noisier per PRD).
 */
export type QuestionFormat = "forcedChoice" | "likert";

interface QuestionBase {
  id: string;
  spectrum: SpectrumId;
  /**
   * The pole a HIGH response indicates.
   * - forcedChoice: choosing `optionA` scores toward `optionA.pole`; `optionB` toward `optionB.pole`.
   * - likert: "Strongly Agree" (5) scores toward `highPole`; "Strongly Disagree" (1) scores toward the spectrum's other pole.
   */
  highPole: SpectrumPole;
  /** True if this item's phrasing is reverse-scored relative to highPole (kept explicit rather than silently flipping). */
  reverseScored?: boolean;
}

export interface ForcedChoiceQuestion extends QuestionBase {
  format: "forcedChoice";
  prompt: string;
  optionA: { text: string; pole: SpectrumPole };
  optionB: { text: string; pole: SpectrumPole };
}

export interface LikertQuestion extends QuestionBase {
  format: "likert";
  prompt: string;
}

export type QuizQuestion = ForcedChoiceQuestion | LikertQuestion;

/** 1 (Strongly Disagree) .. 5 (Strongly Agree) for Likert items. */
export type LikertResponseValue = 1 | 2 | 3 | 4 | 5;

/** For forced-choice items, the response is which option the user picked. */
export type ForcedChoiceResponseValue = "A" | "B";

export interface QuizResponse {
  questionId: string;
  value: LikertResponseValue | ForcedChoiceResponseValue;
}
