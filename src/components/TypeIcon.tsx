import type { PersonalityCode } from "@/lib/personality/types";

/**
 * Single-color line-art icon per type, per PERSONALITY_TYPES.md §1
 * ("Icons are all single-color line/emoji-style marks, never photographic").
 * Simple, bold, legible-at-thumbnail-size SVGs matching each type's icon
 * concept from the data file.
 */

const STROKE = { fill: "none", strokeWidth: 1.75, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };

function Tortoise(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 64 64" {...props}>
      <path {...STROKE} stroke="currentColor" d="M14 38c0-9 8-16 18-16s18 7 18 16c0 6-4 10-9 10H23c-5 0-9-4-9-10Z" />
      <path {...STROKE} stroke="currentColor" d="M20 30c3-2 7-3 12-3s9 1 12 3" />
      <circle cx="46" cy="24" r="4" {...STROKE} stroke="currentColor" />
      <path {...STROKE} stroke="currentColor" d="M44 21c2-2 5-2 6 0M44 27c2 2 5 2 6 0" />
      <path {...STROKE} stroke="currentColor" d="M18 46l-4 5M26 49l-2 6M38 49l2 6M46 46l4 5" />
    </svg>
  );
}

function OakTree(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 64 64" {...props}>
      <circle cx="32" cy="24" r="16" {...STROKE} stroke="currentColor" />
      <path {...STROKE} stroke="currentColor" d="M32 38v20" />
      <path {...STROKE} stroke="currentColor" d="M32 50c-4 2-8 2-12 6M32 50c4 2 8 2 12 6M32 44c-3 2-6 2-9 4M32 44c3 2 6 2 9 4" />
    </svg>
  );
}

function Lighthouse(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 64 64" {...props}>
      <path {...STROKE} stroke="currentColor" d="M27 54h10l-2-34h-6l-2 34Z" />
      <path {...STROKE} stroke="currentColor" d="M25 20h14l-3-8h-8l-3 8Z" />
      <path {...STROKE} stroke="currentColor" d="M32 6v4" />
      <path {...STROKE} stroke="currentColor" d="M22 54h20M14 30l7 3M50 30l-7 3" />
      <path {...STROKE} stroke="currentColor" d="M27 30h10M26 38h12" />
    </svg>
  );
}

function Grove(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 64 64" {...props}>
      <circle cx="20" cy="22" r="10" {...STROKE} stroke="currentColor" />
      <circle cx="40" cy="18" r="12" {...STROKE} stroke="currentColor" />
      <path {...STROKE} stroke="currentColor" d="M20 32v18M40 30v20" />
      <path {...STROKE} stroke="currentColor" d="M12 54h44" />
    </svg>
  );
}

function Shield(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 64 64" {...props}>
      <path {...STROKE} stroke="currentColor" d="M32 8l18 7v14c0 14-9 22-18 27-9-5-18-13-18-27V15l18-7Z" />
      <path {...STROKE} stroke="currentColor" d="M24 31l6 6 11-13" />
    </svg>
  );
}

function Compass(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 64 64" {...props}>
      <circle cx="32" cy="32" r="20" {...STROKE} stroke="currentColor" />
      <path {...STROKE} stroke="currentColor" d="M40 24l-6 12-12 6 6-12 12-6Z" />
      <circle cx="32" cy="32" r="1.5" fill="currentColor" stroke="none" />
    </svg>
  );
}

function BirdNest(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 64 64" {...props}>
      <ellipse cx="32" cy="42" rx="20" ry="8" {...STROKE} stroke="currentColor" />
      <path {...STROKE} stroke="currentColor" d="M14 42c4-3 9-4 18-4s14 1 18 4" />
      <ellipse cx="32" cy="34" rx="8" ry="6" {...STROKE} stroke="currentColor" />
    </svg>
  );
}

function Hearth(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 64 64" {...props}>
      <path {...STROKE} stroke="currentColor" d="M12 30L32 12l20 18" />
      <path {...STROKE} stroke="currentColor" d="M18 28v24h28V28" />
      <path {...STROKE} stroke="currentColor" d="M32 34c-3 3-4 6-2 9 2-1 3-1 4 0 2-3 1-6-2-9Z" />
    </svg>
  );
}

