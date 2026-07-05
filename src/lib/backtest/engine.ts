import type { AllocationPercent } from "@/lib/recommendation/allocationBands";
import { MONTHLY_RETURNS_BY_ASSET, AVAILABLE_MONTHS, DATA_START_MONTH, DATA_END_MONTH } from "./data";

/** Maps recommendation-engine asset classes to the synthetic return series that model them. */
const ASSET_CLASS_TO_SERIES = {
  stocks: "equities",
  bonds: "bonds",
  crypto: "bitcoin",
  metals: "gold",
} as const;

export interface BacktestParams {
  allocation: AllocationPercent;
  /** "YYYY-MM" or "YYYY-MM-DD" — day component, if present, is ignored (monthly granularity). */
  startDate: string;
  initialAmount: number;
  /** Optional recurring monthly contribution, applied at the start of each month after the first. */
  monthlyContribution?: number;
}

export interface PortfolioValuePoint {
  month: string; // "YYYY-MM"
  value: number;
  /** Cumulative amount contributed (initial + all contributions) as of this point, for "contributions vs. growth" framing. */
  cumulativeContributions: number;
}

export interface DrawdownPeriod {
  startMonth: string;
  troughMonth: string;
  /** Month the value recovered back to the pre-drawdown peak, or null if not yet recovered within the window. */
  recoveryMonth: string | null;
  /** Negative percentage, e.g. -23.4 for a 23.4% decline. */
  depthPercent: number;
}

export interface BacktestResult {
  series: PortfolioValuePoint[];
  finalValue: number;
  totalContributions: number;
  /** Annualized return (CAGR) over the window, as a percentage. */
  annualizedReturnPercent: number;
  maxDrawdown: DrawdownPeriod;
  /**
   * At least one notable drawdown period within the window, for the
   * "what it would have felt like" callout per PRD §5.4. Distinct from
   * maxDrawdown when a well-known period (e.g. COVID crash, 2022 bear
   * market) falls inside the window but isn't the single deepest drawdown.
   */
  notableDrawdowns: DrawdownPeriod[];
  windowStartMonth: string;
  windowEndMonth: string;
}

function normalizeMonth(dateStr: string): string {
  return dateStr.slice(0, 7); // "YYYY-MM-DD" or "YYYY-MM" -> "YYYY-MM"
}

/** Well-known synthetic-data drawdown windows to always surface as "notable" if they intersect the selected backtest window (see data.ts header for what they approximate). */
const KNOWN_NOTABLE_WINDOWS: Array<{ label: string; start: string; end: string }> = [
  { label: "covid_crash", start: "2020-02", end: "2020-04" },
  { label: "2022_bear_market", start: "2022-01", end: "2022-12" },
  { label: "2018_crypto_winter", start: "2018-01", end: "2018-12" },
];

/**
 * Runs a monthly backtest of a target allocation over historical (synthetic)
 * returns, per PRD §5.4. Pure function — deterministic given the embedded
 * dataset.
 *
 * NOTE: this consumes the SYNTHETIC dataset in ./data.ts — see
 * SYNTHETIC_DATA_DISCLAIMER, which must be surfaced by the caller alongside
 * any rendered result.
 */
export function runBacktest(params: BacktestParams): BacktestResult {
  const { allocation, initialAmount, monthlyContribution = 0 } = params;
  const startMonth = normalizeMonth(params.startDate);

  const months = AVAILABLE_MONTHS.filter((m) => m >= startMonth);
  if (months.length === 0) {
    throw new Error(
      `startDate ${params.startDate} is outside the available synthetic dataset range (${DATA_START_MONTH} to ${DATA_END_MONTH}).`,
    );
  }

  // Per-asset-class dollar sub-balances, so allocation weighting compounds independently per class (no implicit rebalancing — this models a static buy-and-hold of the initial mix, contributions added pro-rata to the target weights each month).
  const classes = Object.keys(ASSET_CLASS_TO_SERIES) as Array<keyof typeof ASSET_CLASS_TO_SERIES>;
  const balances: Record<string, number> = {};
  for (const cls of classes) {
    balances[cls] = initialAmount * (allocation[cls] / 100);
  }

  const series: PortfolioValuePoint[] = [];
  let cumulativeContributions = initialAmount;

  months.forEach((month, idx) => {
    // Apply monthly contribution (pro-rata across classes) at the start of each month after the first.
    if (idx > 0 && monthlyContribution > 0) {
      for (const cls of classes) {
        balances[cls] += monthlyContribution * (allocation[cls] / 100);
      }
      cumulativeContributions += monthlyContribution;
    }

    // Apply this month's return per class.
    for (const cls of classes) {
      const seriesKey = ASSET_CLASS_TO_SERIES[cls];
      const monthlyReturn = MONTHLY_RETURNS_BY_ASSET[seriesKey][month] ?? 0;
      balances[cls] *= 1 + monthlyReturn;
    }

    const totalValue = classes.reduce((sum, cls) => sum + balances[cls], 0);
    series.push({ month, value: totalValue, cumulativeContributions });
  });

  const finalValue = series[series.length - 1].value;
  const annualizedReturnPercent = computeAnnualizedReturn({
    initialAmount,
    monthlyContribution,
    numMonths: months.length,
    finalValue,
  });

  const maxDrawdown = computeMaxDrawdown(series);
  const notableDrawdowns = computeNotableDrawdowns(series, startMonth);

  return {
    series,
    finalValue,
    totalContributions: cumulativeContributions,
    annualizedReturnPercent,
    maxDrawdown,
    notableDrawdowns,
    windowStartMonth: months[0],
    windowEndMonth: months[months.length - 1],
  };
}

