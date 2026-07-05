import {
  FinancialPersonalityCode,
  PersonalizedInputs,
  PortfolioAllocation,
  PortfolioRecommendation,
  QuizAnswer,
} from "./types";
import { getPersonalityType } from "./personality-types";

// Score each spectrum from quiz answers (returns 0-1, where 0=poleA, 1=poleB)
function scoreSpectrum(
  answers: QuizAnswer[],
  spectrum: "risk" | "origin" | "decision" | "values"
): number {
  const spectrumRanges: Record<string, [number, number]> = {
    risk: [1, 8],
    origin: [9, 16],
    decision: [17, 24],
    values: [25, 32],
  };
  const [start, end] = spectrumRanges[spectrum];
  const relevant = answers.filter(
    (a) => a.questionId >= start && a.questionId <= end
  );
  if (relevant.length === 0) return 0.5;

  // answers are 1-5 where 1=poleA, 5=poleB; normalize to 0-1
  const avg =
    relevant.reduce((sum, a) => sum + a.value, 0) / relevant.length;
  return (avg - 1) / 4; // 0-1 range
}

export function computePersonalityCode(
  answers: QuizAnswer[]
): FinancialPersonalityCode {
  const risk = scoreSpectrum(answers, "risk");
  const origin = scoreSpectrum(answers, "origin");
  const decision = scoreSpectrum(answers, "decision");
  const values = scoreSpectrum(answers, "values");

  const r = risk < 0.5 ? "G" : "B";
  const o = origin < 0.5 ? "E" : "P";
  const d = decision < 0.5 ? "I" : "C";
  const v = values < 0.5 ? "R" : "V";

  return `${r}${o}${d}${v}` as FinancialPersonalityCode;
}

export function computeSpectrumScores(
  answers: QuizAnswer[]
): { risk: number; origin: number; decision: number; values: number } {
  return {
    risk: scoreSpectrum(answers, "risk"),
    origin: scoreSpectrum(answers, "origin"),
    decision: scoreSpectrum(answers, "decision"),
    values: scoreSpectrum(answers, "values"),
  };
}

// Derive time horizon (in years) from age and goal
function deriveTimeHorizon(inputs: PersonalizedInputs): number {
  switch (inputs.primaryGoal) {
    case "retirement":
      return Math.max(65 - inputs.age, 5);
    case "home_purchase":
      return Math.min(5, Math.max(2, 35 - inputs.age));
    case "wealth_building":
      return Math.max(10, 65 - inputs.age);
    default:
      return 10;
  }
}

// Base allocation by risk temperament
function baseAllocation(riskScore: number): PortfolioAllocation {
  // riskScore 0 = most guarded, 1 = most bold
  // Interpolate between conservative and aggressive
  const equityBase = 25 + riskScore * 50; // 25-75%
  return {
    usEquities: equityBase * 0.7,
    intlEquities: equityBase * 0.3,
    bonds: Math.max(5, 60 - riskScore * 55),
    crypto: riskScore > 0.5 ? (riskScore - 0.5) * 20 : 0,
    preciousMetals: 5 + (1 - riskScore) * 5,
    cash: Math.max(2, 10 - riskScore * 8),
  };
}

// Adjust for time horizon
function adjustForHorizon(
  alloc: PortfolioAllocation,
  horizon: number
): PortfolioAllocation {
  // Short horizon → shift toward bonds/cash; long → shift toward equities
  const horizonFactor = Math.min(1, horizon / 30); // 0-1
  const bondShift = (1 - horizonFactor) * 15;

  return {
    usEquities: Math.max(10, alloc.usEquities - bondShift * 0.5),
    intlEquities: Math.max(5, alloc.intlEquities - bondShift * 0.3),
    bonds: alloc.bonds + bondShift * 0.6,
    crypto: horizon < 5 ? alloc.crypto * 0.3 : alloc.crypto,
    preciousMetals: alloc.preciousMetals + bondShift * 0.1,
    cash: alloc.cash + bondShift * 0.1,
  };
}

// Adjust for dependents
function adjustForDependents(
  alloc: PortfolioAllocation,
  dependents: number
): PortfolioAllocation {
  if (dependents === 0) return alloc;
  const conservativeShift = Math.min(10, dependents * 3);
  return {
    usEquities: alloc.usEquities - conservativeShift * 0.4,
    intlEquities: alloc.intlEquities - conservativeShift * 0.2,
    bonds: alloc.bonds + conservativeShift * 0.5,
    crypto: Math.max(0, alloc.crypto - conservativeShift * 0.2),
    preciousMetals: alloc.preciousMetals + conservativeShift * 0.05,
    cash: alloc.cash + conservativeShift * 0.15,
  };
}

// Normalize to 100%
function normalize(alloc: PortfolioAllocation): PortfolioAllocation {
  const total =
    alloc.usEquities +
    alloc.intlEquities +
    alloc.bonds +
    alloc.crypto +
    alloc.preciousMetals +
    alloc.cash;
  if (total === 0) return alloc;
  return {
    usEquities: Math.round((alloc.usEquities / total) * 1000) / 10,
    intlEquities: Math.round((alloc.intlEquities / total) * 1000) / 10,
    bonds: Math.round((alloc.bonds / total) * 1000) / 10,
    crypto: Math.round((alloc.crypto / total) * 1000) / 10,
    preciousMetals: Math.round((alloc.preciousMetals / total) * 1000) / 10,
    cash: Math.round((alloc.cash / total) * 1000) / 10,
  };
}

