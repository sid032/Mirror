import { PortfolioAllocation, BacktestResult } from "./types";
import { historicalData, getCashReturn, majorDrawdownEvents } from "./historical-data";

export function runBacktest(
  allocation: PortfolioAllocation,
  startDate: string, // "YYYY-MM"
  initialAmount: number,
  monthlyContribution: number = 0
): BacktestResult {
  const { months, usEquityReturns, intlEquityReturns, bondReturns, cryptoReturns, goldReturns } =
    historicalData;

  const startIdx = months.indexOf(startDate);
  if (startIdx === -1) {
    // Default to earliest available
    return runBacktest(allocation, months[0], initialAmount, monthlyContribution);
  }

  const weights = {
    usEquities: allocation.usEquities / 100,
    intlEquities: allocation.intlEquities / 100,
    bonds: allocation.bonds / 100,
    crypto: allocation.crypto / 100,
    preciousMetals: allocation.preciousMetals / 100,
    cash: allocation.cash / 100,
  };

  // Benchmark: 60/40 US equity/bond
  const benchmarkWeights = { usEquities: 0.6, bonds: 0.4 };

  const dates: string[] = [];
  const portfolioValues: number[] = [];
  const benchmarkValues: number[] = [];

  let portfolioValue = initialAmount;
  let benchmarkValue = initialAmount;
  let peakValue = initialAmount;
  let maxDrawdown = 0;
  let maxDrawdownStart = startDate;
  let maxDrawdownEnd = startDate;
  let currentDrawdownStart = startDate;

  for (let i = startIdx; i < months.length; i++) {
    const month = months[i];
    dates.push(month);

    if (i === startIdx) {
      portfolioValues.push(portfolioValue);
      benchmarkValues.push(benchmarkValue);
      continue;
    }

    // Add monthly contribution
    portfolioValue += monthlyContribution;
    benchmarkValue += monthlyContribution;

    // Apply returns
    const usRet = usEquityReturns[i];
    const intlRet = intlEquityReturns[i];
    const bondRet = bondReturns[i];
    const cryptoRet = cryptoReturns[i];
    const goldRet = goldReturns[i];
    const cashRet = getCashReturn(month);

    const portfolioReturn =
      weights.usEquities * usRet +
      weights.intlEquities * intlRet +
      weights.bonds * bondRet +
      weights.crypto * cryptoRet +
      weights.preciousMetals * goldRet +
      weights.cash * cashRet;

    const benchmarkReturn =
      benchmarkWeights.usEquities * usRet + benchmarkWeights.bonds * bondRet;

    portfolioValue *= 1 + portfolioReturn;
    benchmarkValue *= 1 + benchmarkReturn;

    // Track drawdown
    if (portfolioValue > peakValue) {
      peakValue = portfolioValue;
      currentDrawdownStart = month;
    } else {
      const drawdown = (peakValue - portfolioValue) / peakValue;
      if (drawdown > maxDrawdown) {
        maxDrawdown = drawdown;
        maxDrawdownStart = currentDrawdownStart;
        maxDrawdownEnd = month;
      }
    }

    portfolioValues.push(Math.round(portfolioValue * 100) / 100);
    benchmarkValues.push(Math.round(benchmarkValue * 100) / 100);
  }

  // Calculate annualized return
  const totalMonths = dates.length - 1;
  const totalYears = totalMonths / 12;
  const totalContributions = initialAmount + monthlyContribution * totalMonths;
  const totalReturn = (portfolioValues[portfolioValues.length - 1] - totalContributions) / totalContributions;

  // Simple annualized return (CAGR on initial, ignoring contributions for simplicity)
  const finalValue = portfolioValues[portfolioValues.length - 1];
  const annualizedReturn =
    totalYears > 0
      ? Math.pow(finalValue / initialAmount, 1 / totalYears) - 1
      : 0;

  // Find which major drawdown events overlap with the backtest period
  const drawdownEvents = majorDrawdownEvents
    .filter(
      (event) =>
        event.startMonth >= startDate &&
        event.endMonth <= months[months.length - 1]
    )
    .map((event) => {
      // Calculate portfolio drawdown during this event
      const eventStartIdx = dates.indexOf(event.startMonth);
      const eventEndIdx = dates.indexOf(event.endMonth);
      if (eventStartIdx === -1 || eventEndIdx === -1)
        return { name: event.name, startDate: event.startMonth, endDate: event.endMonth, drawdown: 0 };

      const peakInPeriod = Math.max(
        ...portfolioValues.slice(
          Math.max(0, eventStartIdx - 3),
          eventStartIdx + 1
        )
      );
      const troughInPeriod = Math.min(
        ...portfolioValues.slice(eventStartIdx, eventEndIdx + 1)
      );
      return {
        name: event.name,
        startDate: event.startMonth,
        endDate: event.endMonth,
        drawdown:
          peakInPeriod > 0
            ? (peakInPeriod - troughInPeriod) / peakInPeriod
            : 0,
      };
    })
    .filter((e) => e.drawdown > 0.01); // only show events with >1% drawdown

  return {
    dates,
    portfolioValues,
    benchmarkValues,
    annualizedReturn,
    maxDrawdown,
    maxDrawdownPeriod: { start: maxDrawdownStart, end: maxDrawdownEnd },
    totalReturn,
    finalValue,
    initialInvestment: initialAmount,
    drawdownEvents,
  };
}

export function getAvailableStartDates(): { value: string; label: string }[] {
  const starts = [
    { value: "2005-01", label: "January 2005 (20 years)" },
    { value: "2008-01", label: "January 2008 (pre-crisis)" },
    { value: "2010-01", label: "January 2010 (post-crisis)" },
    { value: "2013-01", label: "January 2013 (includes crypto)" },
    { value: "2015-01", label: "January 2015 (10 years)" },
    { value: "2018-01", label: "January 2018 (7 years)" },
    { value: "2020-01", label: "January 2020 (pre-COVID)" },
  ];
  return starts;
}
