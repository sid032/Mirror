import { NextRequest, NextResponse } from "next/server";
import { scoreQuiz } from "@/lib/quiz/scoring";
import { getPersonalityType } from "@/lib/personality/types";
import type { QuizResponse } from "@/lib/quiz/questionTypes";

/**
 * POST /api/quiz/score
 *
 * Request body: { responses: QuizResponse[] }
 *   QuizResponse = { questionId: string; value: 1|2|3|4|5 | "A" | "B" }
 *
 * Response body: {
 *   code: PersonalityCode;
 *   scores: Record<SpectrumId, SpectrumScore>;
 *   type: PersonalityType;
 * }
 */
export async function POST(req: NextRequest) {
  let body: { responses?: QuizResponse[] };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body." }, { status: 400 });
  }

  if (!Array.isArray(body.responses)) {
    return NextResponse.json({ error: "`responses` must be an array of { questionId, value }." }, { status: 400 });
  }

  const result = scoreQuiz(body.responses);
  const type = getPersonalityType(result.code);

  return NextResponse.json({ code: result.code, scores: result.scores, type });
}
