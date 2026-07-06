"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { getRecommendation, getIsPaid, setIsPaid } from "../../lib/store";
import { useAuth } from "../../lib/supabase/auth-context";
import { PortfolioRecommendation, PortfolioAllocation } from "../../lib/types";

const ALLOCATION_COLORS: Record<string, string> = {
  usEquities: "#6366f1",
  intlEquities: "#818cf8",
  bonds: "#22c55e",
  crypto: "#f59e0b",
  preciousMetals: "#eab308",
  cash: "#94a3b8",
};

const ALLOCATION_LABELS: Record<string, string> = {
  usEquities: "US Equities",
  intlEquities: "International Equities",
  bonds: "Bonds",
  crypto: "Crypto",
  preciousMetals: "Precious Metals",
  cash: "Cash & Equivalents",
};

function DonutChart({ allocation }: { allocation: PortfolioAllocation }) {
  const entries = Object.entries(allocation).filter(([, v]) => v > 0);
  let cumulative = 0;

  const size = 200;
  const center = size / 2;
  const radius = 75;
  const strokeWidth = 30;

  const segments = entries.map(([key, value]) => {
    const startAngle = (cumulative / 100) * 360;
    cumulative += value;
    const endAngle = (cumulative / 100) * 360;

    const startRad = ((startAngle - 90) * Math.PI) / 180;
    const endRad = ((endAngle - 90) * Math.PI) / 180;

    const x1 = center + radius * Math.cos(startRad);
    const y1 = center + radius * Math.sin(startRad);
    const x2 = center + radius * Math.cos(endRad);
    const y2 = center + radius * Math.sin(endRad);

    const largeArc = value > 50 ? 1 : 0;

    const pathD = [
      `M ${x1} ${y1}`,
      `A ${radius} ${radius} 0 ${largeArc} 1 ${x2} ${y2}`,
    ].join(" ");

    return {
      key,
      value,
      pathD,
      color: ALLOCATION_COLORS[key] || "#666",
    };
  });

  return (
    <svg viewBox={`0 0 ${size} ${size}`} className="w-48 h-48 mx-auto">
      {segments.map((seg) => (
        <path
          key={seg.key}
          d={seg.pathD}
          fill="none"
          stroke={seg.color}
          strokeWidth={strokeWidth}
          strokeLinecap="butt"
        />
      ))}
    </svg>
  );
}

