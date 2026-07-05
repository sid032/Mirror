"use client";

/**
 * Lightweight client-side "session" persistence for the Mirror MVP demo.
 *
 * There is no real auth/backend persistence in this build (explicitly out of
 * scope per PRD). Quiz responses, quiz result, personalized inputs, the
 * recommendation, and a mock email/paid-tier flag are all kept in
 * sessionStorage so the multi-step flow (quiz -> result -> inputs ->
 * recommendation -> backtest) survives page navigation within a browser tab
 * without requiring a server-side session.
 *
 * Shareable artifacts (result card, compare link) instead encode the data
 * they need directly into the URL so they work for a visitor who never ran
 * the quiz in this browser at all — see src/lib/client/shareEncoding.ts.
 */

import type { QuizResponse } from "@/lib/quiz/questionTypes";
import type { PersonalityCode } from "@/lib/personality/types";
import type { SpectrumId } from "@/lib/personality/spectrums";
import type { PersonalizedInputs } from "@/lib/inputs/personalizedInputs";
import type { Recommendation } from "@/lib/recommendation/engine";

export interface StoredSpectrumScore {
  spectrum: SpectrumId;
  normalized: number;
  pole: string;
}

export interface StoredQuizResult {
  code: PersonalityCode;
  scores: Record<SpectrumId, StoredSpectrumScore>;
}

const KEYS = {
  responses: "mirror:quiz:responses",
  result: "mirror:quiz:result",
  inputs: "mirror:inputs",
  recommendation: "mirror:recommendation",
  email: "mirror:email",
  paidUnlocked: "mirror:paidUnlocked",
  draftIndex: "mirror:quiz:draftIndex",
  draftResponses: "mirror:quiz:draftResponses",
} as const;

function readJSON<T>(key: string): T | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.sessionStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : null;
  } catch {
    return null;
  }
}

function writeJSON(key: string, value: unknown): void {
  if (typeof window === "undefined") return;
  window.sessionStorage.setItem(key, JSON.stringify(value));
}

export const quizSession = {
  getResponses: () => readJSON<QuizResponse[]>(KEYS.responses) ?? [],
  saveResponses: (responses: QuizResponse[]) => writeJSON(KEYS.responses, responses),

  getResult: () => readJSON<StoredQuizResult>(KEYS.result),
  saveResult: (result: StoredQuizResult) => writeJSON(KEYS.result, result),

  getInputs: () => readJSON<PersonalizedInputs>(KEYS.inputs),
  saveInputs: (inputs: PersonalizedInputs) => writeJSON(KEYS.inputs, inputs),

  getRecommendation: () => readJSON<Recommendation>(KEYS.recommendation),
  saveRecommendation: (rec: Recommendation) => writeJSON(KEYS.recommendation, rec),

  getEmail: () => (typeof window === "undefined" ? null : window.sessionStorage.getItem(KEYS.email)),
  saveEmail: (email: string) => {
    if (typeof window !== "undefined") window.sessionStorage.setItem(KEYS.email, email);
  },

  getPaidUnlocked: () => (typeof window === "undefined" ? false : window.sessionStorage.getItem(KEYS.paidUnlocked) === "1"),
  setPaidUnlocked: (unlocked: boolean) => {
    if (typeof window !== "undefined") window.sessionStorage.setItem(KEYS.paidUnlocked, unlocked ? "1" : "0");
  },

  // In-progress quiz answers, saved after every question so a refresh mid-quiz
  // resumes where the user left off instead of silently wiping their answers.
  getDraft: () => ({
    index: readJSON<number>(KEYS.draftIndex) ?? 0,
    responses: readJSON<Record<string, unknown>>(KEYS.draftResponses) ?? {},
  }),
  saveDraft: (index: number, responses: Record<string, unknown>) => {
    writeJSON(KEYS.draftIndex, index);
    writeJSON(KEYS.draftResponses, responses);
  },
  clearDraft: () => {
    if (typeof window === "undefined") return;
    window.sessionStorage.removeItem(KEYS.draftIndex);
    window.sessionStorage.removeItem(KEYS.draftResponses);
  },

  clearAll: () => {
    if (typeof window === "undefined") return;
    Object.values(KEYS).forEach((k) => window.sessionStorage.removeItem(k));
  },
};
