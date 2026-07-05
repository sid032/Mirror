"use client";

import Link from "next/link";
import { personalityTypes } from "../../lib/personality-types";
import { FinancialPersonalityCode } from "../../lib/types";

const spectrumLabels: Record<string, [string, string]> = {
  G: ["Guarded", "Risk"],
  B: ["Bold", "Risk"],
  E: ["Earned", "Origin"],
  P: ["Passive", "Origin"],
  I: ["Independent", "Decision"],
  C: ["Consensus", "Decision"],
  R: ["Returns", "Values"],
  V: ["Values", "Values"],
};

function getSpectrumBadges(code: string) {
  return code.split("").map((letter) => {
    const [label] = spectrumLabels[letter] || [letter, ""];
    return { letter, label };
  });
}

const groupLabels = [
  {
    title: "Guarded × Earned",
    subtitle: "Built it yourself, protecting it carefully",
    codes: ["GEIR", "GEIV", "GECR", "GECV"] as FinancialPersonalityCode[],
  },
  {
    title: "Guarded × Passive",
    subtitle: "Received it, preserving it thoughtfully",
    codes: ["GPIR", "GPIV", "GPCR", "GPCV"] as FinancialPersonalityCode[],
  },
  {
    title: "Bold × Earned",
    subtitle: "Built it yourself, deploying it aggressively",
    codes: ["BEIR", "BEIV", "BECR", "BECV"] as FinancialPersonalityCode[],
  },
  {
    title: "Bold × Passive",
    subtitle: "Received it, growing it ambitiously",
    codes: ["BPIR", "BPIV", "BPCR", "BPCV"] as FinancialPersonalityCode[],
  },
];

export default function TypesPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-12">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold mb-4">The 16 Financial Personality Types</h1>
        <p className="text-gray-400 max-w-2xl mx-auto">
          Four spectrums — Risk Temperament, Origin of Capital, Decision Style, and Values
          Orientation — combine to produce 16 distinct investor archetypes. Find yours.
        </p>
      </div>

      {/* Spectrum legend */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
        {[
          { label: "Risk Temperament", poles: "G (Guarded) — B (Bold)" },
          { label: "Origin of Capital", poles: "E (Earned) — P (Passive)" },
          { label: "Decision Style", poles: "I (Independent) — C (Consensus)" },
          { label: "Values Orientation", poles: "R (Returns) — V (Values)" },
        ].map((s) => (
          <div
            key={s.label}
            className="rounded-lg border border-[var(--border)] bg-[var(--card)] p-3 text-center"
          >
            <p className="text-xs text-gray-500 mb-1">{s.label}</p>
            <p className="text-sm font-medium font-mono">{s.poles}</p>
          </div>
        ))}
      </div>

      {/* Groups */}
      {groupLabels.map((group) => (
        <div key={group.title} className="mb-12">
          <div className="mb-4">
            <h2 className="text-xl font-semibold">{group.title}</h2>
            <p className="text-sm text-gray-500">{group.subtitle}</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {group.codes.map((code) => {
              const type = personalityTypes[code];
              return (
                <Link
                  key={code}
                  href={`/results/${code}`}
                  className="group rounded-xl border border-[var(--border)] bg-[var(--card)] p-5 hover:border-indigo-500/50 transition-all hover:shadow-lg hover:shadow-indigo-500/5"
                >
                  <div className="flex items-start justify-between mb-3">
                    <span className="text-3xl">{type.emoji}</span>
                    <span className="text-xs font-mono text-gray-500 bg-gray-800 px-2 py-0.5 rounded">
                      {code}
                    </span>
                  </div>
                  <h3 className="text-lg font-semibold mb-1 group-hover:text-indigo-400 transition-colors">
                    {type.name}
                  </h3>
                  <p className="text-sm text-gray-400 italic mb-3">&ldquo;{type.tagline}&rdquo;</p>
                  <div className="flex flex-wrap gap-1.5 mb-3">
                    {getSpectrumBadges(code).map((badge, i) => (
                      <span
                        key={i}
                        className="text-[10px] px-1.5 py-0.5 rounded bg-gray-800 text-gray-400 font-medium"
                      >
                        {badge.label}
                      </span>
                    ))}
                  </div>
                  <p className="text-xs text-gray-500 line-clamp-3">{type.assetEmphasis}</p>
                </Link>
              );
            })}
          </div>
        </div>
      ))}

      {/* CTA */}
      <div className="text-center mt-16 mb-8">
        <h2 className="text-2xl font-bold mb-3">Which one are you?</h2>
        <p className="text-gray-400 mb-6">
          Take the 5-8 minute assessment to discover your Financial Personality Type.
        </p>
        <Link
          href="/quiz"
          className="inline-flex items-center gap-2 rounded-full bg-indigo-600 hover:bg-indigo-500 px-8 py-3 text-white font-medium transition-colors"
        >
          Take the Assessment
        </Link>
      </div>
    </div>
  );
}
