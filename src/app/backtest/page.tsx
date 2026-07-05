"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ReferenceArea } from "recharts";
import { quizSession } from "@/lib/client/session";
import type { Recommendation } from "@/lib/recommendation/engine";
import type { BacktestResult } from "@/lib/backtest/engine";
import { PERSONALITY_TYPES } from "@/lib/personality/types";
import { ComplianceNotice } from "@/components/ComplianceNotice";
import { PaywallGate } from "@/components/PaywallGate";

const DATA_START_MONTH = "2015-01";
const DATA_END_MONTH = "2026-06";

function formatMoney(n: number): string {
  return n.toLocaleString("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 });
}

function monthLabel(m: string): string {
  const [y, mo] = m.split("-");
  return new Date(Number(y), Number(mo) - 1, 1).toLocaleDateString("en-US", { month: "short", year: "2-digit" });
}

export default function BacktestPage() {
  const router = useRouter();
  const [rec, setRec] = useState<Recommendation | null | undefined>(undefined);
  const [unlocked, setUnlocked] = useState(false);

  const [startDate, setStartDate] = useState("2018-01");
  const [initialAmount, setInitialAmount] = useState(10000);
  const [monthlyContribution, setMonthlyContribution] = useState(0);

  const [result, setResult] = useState<BacktestResult | null>(null);
  const [disclaimer, setDisclaimer] = useState<string>("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- client-only storage read, must happen post-mount, not during render.
    setRec(quizSession.getRecommendation());
    setUnlocked(quizSession.getPaidUnlocked());
  }, []);

  useEffect(() => {
    if (rec === null) router.replace("/recommendation");
  }, [rec, router]);

  async function runBacktest() {
    if (!rec) return;
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/backtest", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          allocation: rec.allocation,
          startDate,
          initialAmount,
          monthlyContribution: monthlyContribution || undefined,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error ?? "Backtest failed.");
      setResult(data.result);
      setDisclaimer(data.disclaimer);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    if (unlocked && rec && !result) {
      // eslint-disable-next-line react-hooks/set-state-in-effect -- kicks off an async fetch (runBacktest) in response to the unlock/rec becoming available; not a derived-state assignment.
      runBacktest();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [unlocked, rec]);

  function handleUnlock() {
    quizSession.setPaidUnlocked(true);
    setUnlocked(true);
  }

  if (rec === undefined) {
    return (
      <main className="flex min-h-screen items-center justify-center">
        <p className="text-sm text-white/40">Loading…</p>
      </main>
    );
  }
  if (!rec) return null;

  const type = PERSONALITY_TYPES[rec.type];

  if (!unlocked) {
    return (
      <main className="flex min-h-screen flex-col items-center px-6 py-10">
        <div className="w-full max-w-lg">
          <p className="text-xs font-medium uppercase tracking-[0.16em] text-white/40">Backtest</p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight">
            What would this have felt like, {type.name}?
          </h1>
          <div className="mt-8">
            <PaywallGate onUnlock={handleUnlock} />
          </div>
        </div>
      </main>
    );
  }

  const chartData = (result?.series ?? []).map((p) => ({
    month: p.month,
    label: monthLabel(p.month),
    value: Math.round(p.value),
    contributions: Math.round(p.cumulativeContributions),
  }));

  return (
    <main className="flex min-h-screen flex-col items-center px-6 py-10">
      <div className="w-full max-w-lg">
        <p className="text-xs font-medium uppercase tracking-[0.16em] text-white/40">Backtest</p>
        <h1 className="mt-2 text-3xl font-bold tracking-tight">If you&apos;d started back then</h1>

        <div className="mt-4">
          <ComplianceNotice />
        </div>

        {/* Controls */}
        <div className="mt-6 grid grid-cols-2 gap-4 rounded-2xl border border-white/10 p-5">
          <label className="col-span-2 flex flex-col gap-1.5 sm:col-span-1">
            <span className="text-xs font-medium text-white/50">Start date</span>
            <input
              type="month"
              min={DATA_START_MONTH}
              max={DATA_END_MONTH}
              value={startDate}
              onChange={(e) => setStartDate(e.target.value)}
              className="rounded-xl border border-white/15 bg-white/[0.04] px-3 py-2.5 text-sm text-white outline-none focus:border-orange-400/60"
            />
          </label>
          <label className="col-span-2 flex flex-col gap-1.5 sm:col-span-1">
            <span className="text-xs font-medium text-white/50">Initial amount</span>
            <input
              type="number"
              min={100}
              step={100}
              value={initialAmount}
              onChange={(e) => setInitialAmount(Number(e.target.value))}
              className="rounded-xl border border-white/15 bg-white/[0.04] px-3 py-2.5 text-sm text-white outline-none focus:border-orange-400/60"
            />
          </label>
          <label className="col-span-2 flex flex-col gap-1.5">
            <span className="text-xs font-medium text-white/50">Monthly contribution (optional)</span>
            <input
              type="number"
              min={0}
              step={50}
              value={monthlyContribution}
              onChange={(e) => setMonthlyContribution(Number(e.target.value))}
              className="rounded-xl border border-white/15 bg-white/[0.04] px-3 py-2.5 text-sm text-white outline-none focus:border-orange-400/60"
            />
          </label>
          <button
            onClick={runBacktest}
            disabled={loading}
            className="col-span-2 mt-1 rounded-full bg-white px-6 py-3 text-sm font-semibold text-neutral-900 transition hover:bg-white/90 disabled:opacity-50"
          >
            {loading ? "Running…" : "Run backtest"}
          </button>
        </div>

        {error && <p className="mt-4 text-sm text-red-400">{error}</p>}

        {result && (
          <>
            {/* Synthetic-data disclaimer — launch-blocking per PRD §9, kept close to the chart */}
            <div className="mt-6 rounded-xl border border-red-400/25 bg-red-400/[0.06] px-4 py-3 text-xs leading-relaxed text-red-100/80">
              <p className="font-medium text-red-200/90">About this data</p>
              <p className="mt-1">{disclaimer}</p>
            </div>

            {/* Chart */}
            <div className="mt-6 rounded-2xl border border-white/10 p-5">
              <div className="flex items-baseline justify-between">
                <h2 className="text-sm font-semibold text-white/70">Portfolio value over time</h2>
                <span className="text-lg font-bold" style={{ color: type.accentColor }}>
                  {formatMoney(result.finalValue)}
                </span>
              </div>
              <div className="mt-3 h-64 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={chartData}>
                    <defs>
                      <linearGradient id="valueGradient" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor={type.accentColor} stopOpacity={0.4} />
                        <stop offset="100%" stopColor={type.accentColor} stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.06)" vertical={false} />
                    <XAxis dataKey="label" tick={{ fill: "rgba(255,255,255,0.4)", fontSize: 10 }} minTickGap={40} />
                    <YAxis
                      tick={{ fill: "rgba(255,255,255,0.4)", fontSize: 10 }}
                      tickFormatter={(v) => `$${Math.round(v / 1000)}k`}
                      width={44}
                    />
                    <Tooltip
                      formatter={(value) => formatMoney(Number(value))}
                      labelFormatter={(label) => label}
                      contentStyle={{ background: "#171717", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 8 }}
                      labelStyle={{ color: "#fff" }}
                    />
                    {result.notableDrawdowns.map((dd) => (
                      <ReferenceArea
                        key={dd.startMonth + dd.troughMonth}
                        x1={monthLabel(dd.startMonth)}
                        x2={monthLabel(dd.recoveryMonth ?? dd.troughMonth)}
                        fill="#ef4444"
                        fillOpacity={0.08}
                      />
                    ))}
                    <Area
                      type="monotone"
                      dataKey="value"
                      stroke={type.accentColor}
                      strokeWidth={2}
                      fill="url(#valueGradient)"
                      isAnimationActive={false}
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
              <p className="mt-2 text-xs text-white/40">
                Shaded bands mark notable drawdown periods (see callout below). Contributed:{" "}
                {formatMoney(result.totalContributions)}.
              </p>
            </div>

            {/* Stats */}
            <div className="mt-6 grid grid-cols-2 gap-4">
              <StatCard label="Annualized return (CAGR)" value={`${result.annualizedReturnPercent.toFixed(1)}%`} />
              <StatCard
                label="Max drawdown"
                value={`${result.maxDrawdown.depthPercent.toFixed(1)}%`}
                sub={`${monthLabel(result.maxDrawdown.startMonth)} → ${monthLabel(result.maxDrawdown.troughMonth)}${
                  result.maxDrawdown.recoveryMonth ? `, recovered ${monthLabel(result.maxDrawdown.recoveryMonth)}` : ", not yet recovered in this window"
                }`}
              />
            </div>

            {/* What it would have felt like — skip degenerate 0%-depth entries (e.g. a known window that
                barely overlaps the selected start date and never actually dipped below the entry point). */}
            {result.notableDrawdowns.filter((dd) => dd.depthPercent < -0.5).length > 0 && (
              <div className="mt-6 rounded-2xl border border-white/10 bg-white/[0.03] p-6">
                <h2 className="text-sm font-semibold text-white/70">What it would&apos;ve felt like</h2>
                <div className="mt-4 flex flex-col gap-4">
                  {result.notableDrawdowns
                    .filter((dd) => dd.depthPercent < -0.5)
                    .map((dd) => (
                    <div key={dd.startMonth + dd.troughMonth} className="border-l-2 border-red-400/50 pl-4">
                      <p className="text-sm font-semibold text-white/85">
                        {monthLabel(dd.startMonth)} – {monthLabel(dd.troughMonth)}: down {Math.abs(dd.depthPercent).toFixed(1)}%
                      </p>
                      <p className="mt-1 text-sm text-white/60">
                        {dd.recoveryMonth
                          ? `It recovered by ${monthLabel(dd.recoveryMonth)}. Would you have held on, or sold at the bottom?`
                          : "This drawdown hadn't fully recovered by the end of the window — the hard, honest version of the picture."}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </>
        )}
      </div>
    </main>
  );
}

function StatCard({ label, value, sub }: { label: string; value: string; sub?: string }) {
  return (
    <div className="rounded-2xl border border-white/10 p-5">
      <p className="text-xs font-medium uppercase tracking-wide text-white/40">{label}</p>
      <p className="mt-2 text-2xl font-bold">{value}</p>
      {sub && <p className="mt-1 text-xs text-white/40">{sub}</p>}
    </div>
  );
}
