// Mirror — 4-spectrum, 16-type Financial Personality System

export type RiskTemperament = "G" | "B"; // Guarded | Bold
export type OriginOfCapital = "E" | "P"; // Earned | Passive
export type DecisionStyle = "I" | "C"; // Independent | Consensus
export type ValuesOrientation = "R" | "V"; // Returns-Primary | Values-Primary

export type FinancialPersonalityCode =
  `${RiskTemperament}${OriginOfCapital}${DecisionStyle}${ValuesOrientation}`;

export interface FinancialPersonalityType {
  code: FinancialPersonalityCode;
  name: string;
  tagline: string;
  emoji: string;
  color: string; // tailwind gradient
  profile: string;
  strengths: string[];
  blindSpots: string[];
  assetEmphasis: string;
}

export interface QuizQuestion {
  id: number;
  spectrum: "risk" | "origin" | "decision" | "values";
  text: string;
  optionA: string;
  optionB: string;
  // optionA = first pole (G, E, I, R), optionB = second pole (B, P, C, V)
}

export interface QuizAnswer {
  questionId: number;
  value: number; // 1-5 likert or 1/5 forced-choice (1=poleA, 5=poleB)
}

export interface PersonalizedInputs {
  age: number;
  dependents: number;
  incomeBand: string;
  state: string;
  homeowner: boolean;
  hasMortgage: boolean;
  primaryGoal: "retirement" | "home_purchase" | "wealth_building" | "other";
  existingAssets: string;
}

export interface PortfolioAllocation {
  usEquities: number;
  intlEquities: number;
  bonds: number;
  crypto: number;
  preciousMetals: number;
  cash: number;
}

export interface PortfolioRecommendation {
  type: FinancialPersonalityType;
  allocation: PortfolioAllocation;
  illustrativeHoldings: { category: string; description: string; ticker?: string }[];
  phasingGuidance: string;
  rationale: string;
  narrativeDepth: "minimal" | "moderate" | "detailed";
}

export interface BacktestResult {
  dates: string[];
  portfolioValues: number[];
  benchmarkValues: number[];
  annualizedReturn: number;
  maxDrawdown: number;
  maxDrawdownPeriod: { start: string; end: string };
  totalReturn: number;
  finalValue: number;
  initialInvestment: number;
  drawdownEvents: { name: string; startDate: string; endDate: string; drawdown: number }[];
}