function Torch(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 64 64" {...props}>
      <path {...STROKE} stroke="currentColor" d="M28 30h8l2 24H26l2-24Z" />
      <path {...STROKE} stroke="currentColor" d="M32 6c5 6 8 11 8 16 0 5-3 8-8 8s-8-3-8-8c0-5 3-10 8-16Z" />
    </svg>
  );
}

function Phoenix(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 64 64" {...props}>
      <path {...STROKE} stroke="currentColor" d="M32 12c4 6 4 12 0 18-4-6-4-12 0-18Z" />
      <path {...STROKE} stroke="currentColor" d="M32 26c10-2 18 2 22 10-9 1-16-1-22-10ZM32 26c-10-2-18 2-22 10 9 1 16-1 22-10Z" />
      <path {...STROKE} stroke="currentColor" d="M32 26v26M26 52c2-4 4-6 6-6s4 2 6 6" />
    </svg>
  );
}

function Megaphone(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 64 64" {...props}>
      <path {...STROKE} stroke="currentColor" d="M10 26v12l10 3V23l-10 3Z" />
      <path {...STROKE} stroke="currentColor" d="M20 23l24-9v36l-24-9" />
      <path {...STROKE} stroke="currentColor" d="M17 38l3 12h6l-3-11" />
      <path {...STROKE} stroke="currentColor" d="M48 24c3 3 3 13 0 16" />
    </svg>
  );
}

function Banner(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 64 64" {...props}>
      <path {...STROKE} stroke="currentColor" d="M32 8v40" />
      <path {...STROKE} stroke="currentColor" d="M32 12h18v16H32" />
      <path {...STROKE} stroke="currentColor" d="M20 54h24" />
    </svg>
  );
}

function Comet(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 64 64" {...props}>
      <circle cx="42" cy="22" r="7" {...STROKE} stroke="currentColor" />
      <path {...STROKE} stroke="currentColor" d="M37 27L14 50M41 30l-16 16M45 26l-10 22" />
    </svg>
  );
}

function Fox(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 64 64" {...props}>
      <path {...STROKE} stroke="currentColor" d="M18 16l6 12M46 16l-6 12" />
      <path {...STROKE} stroke="currentColor" d="M32 20c11 0 17 9 17 18 0 9-8 14-17 14s-17-5-17-14c0-9 6-18 17-18Z" />
      <path {...STROKE} stroke="currentColor" d="M32 36l-5 8h10l-5-8Z" />
      <circle cx="25" cy="30" r="1.5" fill="currentColor" stroke="none" />
      <circle cx="39" cy="30" r="1.5" fill="currentColor" stroke="none" />
    </svg>
  );
}

function Rocket(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 64 64" {...props}>
      <path {...STROKE} stroke="currentColor" d="M32 8c7 6 10 16 10 24s-4 12-10 16c-6-4-10-8-10-16s3-18 10-24Z" />
      <circle cx="32" cy="26" r="4" {...STROKE} stroke="currentColor" />
      <path {...STROKE} stroke="currentColor" d="M22 40l-6 10M42 40l6 10M26 50h12" />
    </svg>
  );
}

function Sparkler(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 64 64" {...props}>
      <path {...STROKE} stroke="currentColor" d="M32 8v10M32 46v10M8 32h10M46 32h10M15 15l7 7M42 42l7 7M49 15l-7 7M22 42l-7 7" />
      <circle cx="32" cy="32" r="6" {...STROKE} stroke="currentColor" />
    </svg>
  );
}

const ICONS: Record<PersonalityCode, (props: React.SVGProps<SVGSVGElement>) => React.JSX.Element> = {
  GEIR: Tortoise,
  GEIV: OakTree,
  GECR: Lighthouse,
  GECV: Grove,
  GPIR: Shield,
  GPIV: Compass,
  GPCR: BirdNest,
  GPCV: Hearth,
  BEIR: Torch,
  BEIV: Phoenix,
  BECR: Megaphone,
  BECV: Banner,
  BPIR: Comet,
  BPIV: Fox,
  BPCR: Rocket,
  BPCV: Sparkler,
};

export function TypeIcon({
  code,
  className,
  style,
}: {
  code: PersonalityCode;
  className?: string;
  style?: React.CSSProperties;
}) {
  const Icon = ICONS[code];
  return <Icon className={className} style={style} />;
}
