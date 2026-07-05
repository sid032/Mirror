import { NextRequest, NextResponse } from "next/server";
import { generateRecommendation } from "@/lib/recommendation/engine";
import { ALL_PERSONALITY_CODES } from "@/lib/personality/types";
import type { PersonalityCode } from "@/lib/personality/types";
import type { PersonalizedInputs } from "@/lib/inputs/personalizedInputs";

/**
 * POST /api/recommendation
 *
 * Request body: { type: PersonalityCode; inputs: PersonalizedInputs }
 *
 * Response body: Recommendation (see src/lib/recommendation/engine.ts)
 *
 * This wraps the pure function `generateRecommendation(type, inputs)` —
 * frontend can also import and call that function directly from a server
 * component/action if an HTTP round-trip isn't needed.
 */
export async function POST(req: NextRequest) {
  let body: { type?: PersonalityCode; inputs?: PersonalizedInputs };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body." }, { status: 400 });
  }

  if (!body.type || !ALL_PERSONALITY_CODES.includes(body.type)) {
    return NextResponse.json({ error: `\`type\` must be one of: ${ALL_PERSONALITY_CODES.join(", ")}` }, { status: 400 });
  }

  if (!body.inputs || typeof body.inputs.age !== "number" || !body.inputs.financialGoal) {
    return NextResponse.json({ error: "`inputs` is missing required fields (at minimum: age, financialGoal)." }, { status: 400 });
  }

  const recommendation = generateRecommendation(body.type, body.inputs);
  return NextResponse.json(recommendation);
}