export default function RecommendationPage() {
  const router = useRouter();
  const { isPro } = useAuth();
  const [recommendation, setRecommendation] = useState<PortfolioRecommendation | null>(null);
  const [isPaid, setIsPaidState] = useState(false);
  const [showPaywall, setShowPaywall] = useState(false);

  useEffect(() => {
    const rec = getRecommendation();
    if (!rec) {
      router.push("/quiz");
      return;
    }
    setRecommendation(rec);
    setIsPaidState(getIsPaid() || isPro);
  }, [router, isPro]);

  const handleUnlockBacktest = () => {
    if (isPaid) {
      router.push("/backtest");
    } else {
      setShowPaywall(true);
    }
  };

  const handleActivateTrial = () => {
    setIsPaid(true);
    setIsPaidState(true);
    setShowPaywall(false);
    router.push("/backtest");
  };

  if (!recommendation) return null;

  const { type, allocation, illustrativeHoldings, phasingGuidance, rationale } = recommendation;
  const allocationEntries = Object.entries(allocation)
    .filter(([, v]) => v > 0)
    .sort(([, a], [, b]) => b - a);

  return (
    <div className="page-enter min-h-screen">
      <div className="mx-auto max-w-4xl px-4 py-12">
        {/* Header */}
        <div className="text-center mb-12">
          <span className="text-4xl mb-3 block">{type.emoji}</span>
          <p className="text-sm text-gray-400 font-mono tracking-widest mb-1">{type.code}</p>
          <h1 className="text-3xl sm:text-4xl font-bold mb-2">
            Your portfolio as{" "}
            <span className="bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">
              {type.name}
            </span>
          </h1>
          <p className="text-gray-400">A rules-based, illustrative allocation built from your type and life inputs.</p>
        </div>

        {/* Disclaimer banner */}
        <div className="rounded-xl bg-amber-950/30 border border-amber-800/30 px-4 py-3 mb-8">
          <p className="text-xs text-amber-200/70">
            This is an illustrative, educational portfolio suggestion — not individualized
            investment advice. Mirror is not a registered investment adviser. Investors with
            your profile often consider allocations like this, but you should evaluate this
            independently and consult a licensed advisor before making investment decisions.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Allocation chart */}
          <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6">
            <h2 className="text-lg font-semibold mb-6">Target allocation</h2>
            <DonutChart allocation={allocation} />
            <div className="space-y-3 mt-6">
              {allocationEntries.map(([key, value]) => (
                <div key={key} className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div
                      className="w-3 h-3 rounded-full"
                      style={{ backgroundColor: ALLOCATION_COLORS[key] }}
                    />
                    <span className="text-sm text-gray-300">{ALLOCATION_LABELS[key]}</span>
                  </div>
                  <span className="text-sm font-medium">{value}%</span>
                </div>
              ))}
            </div>
          </div>

          {/* Holdings */}
          <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6">
            <h2 className="text-lg font-semibold mb-6">Illustrative holdings</h2>
            <div className="space-y-4">
              {illustrativeHoldings.map((h, i) => (
                <div
                  key={i}
                  className="rounded-xl bg-[var(--background)] border border-[var(--border)] p-4"
                >
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-sm font-medium text-gray-300">{h.category}</span>
                    {h.ticker && (
                      <span className="text-xs font-mono text-indigo-400 bg-indigo-500/10 px-2 py-0.5 rounded">
                        {h.ticker}
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-gray-500">{h.description}</p>
                </div>
              ))}
            </div>
            <p className="text-xs text-gray-600 mt-4">
              These are illustrative examples, not specific ticker recommendations. Many
              equivalent products exist in each category.
            </p>
          </div>
        </div>

        {/* Rationale */}
        <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 mt-8">
          <h2 className="text-lg font-semibold mb-3">Why this allocation?</h2>
          <div
            className="text-sm text-gray-300 leading-relaxed prose prose-invert prose-sm max-w-none"
            dangerouslySetInnerHTML={{
              __html: rationale.replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>"),
            }}
          />
        </div>

        {/* Phasing guidance */}
        <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 mt-8">
          <h2 className="text-lg font-semibold mb-3">Phasing guidance</h2>
          <p className="text-sm text-gray-300 leading-relaxed">{phasingGuidance}</p>
        </div>

        {/* Backtest CTA */}
        <div className="rounded-2xl border border-indigo-500/30 bg-gradient-to-br from-indigo-950/30 to-purple-950/30 p-8 mt-8 text-center">
          <h2 className="text-2xl font-bold mb-3">See how this would have performed</h2>
          <p className="text-gray-400 mb-6 max-w-md mx-auto">
            Backtest this portfolio against real market history. See the returns, the
            drawdowns, and what it would have felt like to hold through a crisis.
          </p>
          <button
            onClick={handleUnlockBacktest}
            className="inline-flex items-center justify-center px-8 py-4 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-semibold hover:from-indigo-500 hover:to-purple-500 transition-all shadow-lg shadow-indigo-500/25"
          >
            {isPaid ? "Run backtest" : "Unlock backtesting"}
            <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
            </svg>
          </button>
          {!isPaid && (
            <p className="text-xs text-gray-500 mt-3">Part of Mirror Pro</p>
          )}
        </div>

        {/* Paywall modal */}
        {showPaywall && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4">
            <div className="bg-[var(--surface)] border border-[var(--border)] rounded-2xl p-8 max-w-md w-full">
              <h3 className="text-2xl font-bold mb-2">Unlock Mirror Pro</h3>
              <p className="text-gray-400 mb-6">
                Full backtesting, deeper analytics, and rebalancing suggestions.
              </p>
              <div className="rounded-xl bg-[var(--background)] border border-[var(--border)] p-4 mb-6">
                <div className="flex items-baseline justify-between">
                  <span className="text-2xl font-bold">$9</span>
                  <span className="text-gray-400 text-sm">/month</span>
                </div>
                <ul className="mt-4 space-y-2 text-sm text-gray-300">
                  <li className="flex items-center gap-2">
                    <span className="text-indigo-400">&#10003;</span>
                    Historical backtesting with drawdown analysis
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-indigo-400">&#10003;</span>
                    Portfolio analytics and comparison tools
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-indigo-400">&#10003;</span>
                    Periodic rebalancing suggestions
                  </li>
                </ul>
              </div>
              <button
                onClick={handleActivateTrial}
                className="w-full py-3 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-semibold hover:from-indigo-500 hover:to-purple-500 transition-all"
              >
                Start free trial (demo)
              </button>
              <button
                onClick={() => setShowPaywall(false)}
                className="w-full py-2 mt-3 text-sm text-gray-400 hover:text-white transition-colors"
              >
                Maybe later
              </button>
              <p className="text-xs text-gray-600 mt-4 text-center">
                This is a demo paywall. No payment is actually processed.
              </p>
            </div>
          </div>
        )}

        {/* Bottom disclaimer */}
        <div className="mt-8 rounded-xl bg-[var(--surface)] border border-[var(--border)] p-4">
          <p className="text-xs text-gray-500 leading-relaxed">
            This portfolio suggestion is generated by a deterministic rules engine based on
            your Financial Personality Type and personal inputs. The same type and inputs always
            produce the same output. This is educational content — not a recommendation to buy,
            sell, or hold any specific security. Past performance does not guarantee future
            results.{" "}
            <Link href="/methodology" className="text-indigo-400 hover:underline">
              Read the full methodology
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
