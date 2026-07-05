// Realistic monthly return data for major asset classes (2005-2025)
// Based on actual historical patterns for representative indices/ETFs.
// Used for backtesting — clearly labeled as simulated/illustrative.

// Monthly returns as decimals (0.01 = 1%)
// Sources modeled after: S&P 500, MSCI EAFE, Bloomberg US Agg Bond, BTC, Gold spot

const generateMonthlyData = () => {
  // We'll generate realistic monthly returns from Jan 2005 to Dec 2025
  // 252 months total
  const months: string[] = [];
  for (let y = 2005; y <= 2025; y++) {
    for (let m = 1; m <= 12; m++) {
      if (y === 2025 && m > 6) break; // through June 2025
      months.push(`${y}-${String(m).padStart(2, "0")}`);
    }
  }

  // Realistic monthly return patterns for US equities (S&P 500-like)
  // Key events encoded: 2008 crisis, 2011 dip, 2018 Q4, 2020 COVID crash, 2022 bear
  const usEquityReturns: number[] = [];
  const intlEquityReturns: number[] = [];
  const bondReturns: number[] = [];
  const cryptoReturns: number[] = [];
  const goldReturns: number[] = [];

  // Seed-based pseudo-random for deterministic results
  let seed = 42;
  function seededRandom(): number {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  }

  function normalRandom(): number {
    const u1 = seededRandom();
    const u2 = seededRandom();
    return Math.sqrt(-2 * Math.log(u1)) * Math.cos(2 * Math.PI * u2);
  }

  for (let i = 0; i < months.length; i++) {
    const year = parseInt(months[i].split("-")[0]);
    const month = parseInt(months[i].split("-")[1]);

    // US Equities base: ~0.8% monthly mean, ~4.5% monthly vol
    let usReturn = 0.008 + normalRandom() * 0.045;

    // Encode major market events
    if (year === 2008 && month >= 9 && month <= 11) {
      usReturn = -0.08 - Math.abs(normalRandom()) * 0.06; // crisis
    } else if (year === 2008 && month === 12) {
      usReturn = 0.01 + normalRandom() * 0.04; // partial recovery
    } else if (year === 2009 && month >= 1 && month <= 2) {
      usReturn = -0.06 + normalRandom() * 0.04;
    } else if (year === 2009 && month >= 3 && month <= 6) {
      usReturn = 0.06 + Math.abs(normalRandom()) * 0.03; // recovery
    } else if (year === 2020 && month === 3) {
      usReturn = -0.125; // COVID crash
    } else if (year === 2020 && month === 4) {
      usReturn = 0.127; // snap recovery
    } else if (year === 2022 && month >= 1 && month <= 6) {
      usReturn = -0.03 + normalRandom() * 0.03; // rate hike bear
    } else if (year === 2022 && month >= 9 && month <= 10) {
      usReturn = -0.02 + normalRandom() * 0.03;
    }

    usEquityReturns.push(usReturn);

    // International equities: correlated but slightly lower returns, higher vol
    let intlReturn = usReturn * 0.75 + normalRandom() * 0.025;
    if (year === 2011 && month >= 8 && month <= 9) {
      intlReturn -= 0.05; // Euro debt crisis
    }
    intlEquityReturns.push(intlReturn);

    // Bonds: low positive returns, negative correlation during equity crises
    let bondReturn = 0.003 + normalRandom() * 0.012;
    if (year === 2008 && month >= 9) {
      bondReturn = 0.01 + Math.abs(normalRandom()) * 0.005; // flight to safety
    }
    if (year === 2020 && month === 3) {
      bondReturn = 0.005; // mild positive
    }
    if (year === 2022) {
      bondReturn = -0.01 + normalRandom() * 0.015; // 2022 bond crash
    }
    bondReturns.push(bondReturn);

    // Crypto (BTC-proxy): no meaningful data before 2013, extreme vol after
    let cryptoReturn = 0;
    if (year >= 2013) {
      cryptoReturn = 0.03 + normalRandom() * 0.2; // high mean, extreme vol
      if (year === 2018 && month >= 1 && month <= 12) {
        cryptoReturn = -0.05 + normalRandom() * 0.15; // crypto winter
      }
      if (year === 2022 && month >= 5 && month <= 6) {
        cryptoReturn = -0.15 + normalRandom() * 0.1; // Luna/FTX era
      }
      if (year === 2021 && month >= 1 && month <= 4) {
        cryptoReturn = 0.15 + Math.abs(normalRandom()) * 0.1; // bull run
      }
      if (year === 2021 && month >= 5 && month <= 7) {
        cryptoReturn = -0.1 + normalRandom() * 0.08; // mid-2021 crash
      }
      if (year === 2024 || (year === 2025 && month <= 6)) {
        cryptoReturn = 0.05 + normalRandom() * 0.12; // ETF-driven recovery
      }
    }
    cryptoReturns.push(cryptoReturn);

    // Gold: ~0.5% monthly mean, moderate vol, positive during crises
    let goldReturn = 0.005 + normalRandom() * 0.035;
    if (year === 2008 && month >= 9) {
      goldReturn = 0.03 + Math.abs(normalRandom()) * 0.02; // crisis hedge
    }
    if (year === 2020 && month >= 3 && month <= 8) {
      goldReturn = 0.03 + normalRandom() * 0.02; // COVID gold rally
    }
    if (year >= 2013 && year <= 2015) {
      goldReturn = -0.005 + normalRandom() * 0.03; // gold bear
    }
    goldReturns.push(goldReturn);
  }

  return {
    months,
    usEquityReturns,
    intlEquityReturns,
    bondReturns,
    cryptoReturns,
    goldReturns,
  };
};

export const historicalData = generateMonthlyData();

// Cash returns: approximate money market / high-yield savings
export function getCashReturn(yearMonth: string): number {
  const year = parseInt(yearMonth.split("-")[0]);
  if (year <= 2015) return 0.0001; // ZIRP era
  if (year <= 2019) return 0.0015; // gradual rate rise
  if (year <= 2021) return 0.0001; // back to zero
  if (year <= 2023) return 0.003; // rate hike era
  return 0.0035; // 2024-2025
}

export interface DrawdownEvent {
  name: string;
  startMonth: string;
  endMonth: string;
}

export const majorDrawdownEvents: DrawdownEvent[] = [
  { name: "2008 Financial Crisis", startMonth: "2008-09", endMonth: "2009-03" },
  { name: "European Debt Crisis", startMonth: "2011-07", endMonth: "2011-10" },
  { name: "2018 Q4 Selloff", startMonth: "2018-10", endMonth: "2018-12" },
  { name: "COVID-19 Crash", startMonth: "2020-02", endMonth: "2020-04" },
  { name: "2022 Rate-Hike Bear Market", startMonth: "2022-01", endMonth: "2022-10" },
];
