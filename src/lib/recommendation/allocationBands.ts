/**
 * Base allocation bands driven by Risk Temperament (G/B), per PRD §5.3:
 * "Risk Temperament (G-B) is the primary driver of equity/bond/crypto
 * weighting bands ... Guarded types get a bond/cash floor; Bold types get
 * room for a crypto allocation within the stated narrow asset scope."
 *
 * These are illustrative starting points for MVP — PRD §5.3 and §10 flag the
 * actual weighting table as a downstream portfolio-construction exercise that
 * needs non-engineering expertise before it's treated as final. Treat as a
 * reasonable, internally-consistent placeholder, not a calibrated model.
 */

export type AssetClass = "stocks" | "bonds" | "crypto" | "metals";

export type AllocationPercent = Record<AssetClass, number>;

/**
 * Base bands for the two Risk Temperament poles. Both sum to 100.
 * Guarded: bond/cash floor, no crypto by default, small metals hedge.
 * Bold: equity-heavy, meaningful crypto slice, small metals hedge.
 */
export const BASE_BANDS: Record<"G" | "B", AllocationPercent> = {
  G: { stocks: 45, bonds: 45, crypto: 0, metals: 10 },
  B: { stocks: 65, bonds: 10, crypto: 20, metals: 5 },
};
