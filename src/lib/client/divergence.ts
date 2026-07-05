import { SPECTRUM_ORDER, SPECTRUMS, type SpectrumId } from "@/lib/personality/spectrums";
import type { PersonalityType } from "@/lib/personality/types";

/**
 * Auto-generated divergence lines for the "compare with a friend" card, per
 * PERSONALITY_TYPES.md §1: "one short auto-generated line per axis where they
 * diverge ... capped at the 1-2 axes with the biggest gap." Voice matches the
 * taglines — warm, funny-friend-in-the-group-chat, never clinical.
 */

interface DivergenceLine {
  spectrum: SpectrumId;
  gap: number;
  line: string;
}

/** Per-spectrum, per-pole-pair flavor lines. Keyed "<lowPersonHigh?>-<axis>" isn't practical for 4 poles x asymmetry, so we branch by which side each person landed on. */
function lineFor(spectrum: SpectrumId, aPole: string, bPole: string): string {
  const lines: Record<SpectrumId, Record<string, string>> = {
    riskTemperament: {
      "B-G": "You're all-in when it counts — they'd rather know the worst case first.",
      "G-B": "They're all-in when it counts — you'd rather know the worst case first.",
    },
    originOfCapital: {
      "E-P": "You fought for every dollar of this — theirs found a different way to them.",
      "P-E": "Their money is a fight they won themselves — yours found a different way to you.",
    },
    decisionStyle: {
      "I-C": "You'd just move — they'd check with the group first.",
      "C-I": "They'd just move — you'd check with the group first.",
    },
    valuesOrientation: {
      "R-V": "You're optimizing for the number — they want to feel good about what's funding it.",
      "V-R": "They're optimizing for the number — you want to feel good about what's funding it.",
    },
  };
  const key = `${aPole}-${bPole}`;
  return lines[spectrum][key] ?? `You landed differently on ${SPECTRUMS[spectrum].name}.`;
}

export function buildDivergenceLines(
  aScores: Record<SpectrumId, { normalized: number; pole?: string }>,
  bScores: Record<SpectrumId, { normalized: number; pole?: string }>,
): DivergenceLine[] {
  const gaps: DivergenceLine[] = SPECTRUM_ORDER.map((id) => {
    const gap = Math.abs((aScores[id]?.normalized ?? 50) - (bScores[id]?.normalized ?? 50));
    const def = SPECTRUMS[id];
    const aPole = aScores[id]?.normalized > 50 ? def.highPole.code : def.lowPole.code;
    const bPole = bScores[id]?.normalized > 50 ? def.highPole.code : def.lowPole.code;
    return { spectrum: id, gap, line: aPole === bPole ? "" : lineFor(id, aPole, bPole) };
  }).filter((d) => d.line !== "");

  return gaps.sort((x, y) => y.gap - x.gap).slice(0, 2);
}

export function sharedFamily(a: PersonalityType, b: PersonalityType): boolean {
  return a.family === b.family;
}
