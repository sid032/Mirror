"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from "recharts";
import { PERSONALITY_TYPES } from "@/lib/personality/types";
import { quizSession } from "@/lib/client/session";
import type { Recommendation, AssetClass } from "@/lib/recommendation/engine";
import { ComplianceNotice } from "@/components/ComplianceNotice";

const ASSET_LABELS: Record<AssetClass, string> = {
  stocks: "Stocks / equities",
  bonds: "Bonds",
  crypto: "Crypto",
  metals: "Metals",
};

const ASSET_COLORS: Record<AssetClass, string> = {
  stocks: "#F0954E",
  bonds: "#3B7A8C",
  crypto: "#D14A2A",
  metals: "#8a8a8a",
};

export default function RecommendationPage() {
  const router = useRouter();
  const [rec, setRec] = useState<Recommendation | null | undefined>(undefined);

  useEffect(() => {
    const stored = quizSession.getRecommendation();
    // eslint-disable-next-line react-hooks/set-state-in-effect -- client-only storage read, must happen post-mount, not during render.
    setRec(stored);
  }, []);

  useEffect(() => {
    if (rec === null) router.replace("/inputs");
  }, [rec, router]);

  if (rec === undefined) {
    return (
      <main className="flex min-h-screen items-center justify-center">
        <p className="text-sm text-white/40">Loading…</p>
      </main>
    );
  }
  if (!rec) return null;

  const type = PERSONALITY_TYPES[rec.type];
  const chartData = (Object.entries(rec.allocation) as [AssetClass, number][])
    .filter(([, pct]) => pct > 0)
    .map(([cls, pct]) => ({ name: ASSET_LABELS[cls], value: pct, cls }));

  return (
    <main className="flex min-h-screen flex-col items-center px-6 py-10">
      <div className="w-full max-w-lg">
        <p className="text-xs font-medium uppercase tracking-[0.16em] text-white/40">Your plan</p>
        <h1 className="mt-2 text-3xl font-bold tracking-tight">
          A starting point for a <span style={{ color: type.accentColor }}>{type.name}</span>
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-white/60">
          {rec.timeHorizon.years}-year horizon · {rec.horizonOverrideApplied ? "adjusted for that timeline" : "matches your type's base band"}
        </p>

        <div className="mt-4">
          <ComplianceNotice />
        </div>

        {/* Allocation chart */}
        <div className="mt-8 rounded-2xl border border-white/10 p-6">
          <h2 className="text-sm font-semibold text-white/70">Target allocation</h2>
          <div className="mt-2 h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={chartData}
                  dataKey="value"
                  nameKey="name"
                  innerRadius="55%"
                  outerRadius="85%"
                  paddingAngle={2}
                  strokeWidth={0}
                  isAnimationActive={false}
                >
                  {chartData.map((d) => (
                    <Cell key={d.cls} fill={ASSET_COLORS[d.cls]} />
                  ))}
                </Pie>
                <Tooltip
                  formatter={(value, name) => [`${value}%`, name]}
                  contentStyle={{ background: "#171717", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 8 }}
                  labelStyle={{ color: "#fff" }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="mt-2 grid grid-cols-2 gap-2.5">
            {chartData.map((d) => (
              <div key={d.cls} className="flex items-center gap-2 text-sm">
                <span className="h-2.5 w-2.5 rounded-full" style={{ background: ASSET_COLORS[d.cls] }} />
                <span className="text-white/70">{d.name}</span>
                <span className="ml-auto font-semibold text-white">{d.value}%</span>
              </div>
            ))}
          </div>
        </div>

        {/* Rationale */}
        <div className="mt-6 rounded-2xl border border-white/10 bg-white/[0.03] p-6">
          <h2 className="text-sm font-semibold text-white/70">Why this plan</h2>
          <p className="mt-3 text-[15px] leading-relaxed text-white/80">{rec.rationale}</p>
        </div>

        {/* Holdings */}
        <div className="mt-6 rounded-2xl border border-white/10 p-6">
          <h2 className="text-sm font-semibold text-white/70">Illustrative holdings</h2>
          <p className="mt-1 text-xs text-white/40">
            Generic examples, not specific ticker recommendations — a starting shape, not instructions.
          </p>
          <div className="mt-4 flex flex-col gap-4">
            {rec.holdingExamples
              .filter((h) => rec.allocation[h.assetClass] > 0)
              .map((h) => (
                <div key={h.assetClass} className="border-l-2 pl-4" style={{ borderColor: ASSET_COLORS[h.assetClass] }}>
                  <p className="text-xs font-semibold uppercase tracking-wide text-white/50">
                    {ASSET_LABELS[h.assetClass]}
                  </p>
                  <p className="mt-1 text-sm text-white/80">{h.default}</p>
                  {h.valuesScreened && h.default !== h.valuesScreened && (
                    <p className="mt-1 text-xs text-white/40">Values-screened swap-in: {h.valuesScreened}</p>
                  )}
                  {h.valuesScreened && h.default === h.valuesScreened && h.standard && (
                    <p className="mt-1 text-xs text-white/40">Standard alternative: {h.standard}</p>
                  )}
                </div>
              ))}
          </div>
        </div>

        {/* Phasing */}
        <div className="mt-6 rounded-2xl border border-white/10 p-6">
          <h2 className="text-sm font-semibold text-white/70">
            {rec.phasing.strategy === "lump_sum" ? "Deploy it all at once" : `Split it over ${rec.phasing.months} months`}
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-white/70">{rec.phasing.description}</p>
        </div>

        <div className="mt-10 flex flex-col gap-3">
          <Link
            href="/backtest"
            className="rounded-full bg-white px-6 py-4 text-center text-base font-semibold text-neutral-900 transition hover:bg-white/90"
          >
            See how this would&apos;ve performed →
          </Link>
          <p className="text-center text-xs text-white/40">Backtesting is a paid feature — see it unlock in one tap.</p>
        </div>
      </div>
    </main>
  );
}