/**
 * Money-weighted annualized return (like an XIRR), so periodic contributions
 * don't inflate the reported rate the way a naive finalValue/initialAmount
 * CAGR would (that math attributes contributed principal to "return").
 * Solved via bisection on the monthly rate `r` such that the future value of
 * the initial amount plus all monthly contributions, compounded at `r`,
 * equals the actual finalValue.
 */
function computeAnnualizedReturn(args: {
  initialAmount: number;
  monthlyContribution: number;
  numMonths: number;
  finalValue: number;
}): number {
  const { initialAmount, monthlyContribution, numMonths, finalValue } = args;

  const futureValueAt = (monthlyRate: number): number => {
    // Initial amount compounds for the full window.
    let fv = initialAmount * Math.pow(1 + monthlyRate, numMonths);
    // Each contribution (made at the start of months 2..N) compounds for the remaining months.
    for (let contributionMonthIdx = 1; contributionMonthIdx < numMonths; contributionMonthIdx++) {
      const remainingMonths = numMonths - contributionMonthIdx;
      fv += monthlyContribution * Math.pow(1 + monthlyRate, remainingMonths);
    }
    return fv;
  };

  let low = -0.99; // monthly rate lower bound (-99%)
  let high = 1.0; // monthly rate upper bound (100%/month, generously wide)
  for (let i = 0; i < 100; i++) {
    const mid = (low + high) / 2;
    const fv = futureValueAt(mid);
    if (fv > finalValue) {
      high = mid;
    } else {
      low = mid;
    }
  }
  const monthlyRate = (low + high) / 2;
  return (Math.pow(1 + monthlyRate, 12) - 1) * 100;
}

function computeMaxDrawdown(series: PortfolioValuePoint[]): DrawdownPeriod {
  let peak = series[0].value;
  let peakMonth = series[0].month;
  let maxDepth = 0;
  let ddStartMonth = series[0].month;
  let ddTroughMonth = series[0].month;
  let ddRecoveryMonth: string | null = null;
  let inDrawdown = false;
  let currentDdStart = series[0].month;
  let currentDdTrough = series[0].month;
  let currentDdTroughValue = series[0].value;

  for (const point of series) {
    if (point.value >= peak) {
      // New peak — if we were in a drawdown, it has now recovered.
      if (inDrawdown) {
        const depth = (currentDdTroughValue / peak - 1) * 100;
        if (depth < maxDepth) {
          maxDepth = depth;
          ddStartMonth = currentDdStart;
          ddTroughMonth = currentDdTrough;
          ddRecoveryMonth = point.month;
        }
        inDrawdown = false;
      }
      peak = point.value;
      peakMonth = point.month;
      continue;
    }

    // Below peak: in (or entering) a drawdown.
    if (!inDrawdown) {
      inDrawdown = true;
      currentDdStart = peakMonth;
      currentDdTrough = point.month;
      currentDdTroughValue = point.value;
    } else if (point.value < currentDdTroughValue) {
      currentDdTrough = point.month;
      currentDdTroughValue = point.value;
    }
  }

  // If still in a drawdown at the end of the series (never recovered), record it if it's the deepest.
  if (inDrawdown) {
    const depth = (currentDdTroughValue / peak - 1) * 100;
    if (depth < maxDepth) {
      maxDepth = depth;
      ddStartMonth = currentDdStart;
      ddTroughMonth = currentDdTrough;
      ddRecoveryMonth = null;
    }
  }

  return { startMonth: ddStartMonth, troughMonth: ddTroughMonth, recoveryMonth: ddRecoveryMonth, depthPercent: maxDepth };
}

/**
 * Surfaces at least one well-known drawdown period intersecting the backtest
 * window, per PRD §5.4's "what it would have felt like" callout requirement
 * — even when it isn't the single deepest drawdown in the window.
 */
function computeNotableDrawdowns(series: PortfolioValuePoint[], startMonth: string): DrawdownPeriod[] {
  const byMonth = new Map(series.map((p) => [p.month, p]));
  const results: DrawdownPeriod[] = [];

  for (const known of KNOWN_NOTABLE_WINDOWS) {
    if (known.end < startMonth) continue; // entirely before the window

    const windowMonths = series.map((p) => p.month).filter((m) => m >= known.start && m <= known.end);
    if (windowMonths.length === 0) continue;

    // Peak = portfolio value at (or just before) the window start; fall back to the first point in the window.
    const preWindowMonths = series.map((p) => p.month).filter((m) => m < known.start);
    const peakMonth = preWindowMonths.length > 0 ? preWindowMonths[preWindowMonths.length - 1] : windowMonths[0];
    const peakValue = byMonth.get(peakMonth)!.value;

    let troughMonth = windowMonths[0];
    let troughValue = byMonth.get(troughMonth)!.value;
    for (const m of windowMonths) {
      const v = byMonth.get(m)!.value;
      if (v < troughValue) {
        troughValue = v;
        troughMonth = m;
      }
    }

    // Find recovery: first month after trough where value >= peakValue.
    let recoveryMonth: string | null = null;
    for (const p of series) {
      if (p.month > troughMonth && p.value >= peakValue) {
        recoveryMonth = p.month;
        break;
      }
    }

    const depthPercent = (troughValue / peakValue - 1) * 100;
    results.push({ startMonth: peakMonth, troughMonth, recoveryMonth, depthPercent });
  }

  return results;
}
