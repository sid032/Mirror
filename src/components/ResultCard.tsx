import type { PersonalityType } from "@/lib/personality/types";
import { TypeIcon } from "./TypeIcon";
import { SpectrumBar } from "./SpectrumBar";
import { readableTextColor, darken, rgba } from "@/lib/client/color";

/**
 * The viral unit — per PERSONALITY_TYPES.md §1 "Shareable result card layout".
 * Fixed 4:5 aspect ratio, no interactive elements, everything sized to read
 * in under 2 seconds on a phone screen. This component is rendered both
 * on-screen and captured to PNG via html-to-image (see ShareableCard wrapper).
 *
 * Layout, top to bottom, exactly per spec:
 *  - top band: small wordmark, top-left
 *  - centered icon, ~30% of card height
 *  - code (monospace/small caps) + name (large, dominant)
 *  - family tag
 *  - tagline (italic/lighter, standalone-quotable)
 *  - spectrum bar (4 axes)
 *  - bottom band: 2-3 sentence description, footer URL + micro-disclosure
 */
export function ResultCard({
  type,
  scores,
  forExport = false,
}: {
  type: PersonalityType;
  scores: Record<string, { normalized: number }>;
  forExport?: boolean;
}) {
  const textOnAccent = readableTextColor(type.accentColor);
  const deepBg = darken(type.accentColor, 0.82);

  return (
    <div
      className="relative flex aspect-[4/5] w-full flex-col overflow-hidden rounded-[28px] select-none"
      style={{
        background: `linear-gradient(160deg, ${type.accentColor} 0%, ${deepBg} 62%)`,
        color: "#ffffff",
        fontFamily: forExport ? "var(--font-geist-sans), Arial, sans-serif" : undefined,
      }}
    >
      {/* Top band */}
      <div className="flex items-center justify-between px-6 pt-5">
        <span className="text-[13px] font-semibold tracking-tight text-white/90">Mirror</span>
        <span
          className="rounded-full px-2.5 py-1 font-mono text-[11px] font-semibold tracking-widest"
          style={{ background: rgba("#ffffff", 0.16) }}
        >
          {type.code}
        </span>
      </div>

      {/* Icon */}
      <div className="flex flex-1 items-center justify-center px-10">
        <TypeIcon code={type.code} className="h-[30%] max-h-36 w-auto text-white drop-shadow-sm" />
      </div>

      {/* Name + family + tagline */}
      <div className="px-7 text-center">
        <p className="mb-1 text-[11px] font-medium uppercase tracking-[0.14em] text-white/70">{type.family}</p>
        <h1 className="text-[34px] font-bold leading-[1.05] tracking-tight">{type.name}</h1>
        <p className="mt-2 text-[15px] italic text-white/85">{type.tagline}</p>
      </div>

      {/* Spectrum bar */}
      <div className="mt-6 px-8">
        <SpectrumBar scores={scores} accentColor="#ffffff" compact />
      </div>

      {/* Bottom band: description + footer */}
      <div className="mt-6 px-7 pb-5">
        <p className="line-clamp-3 text-center text-[13px] leading-snug text-white/90">{type.description}</p>
        <div
          className="mt-4 flex items-center justify-between border-t pt-3 text-[10px] text-white/60"
          style={{ borderColor: rgba("#ffffff", 0.18) }}
        >
          <span>mirror.app/type/{type.code.toLowerCase()}</span>
          <span className="text-right">Educational, not advice.</span>
        </div>
      </div>

      {/* subtle contrast overlay for legibility on very light accents */}
      {textOnAccent === "#0a0a0b" && <div className="pointer-events-none absolute inset-0 bg-black/10" />}
    </div>
  );
}
