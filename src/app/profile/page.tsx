"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { getPersonalityCode, getQuizAnswers, getQuizSessionId, savePersonalizedInputs, saveRecommendation } from "../../lib/store";
import { generateRecommendation } from "../../lib/recommendation-engine";
import { savePersonalizedInputs as savePersonalizedInputsToDb, saveRecommendation as saveRecommendationToDb } from "../../lib/supabase/data";
import { useAuth } from "../../lib/supabase/auth-context";
import { PersonalizedInputs } from "../../lib/types";

const US_STATES = [
  "AL","AK","AZ","AR","CA","CO","CT","DE","FL","GA","HI","ID","IL","IN","IA",
  "KS","KY","LA","ME","MD","MA","MI","MN","MS","MO","MT","NE","NV","NH","NJ",
  "NM","NY","NC","ND","OH","OK","OR","PA","RI","SC","SD","TN","TX","UT","VT",
  "VA","WA","WV","WI","WY","DC",
];

const INCOME_BANDS = [
  "Under $25,000",
  "$25,000 – $50,000",
  "$50,000 – $75,000",
  "$75,000 – $100,000",
  "$100,000 – $150,000",
  "$150,000 – $250,000",
  "$250,000+",
];

const ASSET_BANDS = [
  "Under $5,000",
  "$5,000 – $25,000",
  "$25,000 – $100,000",
  "$100,000 – $250,000",
  "$250,000 – $500,000",
  "$500,000 – $1,000,000",
  "$1,000,000+",
];

const FIELD_EXPLANATIONS: Record<string, string> = {
  age: "Time horizon changes how much volatility makes sense for you. Younger investors generally have more time to recover from market downturns.",
  dependents: "Financial obligations to others affect how much risk is appropriate — more dependents typically calls for a more conservative approach.",
  incomeBand: "Income level helps calibrate how much you might contribute regularly and your capacity to absorb short-term losses.",
  state: "Used for basic context about tax-advantaged account options (IRAs, 529s) available in your state. This is not tax advice.",
  homeowner: "Homeownership affects your overall financial picture — a mortgage is itself a form of leverage that can influence how aggressively to invest elsewhere.",
  primaryGoal: "Your primary goal determines the time horizon and risk level of your recommendation.",
  existingAssets: "Knowing your rough current investable assets helps calibrate the scale and phasing of the recommendation.",
};

