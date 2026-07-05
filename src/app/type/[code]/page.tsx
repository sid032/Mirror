import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ALL_PERSONALITY_CODES, PERSONALITY_TYPES, FAMILIES } from "@/lib/personality/types";
import type { PersonalityCode } from "@/lib/personality/types";
import { TypeIcon } from "@/components/TypeIcon";
import { rgba } from "@/lib/client/color";

/**
 * Public, unauthenticated result-view route per PRD §5.1's SEO/growth
 * requirement: someone who receives a shared card/link can see what a type
 * means without taking the quiz themselves.
 */

export function generateStaticParams() {
  return ALL_PERSONALITY_CODES.map((code) => ({ code: code.toLowerCase() }));
}

function resolveCode(raw: string): PersonalityCode | null {
  const upper = raw.toUpperCase();
  return (ALL_PERSONALITY_CODES as string[]).includes(upper) ? (upper as PersonalityCode) : null;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ code: string }>;
}): Promise<Metadata> {
  const { code: rawCode } = await params;
  const code = resolveCode(rawCode);
  if (!code) return {};
  const type = PERSONALITY_TYPES[code];
  const title = `${type.name} (${type.code}) — Mirror financial personality type`;
  const description = `${type.tagline} ${type.description}`;
  return {
    title,
    description,
    openGraph: { title, description },
    twitter: { card: "summary", title, description },
  };
}

export default async function TypePage({ params }: { params: Promise<{ code: string }> }) {
  const { code: rawCode } = await params;
  const code = resolveCode(rawCode);
  if (!code) notFound();

  const type = PERSONALITY_TYPES[code];
  const family = FAMILIES[type.family];

  return (
    <main className="flex min-h-screen flex-col items-center px-6 py-10">
      <div className="w-full max-w-lg">
        <div className="flex items-center justify-between">
          <Link href="/" className="text-sm font-semibold text-white/70 hover:text-white">
            Mirror
          </Link>
          <Link href="/quiz" className="text-sm text-white/50 underline underline-offset-4 hover:text-white/80">
            Take the quiz
          </Link>
        </div>

        <div
          className="mt-8 flex flex-col items-center rounded-[28px] border border-white/10 px-8 py-10 text-center"
          style={{ background: rgba(type.accentColor, 0.16) }}
        >
          <TypeIcon code={type.code} className="h-20 w-20" style={{ color: type.accentColor }} />
          <p className="mt-6 font-mono text-xs tracking-[0.2em] text-white/50">{type.code}</p>
          <h1 className="mt-2 text-4xl font-bold tracking-tight">{type.name}</h1>
          <p className="mt-1 text-xs font-medium uppercase tracking-[0.14em]" style={{ color: type.accentColor }}>
            {type.family}
          </p>
          <p className="mt-4 text-lg italic text-white/80">{type.tagline}</p>
        </div>

        <p className="mt-8 text-[15px] leading-relaxed text-white/80">{type.description}</p>

        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-5">
            <p className="text-xs font-semibold uppercase tracking-wide text-white/40">Strength</p>
            <p className="mt-2 text-sm leading-relaxed text-white/75">{type.strength}</p>
          </div>
          <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-5">
            <p className="text-xs font-semibold uppercase tracking-wide text-white/40">Blind spot</p>
            <p className="mt-2 text-sm leading-relaxed text-white/75">{type.blindSpot}</p>
          </div>
        </div>

        <div className="mt-6 rounded-2xl border border-white/10 p-5">
          <p className="text-xs font-semibold uppercase tracking-wide text-white/40">{type.family} family</p>
          <p className="mt-2 text-sm leading-relaxed text-white/60">{family.dominantTemperament}</p>
        </div>

        <Link
          href="/quiz"
          className="mt-10 block rounded-full bg-white px-6 py-4 text-center text-base font-semibold text-neutral-900 transition hover:bg-white/90"
        >
          Find out if you&apos;re a {type.name} →
        </Link>

        <p className="mt-6 text-center text-[11px] leading-relaxed text-white/30">
          Mirror&apos;s quiz synthesizes several behavioral-finance frameworks into a 16-type model built for
          clarity, not clinical precision. This page is educational content, not individualized investment advice.
        </p>

        <OtherTypesGrid current={code} />
      </div>
    </main>
  );
}

function OtherTypesGrid({ current }: { current: PersonalityCode }) {
  const others = ALL_PERSONALITY_CODES.filter((c) => c !== current);
  return (
    <div className="mt-14">
      <p className="text-xs font-medium uppercase tracking-[0.14em] text-white/40">All 16 types</p>
      <div className="mt-4 grid grid-cols-4 gap-2">
        {others.map((c) => {
          const t = PERSONALITY_TYPES[c];
          return (
            <Link
              key={c}
              href={`/type/${c.toLowerCase()}`}
              className="flex flex-col items-center gap-1.5 rounded-xl border border-white/10 p-3 text-center transition hover:border-white/25"
              style={{ background: rgba(t.accentColor, 0.1) }}
            >
              <TypeIcon code={c} className="h-6 w-6" style={{ color: t.accentColor }} />
              <span className="font-mono text-[9px] tracking-widest text-white/50">{t.code}</span>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
