"use client";

import { createClient } from "./client";
import { QuizAnswer, PersonalizedInputs, PortfolioAllocation } from "../types";

const supabase = createClient();

export async function saveQuizSession(
  userId: string,
  answers: QuizAnswer[],
  personalityCode: string,
  spectrumScores: { risk: number; origin: number; decision: number; values: number }
) {
  const { data, error } = await supabase
    .from("quiz_sessions")
    .insert({
      user_id: userId,
      answers: answers as unknown as Record<string, unknown>[],
      personality_code: personalityCode,
      spectrum_scores: spectrumScores,
    })
    .select("id")
    .single();

  if (error) throw error;
  return data.id;
}

export async function getLatestQuizSession(userId: string) {
  const { data, error } = await supabase
    .from("quiz_sessions")
    .select("*")
    .eq("user_id", userId)
    .order("completed_at", { ascending: false })
    .limit(1)
    .single();

  if (error && error.code !== "PGRST116") throw error; // PGRST116 = no rows
  return data;
}

export async function savePersonalizedInputs(
  userId: string,
  quizSessionId: string,
  inputs: PersonalizedInputs
) {
  const { data, error } = await supabase
    .from("personalized_inputs")
    .insert({
      user_id: userId,
      quiz_session_id: quizSessionId,
      age: inputs.age,
      dependents: inputs.dependents,
      income_band: inputs.incomeBand,
      state: inputs.state,
      homeowner: inputs.homeowner,
      has_mortgage: inputs.hasMortgage,
      primary_goal: inputs.primaryGoal,
      existing_assets: inputs.existingAssets,
    })
    .select("id")
    .single();

  if (error) throw error;
  return data.id;
}

export async function saveRecommendation(
  userId: string,
  quizSessionId: string,
  personalityCode: string,
  allocation: PortfolioAllocation,
  holdings: { category: string; description: string; ticker?: string }[],
  phasingGuidance: string,
  rationale: string,
  narrativeDepth: string
) {
  const { data, error } = await supabase
    .from("recommendations")
    .insert({
      user_id: userId,
      quiz_session_id: quizSessionId,
      personality_code: personalityCode,
      allocation: allocation as unknown as Record<string, number>,
      holdings: holdings as unknown as Record<string, unknown>[],
      phasing_guidance: phasingGuidance,
      rationale: rationale,
      narrative_depth: narrativeDepth,
    })
    .select("id")
    .single();

  if (error) throw error;
  return data.id;
}

export async function getLatestRecommendation(userId: string) {
  const { data, error } = await supabase
    .from("recommendations")
    .select("*")
    .eq("user_id", userId)
    .order("created_at", { ascending: false })
    .limit(1)
    .single();

  if (error && error.code !== "PGRST116") throw error;
  return data;
}

export async function saveBacktestRun(
  userId: string,
  recommendationId: string,
  startDate: string,
  initialAmount: number,
  monthlyContribution: number,
  results: Record<string, unknown>
) {
  const { error } = await supabase.from("backtest_runs").insert({
    user_id: userId,
    recommendation_id: recommendationId,
    start_date: startDate,
    initial_amount: initialAmount,
    monthly_contribution: monthlyContribution,
    results,
  });

  if (error) throw error;
}

export async function getSubscription(userId: string) {
  const { data, error } = await supabase
    .from("subscriptions")
    .select("*")
    .eq("user_id", userId)
    .single();

  if (error && error.code !== "PGRST116") throw error;
  return data;
}

export async function getUserQuizHistory(userId: string) {
  const { data, error } = await supabase
    .from("quiz_sessions")
    .select("id, personality_code, spectrum_scores, completed_at")
    .eq("user_id", userId)
    .order("completed_at", { ascending: false });

  if (error) throw error;
  return data;
}
