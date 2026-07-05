import { NextRequest, NextResponse } from "next/server";
import { runBacktest } from "@/lib/backtest/engine";
import { SYNTHETIC_DATA_DISCLAIMER, DATA_START_MONTH, DATA_END_MONTH } from "@/lib/backtest/data";
import type { AllocationPercent } from "@/lib/recommendation/allocationBands";

/**
 * POST /api/backtest
 *
 * Request body: {
 *   allocation: { stocks: number; bonds: number; crypto: number; metals: number }; // must sum to 100
 *   startDate: string; // "YYYY-MM" or "YYYY-MM-DD"
 *   initialAmount: number;
 *   monthlyContribution?: number;
 * }
 *
 * Response body: {
 *   result: BacktestResult; // see src/lib/backtest/engine.ts
 *   disclaimer: string; // SYNTHETIC_DATA_DISCLAIMER — must be rendered alongside any backtest output
 * }
 */
export async function POST(req: NextRequest) {
  let body: {
    allocation?: AllocationPercent;
    startDate?: string;
    initialAmount?: number;
    monthlyContribution?: number;
  };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body." }, { status: 400 });
  }

  const { allocation, startDate, initialAmount, monthlyContribution } = body;

  if (!allocation || ["stocks", "bonds", "crypto", "metals"].some((k) => typeof allocation[k as keyof AllocationPercent] !== "number")) {
    return NextResponse.json({ error: "`allocation` must include numeric stocks, bonds, crypto, metals." }, { status: 400 });
  }
  const allocationSum = allocation.stocks + allocation.bonds + allocation.crypto + allocation.metals;
  if (Math.abs(allocationSum - 100) > 0.5) {
    return NextResponse.json({ error: `\`allocation\` must sum to 100 (got ${allocationSum}).` }, { status: 400 });
  }

  if (!startDate || typeof startDate !== "string") {
    return NextResponse.json({ error: `\`startDate\` is required, in "YYYY-MM" format, between ${DATA_START_MONTH} and ${DATA_END_MONTH}.` }, { status: 400 });
  }

  if (typeof initialAmount !== "number" || initialAmount <= 0) {
    return NextResponse.json({ error: "`initialAmount` must be a positive number." }, { status: 400 });
  }

  try {
    const result = runBacktest({ allocation, startDate, initialAmount, monthlyContribution });
    return NextResponse.json({ result, disclaimer: SYNTHETIC_DATA_DISCLAIMER });
  } catch (err) {
    return NextResponse.json({ error: err instanceof Error ? err.message : "Backtest failed." }, { status: 400 });
  }
}
