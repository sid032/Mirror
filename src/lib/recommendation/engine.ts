import type { PersonalityCode } from "@/lib/personality/types";
import { getPersonalityType } from "@/lib/personality/types";
import type { PersonalizedInputs } from "@/lib/inputs/personalizedInputs";
import { BASE_BANDS, type AllocationPercent } from "./allocationBands";
import { deriveTimeHorizon, type TimeHorizon } from "./timeHorizon";
import { applyHorizonOverride } from "./horizonOverride";
import { getHoldingExamplesForValuesOrientation, type HoldingExample } from "./holdings";
import { derivePhasingPlan, type PhasingPlan } from "./phasing";
import { deriveNarrativeVerbosity, buildRationale, type NarrativeVerbosity } from "./narrative";

export type { AllocationPercent, AssetClass } from "./allocationBands";
export type { TimeHorizon, TimeHorizonBand } from "./timeHorizon";
export type { PhasingPlan } from "./phasing";
export type { NarrativeVerbosity } from "./narrative";

export interface RecommendationHoldingExample {
  assetClass: HoldingExample["assetClass"];
  standard: string;
  valuesScreened: string | null;
  /** The variant to render as the default building block, per the user's Values Orientation. */
  default: string;
}

export interface Recommendation {
  type: PersonalityCode;
  /** Target allocation percentages; always sums to 100. */
  allocation: AllocationPercent;
  /** The un-overridden, type-driven base band, included for transparency/comparison in UI. */
  baseAllocation: AllocationPercent;
  timeHorizon: TimeHorizon;
  horizonOverrideApplied: boolean;
  holdingExamples: RecommendationHoldingExample[];
  phasing: PhasingPlan;
  narrativeVerbosity: NarrativeVerbosity;
  rationale: string;
}

/**
 * Deterministic, rules-based recommendation engine. Pure function: same
 * (type, inputs) always produces the same output — no LLM/ML call, per the
 * locked decision in PRD §5.3.
 */
export function generateRecommendation(type: PersonalityCode, inputs: PersonalizedInputs): Recommendation {
  const personality = getPersonalityType(type);
  const horizon = deriveTimeHorizon(inputs);

  const baseAllocation = BASE_BANDS[personality.poles.riskTemperament];
  const allocation = applyHorizonOverride(baseAllocation, horizon.band);
  const horizonOverrideApplied = horizon.band !== "long";

  const holdingExamples = getHoldingExamplesForValuesOrientation(personality.poles.valuesOrientation);
  const phasing = derivePhasingPlan(personality.poles.riskTemperament, horizon.band, inputs.investableAssetsBand);
  const narrativeVerbosity = deriveNarrativeVerbosity(personality);
  const rationale = buildRationale(personality, inputs, horizon, narrativeVerbosity);

  return {
    type,
    allocation,
    baseAllocation,
    timeHorizon: horizon,
    horizonOverrideApplied,
    holdingExamples,
    phasing,
    narrativeVerbosity,
    rationale,
  };
}
