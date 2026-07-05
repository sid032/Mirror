/**
 * Encodes/decodes a minimal quiz result payload into a URL-safe string, so a
 * "compare with a friend" link can carry one person's result without any
 * backend storage (per the narrow MVP scope for the compare mechanic).
 */

import type { PersonalityCode } from "@/lib/personality/types";
import type { SpectrumId } from "@/lib/personality/spectrums";
import { SPECTRUM_ORDER } from "@/lib/personality/spectrums";

export interface SharedResultPayload {
  code: PersonalityCode;
  /** Normalized 0-100 scores in SPECTRUM_ORDER order, rounded to whole numbers. */
  n: number[];
}

export function encodeSharedResult(
  code: PersonalityCode,
  scores: Record<SpectrumId, { normalized: number }>,
): string {
  const n = SPECTRUM_ORDER.map((id) => Math.round(scores[id].normalized));
  const payload: SharedResultPayload = { code, n };
  const json = JSON.stringify(payload);
  const base64 = typeof window === "undefined" ? Buffer.from(json, "utf-8").toString("base64") : window.btoa(json);
  return base64.replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

export function decodeSharedResult(encoded: string): SharedResultPayload | null {
  try {
    const base64 = encoded.replace(/-/g, "+").replace(/_/g, "/");
    const padded = base64 + "=".repeat((4 - (base64.length % 4)) % 4);
    const json = typeof window === "undefined" ? Buffer.from(padded, "base64").toString("utf-8") : window.atob(padded);
    const payload = JSON.parse(json) as SharedResultPayload;
    if (!payload.code || !Array.isArray(payload.n) || payload.n.length !== SPECTRUM_ORDER.length) return null;
    return payload;
  } catch {
    return null;
  }
}
