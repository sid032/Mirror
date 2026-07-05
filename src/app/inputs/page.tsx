"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import {
  INPUT_RATIONALE,
  INCOME_BAND_LABELS,
  INVESTABLE_ASSETS_BAND_LABELS,
  FINANCIAL_GOAL_LABELS,
  US_STATES,
  type PersonalizedInputs,
  type IncomeBand,
  type InvestableAssetsBand,
  type HomeownershipStatus,
  type FinancialGoal,
  type USState,
} from "@/lib/inputs/personalizedInputs";
import { quizSession, type StoredQuizResult } from "@/lib/client/session";
import { PERSONALITY_TYPES } from "@/lib/personality/types";

const HOMEOWNERSHIP_LABELS: Record<HomeownershipStatus, string> = {
  renting: "Renting",
  own_with_mortgage: "Own, with a mortgage",
  own_outright: "Own outright",
};

interface FormState {
  email: string;
  age: string;
  hasDependents: boolean | null;
  dependentsCount: string;
  incomeBand: IncomeBand | "";
  state: USState | "";
  homeownershipStatus: HomeownershipStatus | "";
  financialGoal: FinancialGoal | "";
  targetPurchaseYears: string;
  investableAssetsBand: InvestableAssetsBand | "";
}

const EMPTY_FORM: FormState = {
  email: "",
  age: "",
  hasDependents: null,
  dependentsCount: "",
  incomeBand: "",
  state: "",
  homeownershipStatus: "",
  financialGoal: "",
  targetPurchaseYears: "",
  investableAssetsBand: "",
};

