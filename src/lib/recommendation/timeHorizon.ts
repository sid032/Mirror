import type { PersonalizedInputs } from "@/lib/inputs/personalizedInputs";

export type TimeHorizonBand = "short" | "medium" | "long";

export interface TimeHorizon {
  years: number;
  band: TimeHorizonBand;
}

/**
 * Derives an estimated time horizon (in years) from the goal + inputs, per
 * PRD §5.3 ("Time horizon derived from age + goal").
 *
 * Rules (documented since this feeds the horizon-override, the most
 * consequential decision in the engine per PRD §8.5):
 *  - home_purchase: uses `targetPurchaseYears` directly if provided (most
 *    precise signal available); falls back to 5 years if not provided.
 *  - retirement: assumes a standard retirement age of 65; horizon = 65 - age,
 *    floored at 1 year (handles users already at/past 65).
 *  - general_wealth_building / other: no natural fixed end date, so horizon
 *    is estimated from age as a proxy for how many years of labor-income-backed
 *    recovery time remain — younger investors default to a long horizon,
 *    older investors default to medium, reflecting typically shrinking
 *    recovery runway rather than a specific goal date.
 */
export function deriveTimeHorizon(inputs: PersonalizedInputs): TimeHorizon {
  let years: number;

  if (inputs.financialGoal === "home_purchase") {
    years = inputs.targetPurchaseYears ?? 5;
  } else if (inputs.financialGoal === "retirement") {
    years = Math.max(1, 65 - inputs.age);
  } else {
    // general_wealth_building or other
    years = inputs.age < 40 ? 25 : inputs.age < 55 ? 15 : 8;
  }

  const band: TimeHorizonBand = years <= 4 ? "short" : years <= 10 ? "medium" : "long";
  return { years, band };
}
