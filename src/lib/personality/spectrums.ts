/**
 * The 4 spectrums underlying Mirror's Financial Personality Assessment.
 * Grounded per PRD §5.1 — see each spectrum's `groundedIn` field for its
 * research lineage. Values Orientation is explicitly flagged as
 * Mirror-original (not literature-backed); surface that caveat in any
 * user-facing methodology copy.
 */

export type SpectrumId = "riskTemperament" | "originOfCapital" | "decisionStyle" | "valuesOrientation";

/** Single-letter poles, in (low, high) order matching each spectrum's scoring direction. */
export type RiskTemperamentPole = "G" | "B"; // Guarded — Bold
export type OriginOfCapitalPole = "E" | "P"; // Earned — Passive (Inherited-or-Passive)
export type DecisionStylePole = "I" | "C"; // Independent — Consensus-seeking
export type ValuesOrientationPole = "R" | "V"; // Returns-Primary — Values-Primary

export type SpectrumPole =
  | RiskTemperamentPole
  | OriginOfCapitalPole
  | DecisionStylePole
  | ValuesOrientationPole;

export interface SpectrumDefinition {
  id: SpectrumId;
  /** Position in the 4-letter code, e.g. Risk Temperament is always letter 1. */
  codePosition: 0 | 1 | 2 | 3;
  name: string;
  lowPole: { code: SpectrumPole; label: string };
  highPole: { code: SpectrumPole; label: string };
  groundedIn: string;
  description: string;
  /** Explicit rigor caveat to surface in methodology copy, per PRD §5.1 / §8.1. */
  rigorCaveat?: string;
}

export const SPECTRUMS: Record<SpectrumId, SpectrumDefinition> = {
  riskTemperament: {
    id: "riskTemperament",
    codePosition: 0,
    name: "Risk Temperament",
    lowPole: { code: "G", label: "Guarded" },
    highPole: { code: "B", label: "Bold" },
    groundedIn:
      "Grable & Lytton's 13-item financial risk-tolerance scale (validated, Cronbach's α ≈ 0.77 across 2007-2013 data).",
    description:
      "Willingness to accept volatility/loss for higher expected return — the most rigorously validated axis available.",
  },
  originOfCapital: {
    id: "originOfCapital",
    codePosition: 1,
    name: "Origin of Capital",
    lowPole: { code: "E", label: "Earned" },
    highPole: { code: "P", label: "Passive" },
    groundedIn: "Barnewall's 1987 active/passive two-way model.",
    description:
      "Whether the person's relationship to money comes from having personally taken risk to build it (more contrarian, wants control) vs. having received or grown it passively (more security-oriented, more likely to defer to consensus).",
  },
  decisionStyle: {
    id: "decisionStyle",
    codePosition: 2,
    name: "Decision Style",
    lowPole: { code: "I", label: "Independent" },
    highPole: { code: "C", label: "Consensus-Seeking" },
    groundedIn:
      "Bailard, Biehl & Kaiser's Five-Way Model (method-of-action axis: careful vs. impetuous; confidence axis: confident vs. anxious), collapsed to a single spectrum.",
    description:
      "Whether someone makes decisions autonomously and confidently vs. seeks validation/consultation and is anxious about being wrong alone.",
    rigorCaveat:
      "Collapsing BB&K's 2-dimensional, 5-type space into a single binary spectrum is a simplification for the sake of the 4-spectrum architecture — 'inspired by,' not 'based on,' BB&K.",
  },
  valuesOrientation: {
    id: "valuesOrientation",
    codePosition: 3,
    name: "Values Orientation",
    lowPole: { code: "R", label: "Returns-Primary" },
    highPole: { code: "V", label: "Values-Primary" },
    groundedIn:
      "Not drawn from a single named academic scale — this axis is Mirror's own addition, informed by the founder's thesis and observed ESG/thematic investor behavior.",
    description:
      "Whether the person optimizes purely for financial outcome or wants the portfolio's composition to reflect personal/ethical values even at some cost to expected return.",
    rigorCaveat:
      "This is the weakest-grounded of the four spectrums — not literature-backed, invented for this product. Should not be marketed as 'research-backed' without this caveat.",
  },
};

export const SPECTRUM_ORDER: SpectrumId[] = [
  "riskTemperament",
  "originOfCapital",
  "decisionStyle",
  "valuesOrientation",
];