// Values orientation: swap illustrative holdings
function getIllustrativeHoldings(
  alloc: PortfolioAllocation,
  valuesOriented: boolean
) {
  const holdings: { category: string; description: string; ticker?: string }[] = [];

  if (alloc.usEquities > 0) {
    holdings.push(
      valuesOriented
        ? { category: "US Equities", description: "ESG-screened US large-cap index fund", ticker: "SUSA" }
        : { category: "US Equities", description: "Broad US total stock market index fund", ticker: "VTI" }
    );
  }
  if (alloc.intlEquities > 0) {
    holdings.push(
      valuesOriented
        ? { category: "International Equities", description: "ESG-screened international developed markets fund", ticker: "ESGD" }
        : { category: "International Equities", description: "Total international stock index fund", ticker: "VXUS" }
    );
  }
  if (alloc.bonds > 0) {
    holdings.push(
      valuesOriented
        ? { category: "Bonds", description: "Green bond fund or impact-focused fixed income", ticker: "BGRN" }
        : { category: "Bonds", description: "Total US bond market index fund", ticker: "BND" }
    );
  }
  if (alloc.crypto > 0) {
    holdings.push({
      category: "Crypto",
      description: "Bitcoin and Ethereum allocation via regulated exchange or ETF",
      ticker: "BTC/ETH",
    });
  }
  if (alloc.preciousMetals > 0) {
    holdings.push({
      category: "Precious Metals",
      description: "Gold ETF for portfolio hedging and inflation protection",
      ticker: "GLD",
    });
  }
  if (alloc.cash > 0) {
    holdings.push({
      category: "Cash & Equivalents",
      description: "High-yield savings or money market fund",
    });
  }
  return holdings;
}

function getPhasingGuidance(
  riskScore: number,
  horizon: number
): string {
  if (riskScore > 0.7 && horizon > 10) {
    return "Given your bold risk temperament and long time horizon, you could consider deploying your investment as a lump sum — research suggests lump-sum investing outperforms dollar-cost averaging about two-thirds of the time over long periods. However, if the idea of investing everything at once keeps you up at night, splitting it over 3-6 months is a valid approach that reduces timing risk at the cost of some expected return.";
  }
  if (riskScore < 0.3) {
    return "With your more cautious approach to risk, consider phasing into this allocation over 6-12 months using a dollar-cost averaging strategy. This spreads your entry points across different market conditions and may help you stay committed during volatility. Start with your bond and cash positions, then gradually build equity exposure.";
  }
  if (horizon < 5) {
    return `With a ${horizon}-year time horizon, consider phasing in over 3-4 months. Your shorter horizon means you have less time to recover from poorly-timed entry, so spreading purchases across several months reduces that risk meaningfully.`;
  }
  return "A balanced phasing approach works well for your profile: consider investing 50-60% of your target amount now to capture market participation, then spreading the remaining 40-50% over the next 3-6 months via regular contributions. This balances the statistical advantage of lump-sum investing with the psychological comfort of gradual entry.";
}

function getRationale(
  code: FinancialPersonalityCode,
  inputs: PersonalizedInputs,
  horizon: number
): string {
  const type = getPersonalityType(code);
  const goalDescriptions: Record<string, string> = {
    retirement: "retirement",
    home_purchase: "purchasing a home",
    wealth_building: "long-term wealth building",
    other: "your financial goals",
  };

  return `Because you're **${type.name}** (${code}) with a ${horizon}-year horizon focused on ${goalDescriptions[inputs.primaryGoal]}, this portfolio balances your ${code[0] === "G" ? "more cautious" : "bolder"} risk temperament with the realities of your timeline. ${
    code[3] === "V"
      ? "Your values orientation means we've suggested ESG-screened alternatives where available, so your investments reflect what you stand for."
      : "Your returns-focused orientation means we've optimized for cost-efficient, broad-market exposure."
  } ${
    code[2] === "I"
      ? "As an independent decision-maker, we've kept the rationale data-forward and minimal on hand-holding — you'll evaluate this on your own terms."
      : "As someone who values consensus and external input, we've included more context on why each allocation exists, so you can discuss it confidently with advisors or peers."
  }`;
}

function getNarrativeDepth(
  code: FinancialPersonalityCode
): "minimal" | "moderate" | "detailed" {
  // Independent + Earned = minimal; Consensus + Passive = detailed
  if (code[1] === "E" && code[2] === "I") return "minimal";
  if (code[1] === "P" && code[2] === "C") return "detailed";
  return "moderate";
}

export function generateRecommendation(
  answers: QuizAnswer[],
  inputs: PersonalizedInputs
): PortfolioRecommendation {
  const scores = computeSpectrumScores(answers);
  const code = computePersonalityCode(answers);
  const type = getPersonalityType(code);
  const horizon = deriveTimeHorizon(inputs);

  let alloc = baseAllocation(scores.risk);
  alloc = adjustForHorizon(alloc, horizon);
  alloc = adjustForDependents(alloc, inputs.dependents);
  alloc = normalize(alloc);

  const valuesOriented = code[3] === "V";

  return {
    type,
    allocation: alloc,
    illustrativeHoldings: getIllustrativeHoldings(alloc, valuesOriented),
    phasingGuidance: getPhasingGuidance(scores.risk, horizon),
    rationale: getRationale(code, inputs, horizon),
    narrativeDepth: getNarrativeDepth(code),
  };
}
