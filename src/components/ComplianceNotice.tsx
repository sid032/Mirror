/**
 * Persistent, unavoidable compliance disclosure, per PRD §9. Must appear on
 * every recommendation/backtest screen (not buried in a footer link only).
 * Kept in its own component so the exact required language lives in one
 * place and can't drift between screens.
 */

const CORE_DISCLOSURE =
  "This is educational content, not individualized investment advice. Mirror is not a registered investment adviser. Past performance does not guarantee future results. Consult a licensed advisor for individualized advice.";

export function ComplianceNotice({
  variant = "block",
  extra,
}: {
  variant?: "block" | "inline";
  extra?: string;
}) {
  if (variant === "inline") {
    return (
      <p className="text-[11px] leading-snug text-neutral-500">
        {CORE_DISCLOSURE}
        {extra ? ` ${extra}` : ""}
      </p>
    );
  }

  return (
    <div className="rounded-xl border border-amber-400/20 bg-amber-400/[0.06] px-4 py-3 text-xs leading-relaxed text-amber-100/80">
      <p className="font-medium text-amber-200/90">Not financial advice</p>
      <p className="mt-1">{CORE_DISCLOSURE}</p>
      {extra ? <p className="mt-2 text-amber-100/70">{extra}</p> : null}
    </div>
  );
}

export { CORE_DISCLOSURE };
