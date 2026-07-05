import Link from "next/link";
import { PERSONALITY_TYPES } from "@/lib/personality/types";
import { TypeIcon } from "@/components/TypeIcon";

const SAMPLE_CODES = ["BEIR", "GEIV", "BPCR", "GPIR"] as const;

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col">
      <div className="mx-auto flex w-full max-w-5xl flex-1 flex-col px-6 pb-16 pt-8 sm:pt-12">
        <header className="flex items-center justify-between">
          <span className="text-lg font-semibold tracking-tight">Mirror</span>
          <Link
            href="/quiz"
            className="rounded-full border border-white/15 px-4 py-1.5 text-sm font-medium text-white/80 transition hover:bg-white/10"
          >
            Take the quiz
          </Link>
        </header>

        {/* Hero */}
        <section className="mt-16 flex flex-col items-center text-center sm:mt-24">
          <span className="rounded-full bg-white/10 px-3 py-1 text-xs font-medium text-white/70">
            5 minutes. No login. No judgment.
          </span>
          <h1 className="mt-6 max-w-3xl text-4xl font-bold leading-[1.08] tracking-tight sm:text-6xl">
            You don&apos;t need another hot tip.
            <br />
            You need to know <span className="text-orange-400">what you actually are.</span>
          </h1>
          <p className="mt-6 max-w-xl text-balance text-base text-white/60 sm:text-lg">
            Chasing signals — a guru, a subreddit, a friend&apos;s cousin&apos;s crypto pick — is why the plan falls
            apart the second things get scary. Mirror starts somewhere sturdier: who you are as an investor. Then it
            builds a real plan from that, and shows you how it would&apos;ve actually held up.
          </p>
          <Link
            href="/quiz"
            className="mt-9 rounded-full bg-white px-8 py-4 text-base font-semibold text-neutral-900 shadow-lg shadow-white/10 transition hover:bg-white/90"
          >
            Find your type →
          </Link>
          <p className="mt-3 text-xs text-white/40">Free. Takes about 5–8 minutes. See your result instantly.</p>
        </section>

        {/* Sample types strip */}
        <section className="mt-20">
          <p className="text-center text-xs font-medium uppercase tracking-[0.16em] text-white/40">
            16 types. Pick a lane.
          </p>
          <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {SAMPLE_CODES.map((code) => {
              const t = PERSONALITY_TYPES[code];
              return (
                <Link
                  key={code}
                  href={`/type/${code.toLowerCase()}`}
                  className="group flex flex-col items-center gap-3 rounded-2xl border border-white/10 p-5 text-center transition hover:border-white/25"
                  style={{ background: `${t.accentColor}1a` }}
                >
                  <TypeIcon code={code} className="h-10 w-10" style={{ color: t.accentColor }} />
                  <div>
                    <p className="font-mono text-[11px] tracking-widest text-white/50">{t.code}</p>
                    <p className="text-sm font-semibold">{t.name}</p>
                  </div>
                </Link>
              );
            })}
          </div>
        </section>

        {/* How it works */}
        <section className="mt-24 grid gap-6 sm:grid-cols-3">
          {[
            {
              step: "01",
              title: "Take the quiz",
              body: "28 quick questions across 4 spectrums — risk, where your money came from, how you decide, what it should stand for.",
            },
            {
              step: "02",
              title: "Get your type",
              body: "One of 16 types, instantly. Free, shareable, no account needed to see it.",
            },
            {
              step: "03",
              title: "See the plan",
              body: "A real allocation, illustrative holdings, and a backtest showing what it would've felt like to actually hold it.",
            },
          ].map((s) => (
            <div key={s.step} className="rounded-2xl border border-white/10 p-6">
              <span className="font-mono text-sm text-white/30">{s.step}</span>
              <h3 className="mt-3 text-lg font-semibold">{s.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-white/60">{s.body}</p>
            </div>
          ))}
        </section>

        <section className="mt-20 rounded-2xl border border-white/10 bg-white/[0.03] p-6 text-center sm:p-8">
          <p className="mx-auto max-w-2xl text-sm leading-relaxed text-white/50">
            Mirror&apos;s quiz draws on real behavioral-finance research (Grable &amp; Lytton&apos;s validated
            risk-tolerance scale, Barnewall&apos;s active/passive model, Bailard-Biehl-Kaiser) synthesized into a
            16-type framework built for clarity, not clinical precision. It&apos;s education, not individualized
            advice — see the methodology and disclosures throughout.
          </p>
        </section>

        <footer className="mt-16 flex flex-col items-center gap-2 text-center text-[11px] text-white/30">
          <p>
            Mirror is not a registered investment adviser. Nothing here is individualized investment, legal, or tax
            advice. Consult a licensed professional before making financial decisions.
          </p>
          <p>© {new Date().getFullYear()} Mirror.</p>
        </footer>
      </div>
    </main>
  );
}
