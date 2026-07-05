import type { PersonalityType } from "@/lib/personality/types";
import { SPECTRUM_ORDER, SPECTRUMS } from "@/lib/personality/spectrums";
import { TypeIcon } from "./TypeIcon";
import { buildDivergenceLines, sharedFamily } from "@/lib/client/divergence";
import { rgba } from "@/lib/client/color";

interface PersonScores {
  [spectrum: string]: { normalized: number };
}

/**
 * "Compare with a friend" card, per PERSONALITY_TYPES.md §1:
 * two mini result cards (icon + code + name only) side by side, connected by
 * a middle column of paired spectrum bars (both dots on the same 4 axes),
 * then 1-2 auto-generated divergence lines in the same voice as taglines.
 * No numeric compatibility score. Same fixed-aspect PNG export, same footer.
 */
export function CompareCard({
  a,
  b,
  aScores,
  bScores,
}: {
  a: PersonalityType;
  b: PersonalityType;
  aScores: PersonScores;
  bScores: PersonScores;
}) {
  const shareFamily = sharedFamily(a, b);
  const lines = buildDivergenceLines(aScores as never, bScores as never);

  return (
    <div className="flex w-full flex-col overflow-hidden rounded-[28px] border border-white/10 bg-neutral-950">
      <div className="flex items-center justify-between px-6 pt-5">
        <span className="text-[13px] font-semibold tracking-tight text-white/90">Mirror</span>
        <span className="text-[10px] uppercase tracking-widest text-white/40">Compare</span>
      </div>

      {shareFamily && (
        <p className="mt-3 px-6 text-center text-sm font-semibold" style={{ color: a.accentColor }}>
          You&apos;re both {a.family}
        </p>
      )}

      {/* Two mini cards */}
      <div className="mt-4 grid grid-cols-2 gap-3 px-6">
        <MiniCard type={a} />
        <MiniCard type={b} />
      </div>

      {/* Paired spectrum bars */}
      <div className="mt-6 px-7">
        <div className="flex flex-col gap-4">
          {SPECTRUM_ORDER.map((id) => {
            const def = SPECTRUMS[id];
            const aPct = Math.min(100, Math.max(0, aScores[id]?.normalized ?? 50));
            const bPct = Math.min(100, Math.max(0, bScores[id]?.normalized ?? 50));
            return (
              <div key={id} className="flex flex-col gap-1.5">
                <div className="flex justify-between text-[9px] uppercase tracking-wide text-white/40">
                  <span>{def.lowPole.label}</span>
                  <span>{def.highPole.label}</span>
                </div>
                <div className="relative h-1.5 w-full rounded-full bg-white/10">
                  <div
                    className="absolute top-1/2 h-3 w-3 -translate-y-1/2 rounded-full border-2 border-neutral-950"
                    style={{ left: `calc(${aPct}% - 6px)`, background: a.accentColor }}
                  />
                  <div
                    className="absolute top-1/2 h-3 w-3 -translate-y-1/2 rounded-full border-2 border-neutral-950"
                    style={{ left: `calc(${bPct}% - 6px)`, background: b.accentColor }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Divergence lines */}
      <div className="mt-6 flex flex-col gap-2 px-7">
        {lines.length === 0 ? (
          <p className="text-center text-[13px] italic text-white/60">
            You two land almost the same way across the board. Suspiciously compatible.
          </p>
        ) : (
          lines.map((l) => (
            <p key={l.spectrum} className="text-center text-[13px] italic leading-snug text-white/75">
              {l.line}
            </p>
          ))
        )}
      </div>

      <div className="mt-6 flex items-center justify-between border-t border-white/10 px-7 py-4 text-[10px] text-white/40">
        <span>mirror.app/compare</span>
        <span>Educational, not advice.</span>
      </div>
    </div>
  );
}

function MiniCard({ type }: { type: PersonalityType }) {
  return (
    <div
      className="flex flex-col items-center gap-2 rounded-2xl px-3 py-5 text-center"
      style={{ background: rgba(type.accentColor, 0.18) }}
    >
      <TypeIcon code={type.code} className="h-9 w-9" style={{ color: type.accentColor }} />
      <p className="font-mono text-[10px] tracking-widest text-white/50">{type.code}</p>
      <p className="text-sm font-semibold leading-tight">{type.name}</p>
    </div>
  );
}
