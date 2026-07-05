import type { PersonalityType } from "@/lib/personality/types";
import type { PersonalizedInputs } from "@/lib/inputs/personalizedInputs";
import type { TimeHorizon } from "./timeHorizon";
import { FINANCIAL_GOAL_LABELS } from "@/lib/inputs/personalizedInputs";

/**
 * Decision Style / Origin-of-Capital inform narrative framing (how much
 * explanatory scaffolding vs. raw data to surface), per PRD §5.3 — NOT the
 * numeric weights. An Independent/Earned type gets more raw data and less
 * hand-holding; a Consensus-Seeking/Passive type gets more explanatory
 * scaffolding for the same underlying allocation.
 */
export type NarrativeVerbosity = "concise" | "guided";

export function deriveNarrativeVerbosity(type: PersonalityType): NarrativeVerbosity {
  const { decisionStyle, originOfCapital } = type.poles;
  // More scaffolding if either axis leans toward wanting more support/context.
  const wantsScaffolding = decisionStyle === "C" || originOfCapital === "P";
  return wantsScaffolding ? "guided" : "concise";
}

/**
 * Builds the written rationale string tying the recommendation back to the
 * user's type and inputs, per PRD §5.3 ("because you're a [Type] with a
 * [X]-year horizon, this plan emphasizes..."). Copy follows the PRD §9
 * "descriptive, not prescriptive" posture: "investors with your profile often
 * consider..." rather than "you should."
 */
export function buildRationale(
  type: PersonalityType,
  inputs: PersonalizedInputs,
  horizon: TimeHorizon,
  verbosity: NarrativeVerbosity,
): string {
  const goalLabel = FINANCIAL_GOAL_LABELS[inputs.financialGoal].toLowerCase();
  const horizonPhrase = `${horizon.years}-year`;

  const core = `Because you're ${articleFor(type.name)} ${type.name} with a ${horizonPhrase} horizon toward ${goalLabel}, investors with your profile often consider a plan that leans ${riskLeanPhrase(type)}.`;

  if (verbosity === "concise") {
    return `${core} The allocation below reflects that starting point — swap in the values-screened building blocks if that matters to you, and adjust the phasing to fit your own cash flow.`;
  }

  return `${core} Here's the thinking behind it, step by step: your Risk Temperament sets the baseline mix of growth assets versus ballast; your stated timeline for "${goalLabel}" then adjusts that mix toward more stability if the goal is close, since a shorter runway means less time to recover from a downturn; and because values matter to how you want this money used, values-screened versions of the growth-asset building blocks are surfaced alongside the standard ones so you can choose. None of this is individualized advice — it's a generic starting framework for someone who scored the way you did, meant to be a foundation you adjust from, not a final answer.`;
}

function articleFor(name: string): string {
  return /^[aeiou]/i.test(name) ? "an" : "a";
}

function riskLeanPhrase(type: PersonalityType): string {
  return type.poles.riskTemperament === "B" ? "toward growth assets, with measured guardrails" : "toward stability, with room for measured growth";
}
