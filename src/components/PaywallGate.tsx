"use client";

import { useState } from "react";

/**
 * Mock paywall UI per PRD §4/§6 and the task brief: backtesting/deeper
 * analytics are paid-tier. No real payment processor — "Upgrade" instantly
 * unlocks client-side for this MVP demo. Clearly labeled as a placeholder.
 */
export function PaywallGate({ onUnlock }: { onUnlock: () => void }) {
  const [loading, setLoading] = useState(false);

  function handleUpgrade() {
    setLoading(true);
    setTimeout(() => {
      onUnlock();
      setLoading(false);
    }, 500);
  }

  return (
    <div className="flex flex-col items-center rounded-3xl border border-orange-400/25 bg-gradient-to-b from-orange-400/[0.08] to-transparent px-6 py-12 text-center">
      <span className="rounded-full bg-orange-400/15 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-orange-300">
        Paid feature
      </span>
      <h2 className="mt-4 text-2xl font-bold">Unlock backtesting</h2>
      <p className="mt-3 max-w-sm text-sm leading-relaxed text-white/60">
        See how your recommended allocation would&apos;ve actually performed — value over time, the worst drawdown,
        and what it would&apos;ve felt like to live through it. That&apos;s where conviction gets tested.
      </p>
      <button
        onClick={handleUpgrade}
        disabled={loading}
        className="mt-8 rounded-full bg-white px-8 py-4 text-base font-semibold text-neutral-900 transition hover:bg-white/90 disabled:opacity-50"
      >
        {loading ? "Unlocking…" : "Upgrade to unlock — $0.00 (demo)"}
      </button>
      <p className="mt-4 text-[11px] text-white/30">
        This is a mock upgrade for demo purposes — no real payment is processed, and no card is required.
      </p>
    </div>
  );
}
