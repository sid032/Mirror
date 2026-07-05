import type { AssetClass } from "./allocationBands";
import type { ValuesOrientationPole } from "@/lib/personality/spectrums";

/**
 * Illustrative, generic example holdings per asset class — deliberately
 * generic descriptions, NOT specific tickers, per PRD §5.3 ("a broad US
 * equity index fund rather than a specific ticker recommendation, to stay on
 * the generic/educational side of the line").
 *
 * Values Orientation (R/V) determines which variant is surfaced by default;
 * both are always returned as swappable building blocks (PRD §5.3: "implemented
 * as swappable building blocks, not a separate recommendation path").
 */
export interface HoldingExample {
  assetClass: AssetClass;
  /** Default returns-primary example (broad-market, lowest-cost framing). */
  standard: string;
  /** Values-screened variant, surfaced when Values Orientation leans V. */
  valuesScreened: string | null;
}

export const HOLDING_EXAMPLES: HoldingExample[] = [
  {
    assetClass: "stocks",
    standard: "A broad US total-market or S&P 500-style index fund, for diversified equity exposure at low cost.",
    valuesScreened: "An ESG-tilted or values-screened broad-equity index fund covering a similar market segment.",
  },
  {
    assetClass: "bonds",
    standard: "A broad US investment-grade bond index fund, for ballast and income.",
    valuesScreened: "A green-bond or ESG-screened investment-grade bond index fund.",
  },
  {
    assetClass: "crypto",
    standard: "A position in the largest, most established cryptocurrency by market cap, sized as a speculative slice.",
    valuesScreened: null, // No commonly-available values-screened crypto variant to surface for MVP.
  },
  {
    assetClass: "metals",
    standard: "A physical-gold-backed fund, for a small inflation/uncertainty hedge.",
    valuesScreened: null, // Values screening is not a meaningful axis for a commodity-tracking hedge position.
  },
];

/**
 * Returns the example holding text to display for each asset class given the
 * user's Values Orientation pole. Both fields are still returned so the
 * frontend can render the non-default option as an explicit swap-in.
 */
export function getHoldingExamplesForValuesOrientation(pole: ValuesOrientationPole) {
  return HOLDING_EXAMPLES.map((h) => ({
    ...h,
    /** Which variant to show as the default, pre-selected building block. */
    default: pole === "V" && h.valuesScreened ? h.valuesScreened : h.standard,
  }));
}
