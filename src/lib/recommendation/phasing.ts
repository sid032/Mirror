import type { RiskTemperamentPole } from "@/lib/personality/spectrums";
import type { TimeHorizonBand } from "./timeHorizon";
import type { InvestableAssetsBand } from "@/lib/inputs/personalizedInputs";

export interface PhasingPlan {
  strategy: "lump_sum" | "dollar_cost_average";
  /** Number of months to split the initial deployment over; 1 implies lump-sum. */
  months: number;
  description: string;
}

/**
 * Phasing/DCA suggestion — driven by Risk Temperament and stated goals per
 * PRD §5.3. Guarded types and short-horizon goals favor spreading deployment
 * out (reduces single-point-in-time entry risk); Bold types with long
 * horizons favor lump-sum (time-in-market historically outweighs the
 * emotional benefit of phasing for that profile).
 */
export function derivePhasingPlan(
  riskTemperament: RiskTemperamentPole,
  horizonBand: TimeHorizonBand,
  investableAssetsBand: InvestableAssetsBand,
): PhasingPlan {
  const hasMeaningfulLumpSum = investableAssetsBand !== "under_1k";

  if (riskTemperament === "B" && horizonBand === "long" && hasMeaningfulLumpSum) {
    return {
      strategy: "lump_sum",
      months: 1,
      description:
        "Deploy the full amount at once. With a long horizon and a higher risk tolerance, historically more time in the market has outweighed the benefit of spreading out entry points.",
    };
  }

  const months = riskTemperament === "G" ? 6 : horizonBand === "short" ? 4 : 3;

  return {
    strategy: "dollar_cost_average",
    months,
    description: `Split the initial amount into ${months} roughly equal monthly purchases rather than investing it all at once. This smooths out entry price and tends to feel more comfortable for your profile and timeline.`,
  };
}
