"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { PERSONALITY_TYPES } from "@/lib/personality/types";
import { quizSession, type StoredQuizResult } from "@/lib/client/session";
import { encodeSharedResult } from "@/lib/client/shareEncoding";
import { ResultCard } from "@/components/ResultCard";
import { ShareableCard } from "@/components/ShareableCard";
import { SpectrumBar } from "@/components/SpectrumBar";
import { FAMILIES } from "@/lib/personality/types";

export default function ResultPage() {
  const router = useRouter();
  const [result, setResult] = useState<StoredQuizResult | null | undefined>(undefined);

  // Reads sessionStorage after mount, deliberately — this page is statically
  // prerendered (no server-side session data exists), so the very first
  // client render must match that static HTML before we can safely read
  // client-only storage and swap in the real result.
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- client-only storage read, must happen post-mount, not during render.
    setResult(quizSession.getResult());
  }, []);

  useEffect(() => {
    if (result === null) router.replace("/quiz");
  }, [result, router]);

  if (result === undefined) {
    return <LoadingShell />;
  }
  if (!result) return null;

  const type = PERSONALITY_TYPES[result.code];
  const shareParam = encodeSharedResult(result.code, result.scores);
  const typeUrl = typeof window !== "undefined" ? `${window.location.origin}/type/${type.code.toLowerCase()}` : "";

  return (
    <main className="flex min-h-screen flex-col items-center px-6 py-10">
      <div className="flex w-full max-w-lg flex-col items-center">
        <p className="text-xs font-medium uppercase tracking-[0.16em] text-white/40">Your Mirror type</p>
        <h1 className="mt-2 text-center text-3xl font-bold tracking-tight">{type.name}</h1>
        <p className="mt-1 text-center text-sm text-white/50">{FAMILIES[type.family].builtFrom}</p>

        <div className="mt-8 w-full">
          <ShareableCard
            fileName={`mirror-${type.code.toLowerCase()}`}
            shareTitle={`I'm ${type.name} on Mirror`}
            shareText={`${type.tagline} What's your Mirror type?`}
            shareUrl={typeUrl}
          >
            <ResultCard type={type} scores={result.scores} />
          </ShareableCard>
        </div>

        <div className="mt-10 w-full rounded-2xl border border-white/10 p-6">
          <h2 className="text-sm font-semibold text-white/70">Where you land on each spectrum</h2>
          <div className="mt-4">
            <SpectrumBar scores={result.scores} accentColor={type.accentColor} />
          </div>
        </div>

        <div className="mt-6 grid w-full gap-4 sm:grid-cols-2">
          <InfoCard label="Your strength" body={type.strength} />
          <InfoCard label="Your blind spot" body={type.blindSpot} />
        </div>

        <div className="mt-10 flex w-full flex-col gap-3">
          <Link
            href="/inputs"
            className="rounded-full bg-white px-6 py-4 text-center text-base font-semibold text-neutral-900 transition hover:bg-white/90"
          >
            Turn this into a real plan →
          </Link>
          <Link
            href={`/compare?a=${shareParam}`}
            className="rounded-full border border-white/20 px-6 py-3.5 text-center text-sm font-medium text-white/80 transition hover:bg-white/10"
          >
            Compare with a friend
          </Link>
          <Link
            href={`/type/${type.code.toLowerCase()}`}
            className="text-center text-sm text-white/40 underline underline-offset-4 hover:text-white/60"
          >
            View the public page for {type.name}
          </Link>
        </div>

        <p className="mt-10 text-center text-[11px] leading-relaxed text-white/30">
          This quiz synthesizes several behavioral-finance frameworks into a 16-type model built for clarity, not
          clinical precision — the Values Orientation axis in particular is Mirror&apos;s own addition, not an
          established instrument. It&apos;s a starting point for self-knowledge, not a diagnosis.
        </p>
      </div>
    </main>
  );
}

function InfoCard({ label, body }: { label: string; body: string }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-5">
      <p className="text-xs font-semibold uppercase tracking-wide text-white/40">{label}</p>
      <p className="mt-2 text-sm leading-relaxed text-white/75">{body}</p>
    </div>
  );
}

function LoadingShell() {
  return (
    <main className="flex min-h-screen items-center justify-center">
      <p className="text-sm text-white/40">Loading your result…</p>
    </main>
  );
}
