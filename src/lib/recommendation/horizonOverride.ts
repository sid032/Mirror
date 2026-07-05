import type { AllocationPercent } from "./allocationBands";
import type { TimeHorizonBand } from "./timeHorizon";

/**
 * ============================================================================
 * HORIZON-OVERRIDE RULE — flagged by PRD §5.3 / §8.5 as "the single most
 * consequential design decision in the whole recommendation engine." This is
 * an explicit, visible, documented rule for MVP — not a black box — so it can
 * be reviewed/replaced by someone with portfolio-construction expertise
 * without needing to reverse-engineer the code.
 * ============================================================================
 *
 * THE RULE:
 * Time horizon can only ever pull an allocation TOWARD safety — it never
 * pulls a Guarded allocation to be MORE aggressive. Horizon is a risk-capacity
 * constraint (can you afford to be wrong), not a risk-appetite booster
 * (Risk Temperament already captures appetite). Concretely:
 *
 *   - `long` horizon (>10y):   no override. The type's base band stands as-is.
 *   - `medium` horizon (5-10y): moderate de-risking. Move 15% of the band's
 *     combined (stocks + crypto) weight into bonds, and cap crypto at 10%
 *     of the portfolio (excess crypto weight is also redirected to bonds).
 *   - `short` horizon (<=4y):  aggressive de-risking. Move 35% of the band's
 *     combined (stocks + crypto) weight into bonds, and cap crypto at 5%.
 *     This is the case PRD §5.3 calls out by name: "a Bold type with a
 *     3-year house-purchase horizon should get pulled toward more
 *     conservative weighting than their type alone suggests."
 *
 * Metals are held constant across horizon adjustments (metals here function
 * as a small, horizon-agnostic diversifier/hedge, not a risk lever).
 *
 * Guarded types still shift meaningfully under a short horizon: the rule
 * de-risks the stocks+crypto weight regardless of starting type, so a
 * Guarded type's stock allocation still moves toward bonds (e.g. a 45/45/0/10
 * base can become 29/61/0/10 at a short horizon) — only the crypto cap is a
 * no-op for Guarded types, since their base crypto is already 0%. The rule is
 * a one-directional safety net (never makes an allocation more aggressive),
 * not a no-op for cautious types.
 */

const DERISK_FACTOR: Record<TimeHorizonBand, number> = {
  long: 0,
  medium: 0.15,
  short: 0.35,
};

const CRYPTO_CAP: Record<TimeHorizonBand, number> = {
  long: Infinity,
  medium: 10,
  short: 5,
};

export function applyHorizonOverride(base: AllocationPercent, horizon: TimeHorizonBand): AllocationPercent {
  const deriskFactor = DERISK_FACTOR[horizon];
  const cryptoCap = CRYPTO_CAP[horizon];

  if (deriskFactor === 0 && cryptoCap === Infinity) {
    return { ...base };
  }

  const riskWeight = base.stocks + base.crypto;
  const shiftToBonds = riskWeight * deriskFactor;

  // Shift proportionally out of stocks and crypto based on their share of riskWeight.
  const stocksShare = riskWeight === 0 ? 0 : base.stocks / riskWeight;
  const cryptoShare = riskWeight === 0 ? 0 : base.crypto / riskWeight;

  const stocks = base.stocks - shiftToBonds * stocksShare;
  let crypto = base.crypto - shiftToBonds * cryptoShare;
  let bonds = base.bonds + shiftToBonds;

  // Apply the crypto cap; any excess crypto weight also moves to bonds.
  if (crypto > cryptoCap) {
    const excess = crypto - cryptoCap;
    crypto = cryptoCap;
    bonds += excess;
  }

  const metals = base.metals;

  // Round to whole percentage points and reconcile rounding drift into bonds
  // (bonds is the "safety" bucket, so it's the natural place to absorb ±1pt
  // rounding drift without distorting the risk-relevant classes).
  const rounded = {
    stocks: Math.round(stocks),
    bonds: Math.round(bonds),
    crypto: Math.round(crypto),
    metals: Math.round(metals),
  };
  const total = rounded.stocks + rounded.bonds + rounded.crypto + rounded.metals;
  rounded.bonds += 100 - total;

  return rounded;
}
