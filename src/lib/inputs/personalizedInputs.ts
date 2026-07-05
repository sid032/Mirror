/**
 * Post-quiz personalized input form, per PRD §5.2.
 * Collected after the quiz result, before the recommendation is generated.
 * Bands/ranges are used deliberately (not exact figures) to reduce friction
 * and sensitivity of the ask.
 */

export const US_STATES = [
  "AL", "AK", "AZ", "AR", "CA", "CO", "CT", "DE", "FL", "GA",
  "HI", "ID", "IL", "IN", "IA", "KS", "KY", "LA", "ME", "MD",
  "MA", "MI", "MN", "MS", "MO", "MT", "NE", "NV", "NH", "NJ",
  "NM", "NY", "NC", "ND", "OH", "OK", "OR", "PA", "RI", "SC",
  "SD", "TN", "TX", "UT", "VT", "VA", "WA", "WV", "WI", "WY",
  "DC",
] as const;

export type USState = (typeof US_STATES)[number];

export type IncomeBand =
  | "under_50k"
  | "50k_100k"
  | "100k_150k"
  | "150k_250k"
  | "250k_plus";

export const INCOME_BAND_LABELS: Record<IncomeBand, string> = {
  under_50k: "Under $50,000",
  "50k_100k": "$50,000–$100,000",
  "100k_150k": "$100,000–$150,000",
  "150k_250k": "$150,000–$250,000",
  "250k_plus": "$250,000+",
};

export type InvestableAssetsBand =
  | "under_1k"
  | "1k_10k"
  | "10k_50k"
  | "50k_250k"
  | "250k_plus";

export const INVESTABLE_ASSETS_BAND_LABELS: Record<InvestableAssetsBand, string> = {
  under_1k: "Under $1,000",
  "1k_10k": "$1,000–$10,000",
  "10k_50k": "$10,000–$50,000",
  "50k_250k": "$50,000–$250,000",
  "250k_plus": "$250,000+",
};

export type HomeownershipStatus = "renting" | "own_with_mortgage" | "own_outright";

export type FinancialGoal = "retirement" | "home_purchase" | "general_wealth_building" | "other";

export const FINANCIAL_GOAL_LABELS: Record<FinancialGoal, string> = {
  retirement: "Retirement",
  home_purchase: "Home purchase",
  general_wealth_building: "General wealth-building",
  other: "Other",
};

export interface PersonalizedInputs {
  /** Whole years. Used with `financialGoal` to derive time horizon. */
  age: number;
  hasDependents: boolean;
  /** Rough count; only meaningful when `hasDependents` is true. */
  dependentsCount?: number;
  incomeBand: IncomeBand;
  state: USState;
  homeownershipStatus: HomeownershipStatus;
  financialGoal: FinancialGoal;
  /**
   * Only collected/relevant when financialGoal === "home_purchase"; drives
   * time-horizon estimation more precisely than age alone would for that goal.
   */
  targetPurchaseYears?: number;
  investableAssetsBand: InvestableAssetsBand;
}

/** Why each field is being asked — for in-product trust copy per PRD §5.2. */
export const INPUT_RATIONALE: Record<keyof PersonalizedInputs, string> = {
  age: "Time horizon changes how much volatility makes sense for you.",
  hasDependents: "Financial obligations to others typically lower the amount of risk that makes sense right now.",
  dependentsCount: "More dependents generally means less room to absorb a large drawdown.",
  incomeBand: "Income relative to goals helps calibrate how aggressively you can realistically save and invest.",
  state: "Some tax-advantaged account types (like 529s) vary by state — this is context, not tax advice.",
  homeownershipStatus: "Housing status affects how much of your balance sheet is already illiquid and how much cash buffer you likely need.",
  financialGoal: "Your goal shapes both the time horizon and how much growth vs. stability the plan should prioritize.",
  targetPurchaseYears: "A concrete purchase timeline is the single biggest driver of how conservative a home-purchase plan should be.",
  investableAssetsBand: "Your starting base changes how meaningful phasing (lump-sum vs. spread out) is for you.",
};