export default function InputsPage() {
  const router = useRouter();
  const [result, setResult] = useState<StoredQuizResult | null | undefined>(undefined);
  const [form, setForm] = useState<FormState>(EMPTY_FORM);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- client-only storage read, must happen post-mount, not during render.
    setResult(quizSession.getResult());
    const savedEmail = quizSession.getEmail();
    if (savedEmail) setForm((f) => ({ ...f, email: savedEmail }));
  }, []);

  useEffect(() => {
    if (result === null) router.replace("/quiz");
  }, [result, router]);

  if (result === undefined) return <Loading />;
  if (!result) return null;

  const type = PERSONALITY_TYPES[result.code];

  const isValid =
    /\S+@\S+\.\S+/.test(form.email) &&
    Number(form.age) >= 18 &&
    Number(form.age) <= 100 &&
    form.hasDependents !== null &&
    form.incomeBand !== "" &&
    form.state !== "" &&
    form.homeownershipStatus !== "" &&
    form.financialGoal !== "" &&
    form.investableAssetsBand !== "" &&
    (form.financialGoal !== "home_purchase" || Number(form.targetPurchaseYears) > 0);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!isValid || submitting) return;
    setSubmitting(true);
    setError(null);

    const inputs: PersonalizedInputs = {
      age: Number(form.age),
      hasDependents: !!form.hasDependents,
      dependentsCount: form.hasDependents ? Number(form.dependentsCount) || 1 : undefined,
      incomeBand: form.incomeBand as IncomeBand,
      state: form.state as USState,
      homeownershipStatus: form.homeownershipStatus as HomeownershipStatus,
      financialGoal: form.financialGoal as FinancialGoal,
      targetPurchaseYears: form.financialGoal === "home_purchase" ? Number(form.targetPurchaseYears) : undefined,
      investableAssetsBand: form.investableAssetsBand as InvestableAssetsBand,
    };

    try {
      quizSession.saveEmail(form.email);
      quizSession.saveInputs(inputs);

      const res = await fetch("/api/recommendation", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ type: type.code, inputs }),
      });
      if (!res.ok) throw new Error("Couldn't generate your recommendation. Please try again.");
      const data = await res.json();
      quizSession.saveRecommendation(data);
      router.push("/recommendation");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong.");
      setSubmitting(false);
    }
  }

  return (
    <main className="flex min-h-screen flex-col items-center px-6 py-10">
      <form onSubmit={handleSubmit} className="w-full max-w-lg">
        <p className="text-xs font-medium uppercase tracking-[0.16em] text-white/40">One more step</p>
        <h1 className="mt-2 text-3xl font-bold tracking-tight">Make it yours, {type.name}.</h1>
        <p className="mt-3 text-sm leading-relaxed text-white/60">
          A few quick questions to turn your type into an actual plan. Nothing here gets sold, and every question has
          a reason — shown right under it.
        </p>

        <div className="mt-8 flex flex-col gap-6">
          <Field label="Email" rationale="So we can save your plan and send you your result — no spam, ever.">
            <input
              type="email"
              required
              value={form.email}
              onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
              placeholder="you@example.com"
              className={inputClass}
            />
          </Field>

          <Field label="Age" rationale={INPUT_RATIONALE.age}>
            <input
              type="number"
              min={18}
              max={100}
              required
              value={form.age}
              onChange={(e) => setForm((f) => ({ ...f, age: e.target.value }))}
              placeholder="e.g. 29"
              className={inputClass}
            />
          </Field>

          <Field label="Do you have dependents?" rationale={INPUT_RATIONALE.hasDependents}>
            <div className="flex gap-2.5">
              <PillToggle
                label="No"
                active={form.hasDependents === false}
                onClick={() => setForm((f) => ({ ...f, hasDependents: false, dependentsCount: "" }))}
              />
              <PillToggle
                label="Yes"
                active={form.hasDependents === true}
                onClick={() => setForm((f) => ({ ...f, hasDependents: true }))}
              />
            </div>
            {form.hasDependents && (
              <input
                type="number"
                min={1}
                max={10}
                value={form.dependentsCount}
                onChange={(e) => setForm((f) => ({ ...f, dependentsCount: e.target.value }))}
                placeholder="How many?"
                className={`${inputClass} mt-3`}
              />
            )}
          </Field>

          <Field label="Income band" rationale={INPUT_RATIONALE.incomeBand}>
            <Select
              value={form.incomeBand}
              onChange={(v) => setForm((f) => ({ ...f, incomeBand: v as IncomeBand }))}
              options={Object.entries(INCOME_BAND_LABELS)}
            />
          </Field>

          <Field label="State" rationale={INPUT_RATIONALE.state}>
            <Select
              value={form.state}
              onChange={(v) => setForm((f) => ({ ...f, state: v as USState }))}
              options={US_STATES.map((s) => [s, s])}
            />
          </Field>

          <Field label="Homeownership status" rationale={INPUT_RATIONALE.homeownershipStatus}>
            <Select
              value={form.homeownershipStatus}
              onChange={(v) => setForm((f) => ({ ...f, homeownershipStatus: v as HomeownershipStatus }))}
              options={Object.entries(HOMEOWNERSHIP_LABELS)}
            />
          </Field>

          <Field label="Primary financial goal" rationale={INPUT_RATIONALE.financialGoal}>
            <Select
              value={form.financialGoal}
              onChange={(v) => setForm((f) => ({ ...f, financialGoal: v as FinancialGoal }))}
              options={Object.entries(FINANCIAL_GOAL_LABELS)}
            />
            {form.financialGoal === "home_purchase" && (
              <div className="mt-3">
                <p className="mb-1.5 text-xs text-white/40">{INPUT_RATIONALE.targetPurchaseYears}</p>
                <input
                  type="number"
                  min={1}
                  max={40}
                  value={form.targetPurchaseYears}
                  onChange={(e) => setForm((f) => ({ ...f, targetPurchaseYears: e.target.value }))}
                  placeholder="Years until purchase, e.g. 3"
                  className={inputClass}
                />
              </div>
            )}
          </Field>

          <Field label="Existing investable assets" rationale={INPUT_RATIONALE.investableAssetsBand}>
            <Select
              value={form.investableAssetsBand}
              onChange={(v) => setForm((f) => ({ ...f, investableAssetsBand: v as InvestableAssetsBand }))}
              options={Object.entries(INVESTABLE_ASSETS_BAND_LABELS)}
            />
          </Field>
        </div>

        {error && <p className="mt-4 text-sm text-red-400">{error}</p>}

        <button
          type="submit"
          disabled={!isValid || submitting}
          className="mt-10 w-full rounded-full bg-white px-6 py-4 text-base font-semibold text-neutral-900 transition hover:bg-white/90 disabled:opacity-40"
        >
          {submitting ? "Building your plan…" : "See my recommendation →"}
        </button>

        <p className="mt-6 text-center text-[11px] leading-relaxed text-white/30">
          This information is used only to generate your own recommendation on Mirror. It&apos;s stored locally to
          this session for this MVP demo — there&apos;s no account or persistent server-side storage yet.
        </p>
      </form>
    </main>
  );
}

const inputClass =
  "w-full rounded-xl border border-white/15 bg-white/[0.04] px-4 py-3 text-[15px] text-white placeholder:text-white/30 outline-none transition focus:border-orange-400/60";

function Field({ label, rationale, children }: { label: string; rationale: string; children: React.ReactNode }) {
  return (
    <div>
      <label className="text-sm font-semibold text-white/85">{label}</label>
      <p className="mt-1 text-xs leading-snug text-white/40">{rationale}</p>
      <div className="mt-2.5">{children}</div>
    </div>
  );
}

function PillToggle({ label, active, onClick }: { label: string; active: boolean; onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`rounded-full border px-5 py-2 text-sm font-medium transition ${
        active ? "border-orange-400 bg-orange-400/10 text-white" : "border-white/15 text-white/60 hover:border-white/30"
      }`}
    >
      {label}
    </button>
  );
}

function Select({
  value,
  onChange,
  options,
}: {
  value: string;
  onChange: (v: string) => void;
  options: [string, string][];
}) {
  return (
    <select value={value} onChange={(e) => onChange(e.target.value)} className={`${inputClass} appearance-none`}>
      <option value="" disabled>
        Select…
      </option>
      {options.map(([val, label]) => (
        <option key={val} value={val} className="bg-neutral-900">
          {label}
        </option>
      ))}
    </select>
  );
}

function Loading() {
  return (
    <main className="flex min-h-screen items-center justify-center">
      <p className="text-sm text-white/40">Loading…</p>
    </main>
  );
}
