"use client";

import { Suspense, useEffect, useMemo, useState } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import Link from "next/link";
import { PERSONALITY_TYPES } from "@/lib/personality/types";
import { decodeSharedResult, encodeSharedResult, type SharedResultPayload } from "@/lib/client/shareEncoding";
import { quizSession } from "@/lib/client/session";
import { SPECTRUM_ORDER } from "@/lib/personality/spectrums";
import { CompareCard } from "@/components/CompareCard";
import { ShareableCard } from "@/components/ShareableCard";

function toScoreMap(n: number[]) {
  return Object.fromEntries(SPECTRUM_ORDER.map((id, i) => [id, { normalized: n[i] }]));
}

function ComparePageInner() {
  const params = useSearchParams();
  const router = useRouter();
  const encodedA = params.get("a");

  // Pure decode of a URL param — safe to compute during render, no effect needed.
  const personA = useMemo<SharedResultPayload | null>(
    () => (encodedA ? decodeSharedResult(encodedA) : null),
    [encodedA],
  );

  const [personB, setPersonB] = useState<SharedResultPayload | null>(null);

  useEffect(() => {
    const myResult = quizSession.getResult();
    if (myResult) {
      // eslint-disable-next-line react-hooks/set-state-in-effect -- client-only storage read, must happen post-mount, not during render.
      setPersonB({ code: myResult.code, n: SPECTRUM_ORDER.map((id) => Math.round(myResult.scores[id].normalized)) });
    }
  }, []);

  if (!encodedA) {
    return (
      <EmptyState
        title="Compare with a friend"
        body="This page works from a shared link. Take the quiz, then send your result link to a friend so they can see how you compare."
      />
    );
  }

  if (!personA) {
    return <EmptyState title="Link didn't quite work" body="That comparison link looks broken or incomplete." />;
  }

  const typeA = PERSONALITY_TYPES[personA.code];

  if (!personB) {
    return (
      <main className="flex min-h-screen flex-col items-center justify-center px-6 py-10 text-center">
        <div className="max-w-sm">
          <p className="text-xs font-medium uppercase tracking-[0.16em] text-white/40">Compare with a friend</p>
          <h1 className="mt-3 text-2xl font-bold">
            A friend shared their type: <span style={{ color: typeA.accentColor }}>{typeA.name}</span>
          </h1>
          <p className="mt-4 text-sm leading-relaxed text-white/60">
            Take the 5-minute quiz to see how your investing personality lines up with theirs — where you match, and
            where you&apos;d clash if you ever invested together.
          </p>
          <Link
            href="/quiz"
            className="mt-8 inline-block rounded-full bg-white px-7 py-4 text-base font-semibold text-neutral-900 transition hover:bg-white/90"
          >
            Take the quiz →
          </Link>
        </div>
      </main>
    );
  }

  const typeB = PERSONALITY_TYPES[personB.code];
  const shareParam = encodeSharedResult(typeA.code, toScoreMap(personA.n) as never);
  const compareUrl = typeof window !== "undefined" ? window.location.href : "";

  return (
    <main className="flex min-h-screen flex-col items-center px-6 py-10">
      <div className="w-full max-w-lg">
        <p className="text-center text-xs font-medium uppercase tracking-[0.16em] text-white/40">
          Compare with a friend
        </p>
        <h1 className="mt-2 text-center text-2xl font-bold">
          {typeA.name} <span className="text-white/40">vs.</span> {typeB.name}
        </h1>

        <div className="mt-8">
          <ShareableCard
            fileName={`mirror-compare-${typeA.code.toLowerCase()}-${typeB.code.toLowerCase()}`}
            shareTitle={`${typeA.name} vs ${typeB.name} on Mirror`}
            shareText="See how your Mirror types compare."
            shareUrl={compareUrl}
          >
            <CompareCard a={typeA} b={typeB} aScores={toScoreMap(personA.n)} bScores={toScoreMap(personB.n)} />
          </ShareableCard>
        </div>

        <div className="mt-10 flex flex-col gap-3">
          <button
            onClick={() => router.push("/inputs")}
            className="rounded-full border border-white/20 px-6 py-3.5 text-center text-sm font-medium text-white/80 transition hover:bg-white/10"
          >
            Build your own plan →
          </button>
          <Link
            href={`/compare?a=${shareParam}`}
            className="text-center text-sm text-white/40 underline underline-offset-4 hover:text-white/60"
          >
            Send this comparison to someone else
          </Link>
        </div>
      </div>
    </main>
  );
}

function EmptyState({ title, body }: { title: string; body: string }) {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center px-6 text-center">
      <div className="max-w-sm">
        <h1 className="text-2xl font-bold">{title}</h1>
        <p className="mt-4 text-sm leading-relaxed text-white/60">{body}</p>
        <Link
          href="/quiz"
          className="mt-8 inline-block rounded-full bg-white px-7 py-4 text-base font-semibold text-neutral-900 transition hover:bg-white/90"
        >
          Take the quiz →
        </Link>
      </div>
    </main>
  );
}

export default function ComparePage() {
  return (
    <Suspense fallback={null}>
      <ComparePageInner />
    </Suspense>
  );
}
