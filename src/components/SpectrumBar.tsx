import { SPECTRUM_ORDER, SPECTRUMS } from "@/lib/personality/spectrums";

/**
 * Compact 4-row spectrum indicator — a dot positioned along each of the 4
 * axes, per PERSONALITY_TYPES.md §1 ("four horizontal bars, dot positioned
 * left/right of center, using the type's accent color").
 */
export function SpectrumBar({
  scores,
  accentColor,
  compact = false,
}: {
  scores: Record<string, { normalized: number }>;
  accentColor: string;
  compact?: boolean;
}) {
  return (
    <div className="flex flex-col gap-2.5">
      {SPECTRUM_ORDER.map((id) => {
        const def = SPECTRUMS[id];
        const score = scores[id];
        const pct = Math.min(100, Math.max(0, score?.normalized ?? 50));
        return (
          <div key={id} className="flex flex-col gap-1">
            {!compact && (
              <div className="flex justify-between text-[10px] uppercase tracking-wide text-white/50">
                <span>{def.lowPole.label}</span>
                <span>{def.highPole.label}</span>
              </div>
            )}
            <div className="relative h-1.5 w-full rounded-full bg-white/15">
              <div
                className="absolute top-1/2 h-3 w-3 -translate-y-1/2 rounded-full border-2 border-white shadow-sm"
                style={{ left: `calc(${pct}% - 6px)`, background: accentColor }}
              />
            </div>
          </div>
        );
      })}
    </div>
  );
}
