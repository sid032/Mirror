"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import {
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  Area,
  AreaChart,
  ReferenceLine,
} from "recharts";
import { getRecommendation, getIsPaid } from "../../lib/store";
import { runBacktest, getAvailableStartDates } from "../../lib/backtest-engine";
import { PortfolioRecommendation, BacktestResult } from "../../lib/types";

function formatCurrency(value: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(value);
}

function formatPercent(value: number): string {
  return `${(value * 100).toFixed(1)}%`;
}

function formatDate(dateStr: string): string {
  const [year, month] = dateStr.split("-");
  const months = [
    "Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec",
  ];
  return `${months[parseInt(month) - 1]} ${year}`;
}

interface ChartTooltipProps {
  active?: boolean;
  payload?: Array<{ value: number; name: string; color: string }>;
  label?: string;
}

function CustomTooltip({ active, payload, label }: ChartTooltipProps) {
  if (!active || !payload) return null;
  return (
    <div className="bg-[var(--surface)] border border-[var(--border)] rounded-lg px-3 py-2 shadow-xl">
      <p className="text-xs text-gray-400 mb-1">{label ? formatDate(label) : ""}</p>
      {payload.map((entry, i) => (
        <p key={i} className="text-sm font-medium" style={{ color: entry.color }}>
          {entry.name}: {formatCurrency(entry.value)}
        </p>
      ))}
    </div>
  );
}