export default function ProfilePage() {
  const router = useRouter();
  const { user } = useAuth();
  const [code, setCode] = useState<string | null>(null);
  const [step, setStep] = useState(0);
  const [inputs, setInputs] = useState<Partial<PersonalizedInputs>>({
    age: 30,
    dependents: 0,
    incomeBand: "",
    state: "",
    homeowner: false,
    hasMortgage: false,
    primaryGoal: "wealth_building",
    existingAssets: "",
  });

  useEffect(() => {
    const c = getPersonalityCode();
    if (!c) {
      router.push("/quiz");
      return;
    }
    setCode(c);
  }, [router]);

  const steps = [
    {
      key: "age",
      title: "How old are you?",
      explanation: FIELD_EXPLANATIONS.age,
    },
    {
      key: "dependents",
      title: "How many dependents do you have?",
      explanation: FIELD_EXPLANATIONS.dependents,
    },
    {
      key: "incomeBand",
      title: "What's your approximate annual income?",
      explanation: FIELD_EXPLANATIONS.incomeBand,
    },
    {
      key: "state",
      title: "What state do you live in?",
      explanation: FIELD_EXPLANATIONS.state,
    },
    {
      key: "homeowner",
      title: "Do you own a home?",
      explanation: FIELD_EXPLANATIONS.homeowner,
    },
    {
      key: "primaryGoal",
      title: "What's your primary financial goal?",
      explanation: FIELD_EXPLANATIONS.primaryGoal,
    },
    {
      key: "existingAssets",
      title: "Roughly how much do you have in investable assets today?",
      explanation: FIELD_EXPLANATIONS.existingAssets,
    },
  ];

  const currentStep = steps[step];
  const progress = (step / steps.length) * 100;

  const canProceed = () => {
    const key = currentStep.key;
    if (key === "age") return (inputs.age ?? 0) >= 18 && (inputs.age ?? 0) <= 100;
    if (key === "dependents") return (inputs.dependents ?? 0) >= 0;
    if (key === "incomeBand") return !!inputs.incomeBand;
    if (key === "state") return !!inputs.state;
    if (key === "homeowner") return true;
    if (key === "primaryGoal") return !!inputs.primaryGoal;
    if (key === "existingAssets") return !!inputs.existingAssets;
    return true;
  };

  const handleNext = () => {
    if (step < steps.length - 1) {
      setStep(step + 1);
    } else {
      // Submit
      const fullInputs = inputs as PersonalizedInputs;
      savePersonalizedInputs(fullInputs);

      const answers = getQuizAnswers();
      if (answers && code) {
        const recommendation = generateRecommendation(answers, fullInputs);
        saveRecommendation(recommendation);

        // Persist to Supabase if logged in
        if (user) {
          const quizSessionId = getQuizSessionId();
          if (quizSessionId) {
            savePersonalizedInputsToDb(user.id, quizSessionId, fullInputs).catch(() => {});
            saveRecommendationToDb(
              user.id,
              quizSessionId,
              code,
              recommendation.allocation,
              recommendation.illustrativeHoldings,
              recommendation.phasingGuidance,
              recommendation.rationale,
              recommendation.narrativeDepth
            ).catch(() => {});
          }
        }
        router.push("/recommendation");
      }
    }
  };

  if (!code) return null;

  return (
    <div className="page-enter min-h-screen flex flex-col">
      {/* Progress */}
      <div className="sticky top-14 z-40 bg-[var(--background)] border-b border-[var(--border)]">
        <div className="mx-auto max-w-2xl px-4 py-3">
          <div className="flex items-center justify-between text-sm mb-2">
            <span className="text-gray-400">Personal details</span>
            <span className="text-gray-500">
              {step + 1} / {steps.length}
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

      <div className="flex-1 flex items-center justify-center px-4 py-12">
        <div className="w-full max-w-lg">
          <h2 className="text-2xl sm:text-3xl font-bold mb-3">{currentStep.title}</h2>
          <p className="text-sm text-gray-400 mb-8">{currentStep.explanation}</p>

          {/* Age input */}
          {currentStep.key === "age" && (
            <div>
              <input
                type="number"
                min={18}
                max={100}
                value={inputs.age ?? 30}
                onChange={(e) => setInputs({ ...inputs, age: parseInt(e.target.value) || 18 })}
                className="w-full bg-[var(--surface)] border border-[var(--border)] rounded-xl px-4 py-3 text-lg focus:outline-none focus:border-indigo-500 transition-colors"
              />
              <input
                type="range"
                min={18}
                max={80}
                value={inputs.age ?? 30}
                onChange={(e) => setInputs({ ...inputs, age: parseInt(e.target.value) })}
                className="w-full mt-4 accent-indigo-500"
              />
            </div>
          )}

          {/* Dependents */}
          {currentStep.key === "dependents" && (
            <div className="flex gap-3">
              {[0, 1, 2, 3, 4].map((n) => (
                <button
                  key={n}
                  onClick={() => setInputs({ ...inputs, dependents: n })}
                  className={`flex-1 py-3 rounded-xl border text-lg font-medium transition-all ${
                    inputs.dependents === n
                      ? "border-indigo-500 bg-indigo-500/10 text-white"
                      : "border-[var(--border)] bg-[var(--surface)] text-gray-400 hover:border-gray-500"
                  }`}
                >
                  {n === 4 ? "4+" : n}
                </button>
              ))}
            </div>
          )}

          {/* Income band */}
          {currentStep.key === "incomeBand" && (
            <div className="space-y-2">
              {INCOME_BANDS.map((band) => (
                <button
                  key={band}
                  onClick={() => setInputs({ ...inputs, incomeBand: band })}
                  className={`w-full text-left px-4 py-3 rounded-xl border transition-all ${
                    inputs.incomeBand === band
                      ? "border-indigo-500 bg-indigo-500/10"
                      : "border-[var(--border)] bg-[var(--surface)] hover:border-gray-500"
                  }`}
                >
                  {band}
                </button>
              ))}
            </div>
          )}

          {/* State */}
          {currentStep.key === "state" && (
            <select
              value={inputs.state ?? ""}
              onChange={(e) => setInputs({ ...inputs, state: e.target.value })}
              className="w-full bg-[var(--surface)] border border-[var(--border)] rounded-xl px-4 py-3 text-lg focus:outline-none focus:border-indigo-500 transition-colors"
            >
              <option value="">Select your state</option>
              {US_STATES.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>
          )}

          {/* Homeowner */}
          {currentStep.key === "homeowner" && (
            <div className="space-y-3">
              <button
                onClick={() => setInputs({ ...inputs, homeowner: false, hasMortgage: false })}
                className={`w-full text-left px-4 py-4 rounded-xl border transition-all ${
                  !inputs.homeowner
                    ? "border-indigo-500 bg-indigo-500/10"
                    : "border-[var(--border)] bg-[var(--surface)] hover:border-gray-500"
                }`}
              >
                <p className="font-medium">No, I rent or have other arrangements</p>
              </button>
              <button
                onClick={() => setInputs({ ...inputs, homeowner: true, hasMortgage: true })}
                className={`w-full text-left px-4 py-4 rounded-xl border transition-all ${
                  inputs.homeowner && inputs.hasMortgage
                    ? "border-indigo-500 bg-indigo-500/10"
                    : "border-[var(--border)] bg-[var(--surface)] hover:border-gray-500"
                }`}
              >
                <p className="font-medium">Yes, with a mortgage</p>
              </button>
              <button
                onClick={() => setInputs({ ...inputs, homeowner: true, hasMortgage: false })}
                className={`w-full text-left px-4 py-4 rounded-xl border transition-all ${
                  inputs.homeowner && !inputs.hasMortgage
                    ? "border-indigo-500 bg-indigo-500/10"
                    : "border-[var(--border)] bg-[var(--surface)] hover:border-gray-500"
                }`}
              >
                <p className="font-medium">Yes, owned outright (no mortgage)</p>
              </button>
            </div>
          )}

          {/* Primary goal */}
          {currentStep.key === "primaryGoal" && (
            <div className="space-y-3">
              {[
                { value: "retirement", label: "Retirement", desc: "Building long-term wealth for life after work" },
                { value: "home_purchase", label: "Home purchase", desc: "Saving for a down payment on a home" },
                { value: "wealth_building", label: "General wealth building", desc: "Growing my overall net worth over time" },
                { value: "other", label: "Something else", desc: "A different financial goal" },
              ].map((goal) => (
                <button
                  key={goal.value}
                  onClick={() =>
                    setInputs({
                      ...inputs,
                      primaryGoal: goal.value as PersonalizedInputs["primaryGoal"],
                    })
                  }
                  className={`w-full text-left px-4 py-4 rounded-xl border transition-all ${
                    inputs.primaryGoal === goal.value
                      ? "border-indigo-500 bg-indigo-500/10"
                      : "border-[var(--border)] bg-[var(--surface)] hover:border-gray-500"
                  }`}
                >
                  <p className="font-medium">{goal.label}</p>
                  <p className="text-sm text-gray-400 mt-0.5">{goal.desc}</p>
                </button>
              ))}
            </div>
          )}

          {/* Existing assets */}
          {currentStep.key === "existingAssets" && (
            <div className="space-y-2">
              {ASSET_BANDS.map((band) => (
                <button
                  key={band}
                  onClick={() => setInputs({ ...inputs, existingAssets: band })}
                  className={`w-full text-left px-4 py-3 rounded-xl border transition-all ${
                    inputs.existingAssets === band
                      ? "border-indigo-500 bg-indigo-500/10"
                      : "border-[var(--border)] bg-[var(--surface)] hover:border-gray-500"
                  }`}
                >
                  {band}
                </button>
              ))}
            </div>
          )}

          {/* Navigation */}
          <div className="flex justify-between mt-10">
            <button
              onClick={() => step > 0 && setStep(step - 1)}
              disabled={step === 0}
              className="px-4 py-2 text-sm text-gray-400 hover:text-white disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
            >
              &larr; Back
            </button>
            <button
              onClick={handleNext}
              disabled={!canProceed()}
              className="px-6 py-3 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-medium hover:from-indigo-500 hover:to-purple-500 disabled:opacity-40 disabled:cursor-not-allowed transition-all"
            >
              {step === steps.length - 1 ? "See my recommendation" : "Next"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
