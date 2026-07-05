"use client";

import { useParams, useRouter } from "next/navigation";
import { useEffect, useState, useRef } from "react";
import Link from "next/link";
import { getPersonalityType } from "../../../lib/personality-types";
import { getSpectrumScores } from "../../../lib/store";
import { FinancialPersonalityCode } from "../../../lib/types";

export default function ResultsPage() {
  const params = useParams();
  const router = useRouter();
  const typeCode = (params.type as string).toUpperCase() as FinancialPersonalityCode;
  const type = getPersonalityType(typeCode);
  const [scores, setScores] = useState<{
    risk: number;
    origin: number;
    decision: number;
    values: number;
  } | null>(null);
  const [showCopied, setShowCopied] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const s = getSpectrumScores();
    setScores(s);
  }, []);

  if (!type) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <p className="text-xl text-gray-400">Unknown personality type: {typeCode}</p>
          <Link href="/quiz" className="mt-4 text-indigo-400 hover:underline inline-block">
            Take the quiz
          </Link>
        </div>
      </div>
    );
  }

  const spectrumData = [
    {
      label: "Risk Temperament",
      poleA: "Guarded",
      poleB: "Bold",
      value: scores?.risk ?? (typeCode[0] === "G" ? 0.3 : 0.7),
      letter: typeCode[0],
      color: "from-blue-400 to-blue-600",
    },
    {
      label: "Origin of Capital",
      poleA: "Earned",
      poleB: "Passive",
      value: scores?.origin ?? (typeCode[1] === "E" ? 0.3 : 0.7),
      letter: typeCode[1],
      color: "from-amber-400 to-orange-500",
    },
    {
      label: "Decision Style",
      poleA: "Independent",
      poleB: "Consensus",
      value: scores?.decision ?? (typeCode[2] === "I" ? 0.3 : 0.7),
      letter: typeCode[2],
      color: "from-emerald-400 to-teal-500",
    },
    {
      label: "Values Orientation",
      poleA: "Returns",
      poleB: "Values",
      value: scores?.values ?? (typeCode[3] === "R" ? 0.3 : 0.7),
      letter: typeCode[3],
      color: "from-purple-400 to-pink-500",
    },
  ];

  const shareUrl = typeof window !== "undefined" ? window.location.href : "";

  const handleShare = async () => {
    const shareText = `I'm ${type.name} (${typeCode}) — "${type.tagline}" Discover your Financial Personality Type on Mirror:`;
    if (navigator.share) {
      try {
        await navigator.share({ title: `Mirror: ${type.name}`, text: shareText, url: shareUrl });
      } catch {
        // user cancelled
      }
    } else {
      await navigator.clipboard.writeText(`${shareText} ${shareUrl}`);
      setShowCopied(true);
      setTimeout(() => setShowCopied(false), 2000);
    }
  };

  return (
    <div className="page-enter min-h-screen">
      <div className="mx-auto max-w-3xl px-4 py-12">
        {/* Result card */}
        <div
          ref={cardRef}
          className={`rounded-3xl bg-gradient-to-br ${type.color} p-[2px] mb-8`}
        >
          <div className="rounded-[22px] bg-[var(--background)] p-8 sm:p-12">
            <div className="text-center mb-8">
              <span className="text-5xl mb-4 block">{type.emoji}</span>
              <p className="text-sm text-gray-400 font-mono tracking-widest mb-2">
                {typeCode}
              </p>
              <h1 className="text-4xl sm:text-5xl font-bold mb-3">{type.name}</h1>
              <p className="text-lg text-gray-300 italic">&ldquo;{type.tagline}&rdquo;</p>
            </div>

            {/* Spectrum bars */}
            <div className="space-y-5 mb-10">
              {spectrumData.map((s) => (
                <div key={s.label}>
                  <div className="flex items-center justify-between text-sm mb-1.5">
                    <span className="text-gray-400">{s.poleA}</span>
                    <span className="text-xs text-gray-500">{s.label}</span>
                    <span className="text-gray-400">{s.poleB}</span>
                  </div>
                  <div className="relative h-3 rounded-full bg-[var(--surface)]">
                    <div
                      className={`spectrum-fill absolute left-0 top-0 h-full rounded-full bg-gradient-to-r ${s.color}`}
                      style={{ width: `${Math.max(8, s.value * 100)}%` }}
                    />
                    <div
                      className="absolute top-1/2 -translate-y-1/2 w-4 h-4 rounded-full bg-white border-2 border-gray-300 shadow-lg transition-all duration-1000"
                      style={{ left: `calc(${s.value * 100}% - 8px)` }}
                    />
                  </div>
                </div>
              ))}
            </div>

            {/* Profile */}
            <div className="mb-8">
              <h2 className="text-lg font-semibold mb-3">Your profile</h2>
              <p className="text-gray-300 leading-relaxed">{type.profile}</p>
            </div>

            {/* Strengths & Blind Spots */}
            <div className="grid sm:grid-cols-2 gap-6 mb-8">
              <div>
                <h3 className="text-sm font-semibold text-emerald-400 mb-3">Strengths</h3>
                <ul className="space-y-2">
                  {type.strengths.map((s, i) => (
                    <li key={i} className="text-sm text-gray-300 flex items-start gap-2">
                      <span className="text-emerald-500 mt-0.5 shrink-0">+</span>
                      {s}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h3 className="text-sm font-semibold text-amber-400 mb-3">Blind spots</h3>
                <ul className="space-y-2">
                  {type.blindSpots.map((s, i) => (
                    <li key={i} className="text-sm text-gray-300 flex items-start gap-2">
                      <span className="text-amber-500 mt-0.5 shrink-0">!</span>
                      {s}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Asset emphasis */}
            <div className="rounded-xl bg-[var(--surface)] p-4 mb-6">
              <p className="text-xs text-gray-500 mb-1">Typical asset emphasis for your type</p>
              <p className="text-sm text-gray-300">{type.assetEmphasis}</p>
            </div>

            {/* Share buttons */}
            <div className="flex flex-col sm:flex-row gap-3">
              <button
                onClick={handleShare}
                className="flex-1 inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl border border-[var(--border)] text-gray-300 hover:bg-[var(--surface)] transition-colors"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z"
                  />
                </svg>
                {showCopied ? "Copied!" : "Share your type"}
              </button>
            </div>
          </div>
        </div>

        {/* CTA: Next step */}
        <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-8 text-center">
          <h2 className="text-2xl font-bold mb-3">Ready to see your portfolio?</h2>
          <p className="text-gray-400 mb-6 max-w-md mx-auto">
            Answer a few questions about your life situation and goals, and Mirror will
            generate an illustrative portfolio recommendation for your type.
          </p>
          <button
            onClick={() => router.push("/profile")}
            className="inline-flex items-center justify-center px-8 py-4 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-semibold hover:from-indigo-500 hover:to-purple-500 transition-all shadow-lg shadow-indigo-500/25"
          >
            Build my portfolio
            <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
            </svg>
          </button>
          <p className="text-xs text-gray-500 mt-4">
            Your answers are used only to generate your recommendation and are not shared.
          </p>
        </div>

        {/* Disclaimer */}
        <div className="mt-8 rounded-xl bg-[var(--surface)] border border-[var(--border)] p-4">
          <p className="text-xs text-gray-500 leading-relaxed">
            <strong className="text-gray-400">Methodology note:</strong> This assessment is a
            synthesis of established behavioral-finance research (Grable & Lytton,
            Barnewall, Bailard/Biehl/Kaiser) packaged into a 16-type format for
            accessibility. The 16-type packaging itself has not been independently validated
            as a single psychometric instrument. The Values Orientation spectrum is Mirror&apos;s
            own addition, not derived from a single peer-reviewed scale.{" "}
            <Link href="/methodology" className="text-indigo-400 hover:underline">
              Read the full methodology
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
