import { SPECTRUM_ORDER, SPECTRUMS, type SpectrumId } from "@/lib/personality/spectrums";
import type { PersonalityCode } from "@/lib/personality/types";
import { QUESTION_BANK } from "./questionBank";
import type { QuizResponse, QuizQuestion } from "./questionTypes";

/** Per-spectrum raw + normalized score, plus the resolved pole letter. */
export interface SpectrumScore {
  spectrum: SpectrumId;
  /** Sum of per-item scores, range depends on item count/format — see `normalized` for a comparable value. */
  raw: number;
  /** 0-100, where 0 = fully low pole, 100 = fully high pole, 50 = exact midpoint. */
  normalized: number;
  /** The resolved pole letter for this spectrum (ties resolve to the spectrum's low pole — see resolveTie note below). */
  pole: string;
  questionsAnswered: number;
}

export interface QuizScoreResult {
  code: PersonalityCode;
  scores: Record<SpectrumId, SpectrumScore>;
}

/**
 * Per-item score contribution, mapped to a common -2..+2 scale so forced-choice
 * and Likert items are comparable, and re-oriented so the result is always
 * relative to the SPECTRUM's high pole (not the item's own `highPole` field,
 * which may itself be the spectrum's low pole — e.g. an Origin-of-Capital
 * item can have `highPole: "E"` even though "P" is the spectrum's high pole).
 *  - Likert 1..5 maps to -2..+2 relative to the item's highPole, then flips
 *    sign if the item's highPole is the spectrum's low pole.
 *  - Forced-choice maps to -2 (chose the spectrum's low-pole option) or +2
 *    (chose the spectrum's high-pole option).
 * A negative score points toward the spectrum's low pole; positive toward the high pole.
 */
function scoreItem(question: QuizQuestion, value: QuizResponse["value"]): number {
  const spectrumHighPoleCode = SPECTRUMS[question.spectrum].highPole.code;
  const itemHighPoleIsSpectrumHigh = question.highPole === spectrumHighPoleCode;

  if (question.format === "likert") {
    const v = value as number; // 1..5
    // Center on 3 -> map 1..5 to -2..+2, oriented so 5 = the item's own highPole.
    const centered = v - 3;
    return itemHighPoleIsSpectrumHigh ? centered : -centered;
  }

  // forcedChoice
  const choice = value as "A" | "B";
  const chosenPole = choice === "A" ? question.optionA.pole : question.optionB.pole;
  return chosenPole === spectrumHighPoleCode ? 2 : -2;
}

/**
 * Scores a completed (or partial) set of quiz responses into per-spectrum
 * results and a resolved 4-letter PersonalityCode.
 *
 * Missing responses for a spectrum are simply excluded from that spectrum's
 * average (not treated as neutral 0s), so partial submissions still resolve
 * sensibly. If a spectrum has zero responses, it resolves to that spectrum's
 * low pole by convention (documented via `questionsAnswered: 0`).
 */
export function scoreQuiz(responses: QuizResponse[]): QuizScoreResult {
  const responseById = new Map(responses.map((r) => [r.questionId, r.value]));
  const questionsBySpectrum = new Map<SpectrumId, QuizQuestion[]>();
  for (const q of QUESTION_BANK) {
    const list = questionsBySpectrum.get(q.spectrum) ?? [];
    list.push(q);
    questionsBySpectrum.set(q.spectrum, list);
  }

  const scores = {} as Record<SpectrumId, SpectrumScore>;
  let code = "";

  for (const spectrumId of SPECTRUM_ORDER) {
    const questions = questionsBySpectrum.get(spectrumId) ?? [];
    let sum = 0;
    let answered = 0;
    const maxPossible = questions.length * 2;

    for (const q of questions) {
      const value = responseById.get(q.id);
      if (value === undefined) continue;
      sum += scoreItem(q, value);
      answered += 1;
    }

    // Normalize sum (-maxPossible..+maxPossible) to 0..100.
    const normalized = maxPossible === 0 ? 50 : ((sum + maxPossible) / (2 * maxPossible)) * 100;

    const spectrumDef = SPECTRUMS[spectrumId];
    // Tie (normalized === 50, i.e. sum === 0) resolves to the spectrum's low pole.
    const pole = normalized > 50 ? spectrumDef.highPole.code : spectrumDef.lowPole.code;

    scores[spectrumId] = { spectrum: spectrumId, raw: sum, normalized, pole, questionsAnswered: answered };
    code += pole;
  }

  return { code: code as PersonalityCode, scores };
}
