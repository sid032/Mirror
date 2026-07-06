"use client";

import { QuizAnswer, PersonalizedInputs, FinancialPersonalityCode, PortfolioRecommendation } from "./types";

// Simple client-side state management using localStorage

const STORAGE_KEYS = {
  QUIZ_ANSWERS: "mirror_quiz_answers",
  PERSONALITY_CODE: "mirror_personality_code",
  SPECTRUM_SCORES: "mirror_spectrum_scores",
  PERSONALIZED_INPUTS: "mirror_personalized_inputs",
  RECOMMENDATION: "mirror_recommendation",
  IS_PAID: "mirror_is_paid",
  QUIZ_SESSION_ID: "mirror_quiz_session_id",
};

function safeGet<T>(key: string): T | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

function safeSet(key: string, value: unknown): void {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // localStorage full or unavailable
  }
}

export function saveQuizAnswers(answers: QuizAnswer[]): void {
  safeSet(STORAGE_KEYS.QUIZ_ANSWERS, answers);
}

export function getQuizAnswers(): QuizAnswer[] | null {
  return safeGet<QuizAnswer[]>(STORAGE_KEYS.QUIZ_ANSWERS);
}

export function savePersonalityCode(code: FinancialPersonalityCode): void {
  safeSet(STORAGE_KEYS.PERSONALITY_CODE, code);
}

export function getPersonalityCode(): FinancialPersonalityCode | null {
  return safeGet<FinancialPersonalityCode>(STORAGE_KEYS.PERSONALITY_CODE);
}

export function saveSpectrumScores(scores: { risk: number; origin: number; decision: number; values: number }): void {
  safeSet(STORAGE_KEYS.SPECTRUM_SCORES, scores);
}

export function getSpectrumScores(): { risk: number; origin: number; decision: number; values: number } | null {
  return safeGet(STORAGE_KEYS.SPECTRUM_SCORES);
}

export function savePersonalizedInputs(inputs: PersonalizedInputs): void {
  safeSet(STORAGE_KEYS.PERSONALIZED_INPUTS, inputs);
}

export function getPersonalizedInputs(): PersonalizedInputs | null {
  return safeGet<PersonalizedInputs>(STORAGE_KEYS.PERSONALIZED_INPUTS);
}

export function saveRecommendation(rec: PortfolioRecommendation): void {
  safeSet(STORAGE_KEYS.RECOMMENDATION, rec);
}

export function getRecommendation(): PortfolioRecommendation | null {
  return safeGet<PortfolioRecommendation>(STORAGE_KEYS.RECOMMENDATION);
}

export function setIsPaid(paid: boolean): void {
  safeSet(STORAGE_KEYS.IS_PAID, paid);
}

export function getIsPaid(): boolean {
  return safeGet<boolean>(STORAGE_KEYS.IS_PAID) ?? false;
}

export function saveQuizSessionId(id: string): void {
  safeSet(STORAGE_KEYS.QUIZ_SESSION_ID, id);
}

export function getQuizSessionId(): string | null {
  return safeGet<string>(STORAGE_KEYS.QUIZ_SESSION_ID);
}

export function clearAllData(): void {
  if (typeof window === "undefined") return;
  Object.values(STORAGE_KEYS).forEach((key) => localStorage.removeItem(key));
}