export default function BacktestPage() {
  const router = useRouter();
  const [recommendation, setRecommendation] = useState<PortfolioRecommendation | null>(null);
  const [result, setResult] = useState<BacktestResult | null>(null);
  const [startDate, setStartDate] = useState("2015-01");
  const [initialAmount, setInitialAmount] = useState(10000);
  const [monthlyContribution, setMonthlyContribution] = useState(0);
  const [hasRun, setHasRun] = useState(false);

  const availableDates = getAvailableStartDates();

  useEffect(() => {
    const isPaid = getIsPaid();
    if (!isPaid) {
      router.push("/recommendation");
      return;
    }
    const rec = getRecommendation();
    if (!rec) {
      router.push("/quiz");
      return;
    }
    setRecommendation(rec);
  }, [router]);

  const handleRunBacktest = () => {
    if (!recommendation) return;
    const r = runBacktest(recommendation.allocation, startDate, initialAmount, monthlyContribution);
    setResult(r);
    setHasRun(true);
  };

  if (!recommendation) return null;

  const chartData = result
    ? result.dates.map((date, i) => ({
        date,
        portfolio: result.portfolioValues[i],
        benchmark: result.benchmarkValues[i],
      }))
    : [];

  // Thin out chart data for performance if > 120 points
  const displayData =
    chartData.length > 120
      ? chartData.filter((_, i) => i % Math.ceil(chartData.length / 120) === 0 || i === chartData.length - 1)
      : chartData;

  return (
    <div className="page-enter min-h-screen">
      <div className="mx-auto max-w-5xl px-4 py-12">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">Backtest your portfolio</h1>
          <p className="text-gray-400">
            See how your recommended allocation ({recommendation.type.name}) would have
            performed historically.
          </p>
        </div>

        {/* Disclaimer */}
        <div className="rounded-xl bg-amber-950/30 border border-amber-800/30 px-4 py-3 mb-8">
          <p className="text-xs text-amber-200/70">
            <strong>Important:</strong> Backtested/simulated performance does not represent
            actual investment results. It has inherent limitations including survivorship bias,
            hindsight bias in asset selection, and data-availability gaps (particularly for
            crypto assets with short histories). Past performance does not guarantee future
            results.
          </p>
        </div>

        {/* Controls */}
        <div className="grid sm:grid-cols-3 gap-4 mb-8">
          <div>
            <label className="text-sm text-gray-400 block mb-1.5">Start date</label>
            <select
              value={startDate}
              onChange={(e) => setStartDate(e.target.value)}
              className="w-full bg-[var(--surface)] border border-[var(--border)] rounded-xl px-4 py-3 focus:outline-none focus:border-indigo-500 transition-colors"
            >
              {availableDates.map((d) => (
                <option key={d.value} value={d.value}>
                  {d.label}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="text-sm text-gray-400 block mb-1.5">Initial investment</label>
            <div className="relative">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500">$</span>
              <input
                type="number"
                min={1000}
                step={1000}
                value={initialAmount}
                onChange={(e) => setInitialAmount(parseInt(e.target.value) || 10000)}
                className="w-full bg-[var(--surface)] border border-[var(--border)] rounded-xl pl-7 pr-4 py-3 focus:outline-none focus:border-indigo-500 transition-colors"
              />
            </div>
          </div>
          <div>
            <label className="text-sm text-gray-400 block mb-1.5">Monthly contribution</label>
            <div className="relative">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500">$</span>
              <input
                type="number"
                min={0}
                step={100}
                value={monthlyContribution}
                onChange={(e) => setMonthlyContribution(parseInt(e.target.value) || 0)}
                className="w-full bg-[var(--surface)] border border-[var(--border)] rounded-xl pl-7 pr-4 py-3 focus:outline-none focus:border-indigo-500 transition-colors"
              />
            </div>
          </div>
        </div>

        <button
          onClick={handleRunBacktest}
          className="w-full sm:w-auto px-8 py-3 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-semibold hover:from-indigo-500 hover:to-purple-500 transition-all shadow-lg shadow-indigo-500/25 mb-12"
        >
          Run backtest
        </button>

        {/* Results */}
        {hasRun && result && (
          <div className="space-y-8">
            {/* Summary stats */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              <StatCard
                label="Final value"
                value={formatCurrency(result.finalValue)}
                subtext={`from ${formatCurrency(result.initialInvestment)}`}
              />
              <StatCard
                label="Total return"
                value={formatPercent(result.totalReturn)}
                positive={result.totalReturn > 0}
              />
              <StatCard
                label="Annualized return"
                value={formatPercent(result.annualizedReturn)}
                positive={result.annualizedReturn > 0}
              />
              <StatCard
                label="Max drawdown"
                value={formatPercent(result.maxDrawdown)}
                positive={false}
                subtext={`${formatDate(result.maxDrawdownPeriod.start)} — ${formatDate(result.maxDrawdownPeriod.end)}`}
              />
            </div>

            {/* Chart */}
            <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6">
              <h2 className="text-lg font-semibold mb-6">Portfolio value over time</h2>
              <div className="h-[400px]">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={displayData}>
                    <defs>
                      <linearGradient id="portfolioGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#6366f1" stopOpacity={0.3} />
                        <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <XAxis
                      dataKey="date"
                      tickFormatter={(d) => d.split("-")[0]}
                      stroke="#555"
                      tick={{ fontSize: 11 }}
                      interval="preserveStartEnd"
                    />
                    <YAxis
                      tickFormatter={(v) => `$${(v / 1000).toFixed(0)}k`}
                      stroke="#555"
                      tick={{ fontSize: 11 }}
                      width={60}
                    />
                    <Tooltip content={<CustomTooltip />} />
                    {/* Drawdown event markers */}
                    {result.drawdownEvents.map((event) => (
                      <ReferenceLine
                        key={event.name}
                        x={event.startDate}
                        stroke="#ef4444"
                        strokeDasharray="3 3"
                        strokeOpacity={0.5}
                        label={{
                          value: event.name,
                          position: "insideTopRight",
                          fill: "#ef4444",
                          fontSize: 10,
                        }}
                      />
                    ))}
                    <Area
                      type="monotone"
                      dataKey="portfolio"
                      stroke="#6366f1"
                      strokeWidth={2}
                      fill="url(#portfolioGrad)"
                      name="Your Portfolio"
                    />
                    <Line
                      type="monotone"
                      dataKey="benchmark"
                      stroke="#4b5563"
                      strokeWidth={1.5}
                      strokeDasharray="5 5"
                      dot={false}
                      name="60/40 Benchmark"
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
              <div className="flex items-center gap-6 mt-4 text-xs">
                <div className="flex items-center gap-2">
                  <div className="w-4 h-0.5 bg-indigo-500" />
                  <span className="text-gray-400">Your portfolio</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-4 h-0.5 bg-gray-500 border-dashed border-t" />
                  <span className="text-gray-400">60/40 benchmark</span>
                </div>
              </div>
            </div>

            {/* Drawdown events */}
            {result.drawdownEvents.length > 0 && (
              <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6">
                <h2 className="text-lg font-semibold mb-2">
                  What it would have felt like
                </h2>
                <p className="text-sm text-gray-400 mb-6">
                  Major market events during your backtest period and how your portfolio
                  would have been affected.
                </p>
                <div className="space-y-4">
                  {result.drawdownEvents.map((event) => (
                    <div
                      key={event.name}
                      className="rounded-xl bg-[var(--background)] border border-[var(--border)] p-4"
                    >
                      <div className="flex items-center justify-between mb-1">
                        <span className="font-medium text-sm">{event.name}</span>
                        <span className="text-red-400 text-sm font-medium">
                          -{formatPercent(event.drawdown)}
                        </span>
                      </div>
                      <p className="text-xs text-gray-500">
                        {formatDate(event.startDate)} — {formatDate(event.endDate)}
                      </p>
                      <div className="mt-2 h-1.5 rounded-full bg-[var(--surface)]">
                        <div
                          className="h-full rounded-full bg-red-500/60"
                          style={{ width: `${Math.min(100, event.drawdown * 100 * 3)}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
                <p className="text-xs text-gray-500 mt-4 leading-relaxed">
                  These drawdowns are part of the story, not a bug in the plan. A portfolio
                  built around your investor identity is designed to help you hold through
                  periods like these — because you understood why you were in it before the
                  drop happened.
                </p>
              </div>
            )}

            {/* Actions */}
            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                href={`/results/${recommendation.type.code}`}
                className="flex-1 text-center px-6 py-3 rounded-xl border border-[var(--border)] text-gray-300 hover:bg-[var(--surface)] transition-colors"
              >
                &larr; Back to my type
              </Link>
              <Link
                href="/recommendation"
                className="flex-1 text-center px-6 py-3 rounded-xl border border-[var(--border)] text-gray-300 hover:bg-[var(--surface)] transition-colors"
              >
                View recommendation
              </Link>
            </div>
          </div>
        )}

        {/* Bottom disclaimer */}
        <div className="mt-12 rounded-xl bg-[var(--surface)] border border-[var(--border)] p-4">
          <p className="text-xs text-gray-500 leading-relaxed">
            <strong className="text-gray-400">Backtest disclaimer:</strong> Backtested
            performance is hypothetical and does not represent actual investment results.
            The simulation uses historical return data for representative asset classes and
            does not account for trading costs, taxes, fund expense ratios, or the impact
            of actual trading. Crypto assets have significantly shorter histories than
            traditional assets — results for portfolios including crypto are constrained by
            data availability. This is an educational tool, not investment advice.
          </p>
        </div>
      </div>
    </div>
  );
}

function StatCard({
  label,
  value,
  positive,
  subtext,
}: {
  label: string;
  value: string;
  positive?: boolean;
  subtext?: string;
}) {
  return (
    <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-4">
      <p className="text-xs text-gray-400 mb-1">{label}</p>
      <p
        className={`text-xl font-bold ${
          positive === true
            ? "text-emerald-400"
            : positive === false
            ? "text-red-400"
            : "text-white"
        }`}
      >
        {value}
      </p>
      {subtext && <p className="text-xs text-gray-500 mt-1">{subtext}</p>}
    </div>
  );
}
