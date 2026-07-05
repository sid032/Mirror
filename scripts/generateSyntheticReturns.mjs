// One-off generator for the SYNTHETIC historical monthly returns dataset used
// by src/lib/backtest/data.ts. Not part of the app runtime — run manually
// with `node scripts/generateSyntheticReturns.mjs` to regenerate, then paste
// the output into data.ts. Kept in-repo for transparency/reproducibility.
//
// Approach: for each asset class and each month from 2015-01 to 2026-06, we
// assign a "regime" (normal / crash / recovery / stagflation-ish) based on
// well-known real historical periods, then draw a pseudo-random monthly
// return from a regime-appropriate distribution using a seeded PRNG (mulberry32)
// so the output is reproducible. This is NOT real market data — see
// SYNTHETIC_DATA_DISCLAIMER in data.ts.

function mulberry32(seed) {
  let a = seed;
  return function () {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function gaussian(rand) {
  // Box-Muller
  const u1 = rand() || 1e-9;
  const u2 = rand();
  return Math.sqrt(-2 * Math.log(u1)) * Math.cos(2 * Math.PI * u2);
}

const months = [];
{
  let y = 2015, m = 1;
  while (y < 2026 || (y === 2026 && m <= 6)) {
    months.push(`${y}-${String(m).padStart(2, "0")}`);
    m++;
    if (m > 12) { m = 1; y++; }
  }
}

// Regime tags per month, hand-set to match well-known real historical windows.
// "normal" uses the asset's baseline monthly mean/vol; special regimes override.
function regimeFor(ym) {
  const [yStr, mStr] = ym.split("-");
  const y = Number(yStr), m = Number(mStr);

  // 2015-08 to 2016-02: China devaluation / oil crash equity wobble
  if ((y === 2015 && m >= 8) || (y === 2016 && m <= 2)) return "mild_selloff";
  // 2018-10 to 2018-12: Q4 2018 selloff
  if (y === 2018 && m >= 10) return "mild_selloff";
  // 2020-02 to 2020-03: COVID crash
  if (y === 2020 && (m === 2 || m === 3)) return "crash";
  // 2020-04 to 2020-12: sharp recovery
  if (y === 2020 && m >= 4) return "recovery";
  if (y === 2021) return "bull";
  // 2022 full year: rate-hike bear market for stocks+bonds; crypto winter
  if (y === 2022) return "bear";
  if (y === 2023) return "recovery";
  if (y === 2024) return "bull";
  if (y === 2025) return "normal";
  if (y === 2026) return "normal";
  return "normal";
}

// Per-asset monthly return parameters: [mean, stdev] by regime.
// Calibrated loosely to well-known real annualized behavior; see data.ts header.
const PARAMS = {
  equities: {
    normal: [0.0079, 0.035],      // ~9.9%/yr
    bull: [0.019, 0.03],
    mild_selloff: [-0.015, 0.03],
    crash: [-0.20, 0.06],          // Feb/Mar 2020 style single-month shocks
    recovery: [0.035, 0.05],
    bear: [-0.02, 0.035],          // 2022 grind down
  },
  bonds: {
    normal: [0.0032, 0.008],
    bull: [0.0032, 0.007],
    mild_selloff: [-0.002, 0.01],
    crash: [-0.003, 0.015],
    recovery: [0.0045, 0.009],
    bear: [-0.006, 0.01],          // 2022 rate-hike bond drawdown
  },
  gold: {
    normal: [0.004, 0.03],
    bull: [0.003, 0.028],
    mild_selloff: [0.006, 0.035],  // gold often benefits from equity stress
    crash: [0.01, 0.05],
    recovery: [0.006, 0.035],
    bear: [0.012, 0.03],           // gold held up relatively well in 2022
  },
  bitcoin: {
    normal: [0.03, 0.15],
    bull: [0.12, 0.18],
    mild_selloff: [-0.05, 0.18],
    crash: [-0.30, 0.2],
    recovery: [0.12, 0.2],
    bear: [-0.13, 0.2],            // 2022 crypto winter
  },
};

// Force specific well-known extreme single months to anchor realism.
const OVERRIDES = {
  equities: {
    "2020-01": -0.001,
    "2020-02": -0.084,
    "2020-03": -0.20,
    "2020-04": 0.127,
    "2022-01": -0.052,
    "2022-06": -0.084,
    "2022-09": -0.093,
  },
  bonds: {
    "2022-02": -0.009,
    "2022-04": -0.02,
    "2022-09": -0.022,
    "2022-10": -0.01,
  },
  bitcoin: {
    "2018-11": -0.37,
    "2020-03": -0.25,
    "2021-11": -0.07,
    "2022-05": -0.15,
    "2022-06": -0.38,
    "2022-11": -0.16,
  },
  gold: {
    "2020-03": -0.011,
    "2020-08": 0.006,
  },
};

const result = {};
for (const asset of Object.keys(PARAMS)) {
  const rand = mulberry32(asset.length * 7919 + 1013); // stable per-asset seed
  const series = {};
  for (const ym of months) {
    const regime = regimeFor(ym);
    const [mean, sd] = PARAMS[asset][regime];
    let ret = mean + gaussian(rand) * sd;
    if (OVERRIDES[asset] && OVERRIDES[asset][ym] !== undefined) {
      ret = OVERRIDES[asset][ym];
    }
    series[ym] = Number(ret.toFixed(4));
  }
  result[asset] = series;
}

console.log(JSON.stringify(result));
