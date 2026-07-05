import Link from "next/link";

export default function Home() {
  return (
    <div className="page-enter">
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-indigo-950/30 via-transparent to-transparent" />
        <div className="mx-auto max-w-4xl px-4 pt-24 pb-20 text-center relative z-10">
          <div className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--surface)] px-4 py-1.5 text-sm text-gray-400 mb-8">
            <span className="inline-block w-2 h-2 rounded-full bg-indigo-500 animate-pulse" />
            Education, not advice
          </div>
          <h1 className="text-5xl sm:text-6xl md:text-7xl font-bold tracking-tight leading-[1.1] mb-6">
            Know yourself.
            <br />
            <span className="bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">
              Then invest.
            </span>
          </h1>
          <p className="text-lg sm:text-xl text-gray-400 max-w-2xl mx-auto mb-10 leading-relaxed">
            Most investing apps start with the market. Mirror starts with you.
            Discover your Financial Personality Type, get a research-grounded
            portfolio framework, and backtest it against real history &mdash;
            before committing a dollar.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/quiz"
              className="inline-flex items-center justify-center px-8 py-4 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-semibold text-lg hover:from-indigo-500 hover:to-purple-500 transition-all shadow-lg shadow-indigo-500/25"
            >
              Take the Assessment
              <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </Link>
            <Link
              href="/methodology"
              className="inline-flex items-center justify-center px-8 py-4 rounded-xl border border-[var(--border)] text-gray-300 font-medium hover:bg-[var(--surface)] transition-colors"
            >
              How it works
            </Link>
          </div>
          <p className="text-sm text-gray-500 mt-6">
            Free &middot; 5-8 minutes &middot; No signup required
          </p>
        </div>
      </section>

      {/* How it works */}
      <section className="mx-auto max-w-5xl px-4 py-20">
        <h2 className="text-3xl font-bold text-center mb-4">How Mirror works</h2>
        <p className="text-gray-400 text-center mb-16 max-w-xl mx-auto">
          Three steps from self-knowledge to a portfolio you can actually hold through a full market cycle.
        </p>
        <div className="grid md:grid-cols-3 gap-8">
          <StepCard
            number="01"
            title="Discover your type"
            description="32 research-grounded questions across four spectrums — risk temperament, origin of capital, decision style, and values orientation — produce one of 16 Financial Personality Types."
          />
          <StepCard
            number="02"
            title="Get your framework"
            description="Combined with your age, goals, and life situation, Mirror's rules engine produces an illustrative portfolio allocation — stocks, bonds, crypto, metals — with a phasing plan."
          />
          <StepCard
            number="03"
            title="Backtest it"
            description='See "what if I&apos;d invested this way 10 years ago" — including the drawdowns, not just the upside. Build conviction before you commit a dollar.'
          />
        </div>
      </section>

      {/* The 4 spectrums */}
      <section className="bg-[var(--surface)] border-y border-[var(--border)]">
        <div className="mx-auto max-w-5xl px-4 py-20">
          <h2 className="text-3xl font-bold text-center mb-4">Four spectrums. Sixteen types.</h2>
          <p className="text-gray-400 text-center mb-16 max-w-xl mx-auto">
            Each spectrum draws on established behavioral-finance research to capture a different dimension of how you relate to money.
          </p>
          <div className="grid sm:grid-cols-2 gap-6">
            <SpectrumCard
              title="Risk Temperament"
              poleA="Guarded"
              poleB="Bold"
              description="How much volatility can you stomach — and still sleep at night?"
              source="Grable & Lytton's financial risk-tolerance scale"
              color="from-blue-500 to-blue-600"
            />
            <SpectrumCard
              title="Origin of Capital"
              poleA="Earned"
              poleB="Passive"
              description="Did you build it from scratch, or did it come to you?"
              source="Barnewall's active/passive investor model (1987)"
              color="from-amber-500 to-orange-500"
            />
            <SpectrumCard
              title="Decision Style"
              poleA="Independent"
              poleB="Consensus"
              description="Do you trust your own research, or do you need the room to agree?"
              source="Bailard, Biehl & Kaiser's Five-Way Model"
              color="from-emerald-500 to-teal-500"
            />
            <SpectrumCard
              title="Values Orientation"
              poleA="Returns-Primary"
              poleB="Values-Primary"
              description="Is your portfolio purely about returns, or does it need to reflect who you are?"
              source="Mirror's own axis (not from a single academic scale)"
              color="from-purple-500 to-pink-500"
            />
          </div>
        </div>
      </section>

      {/* Free vs Paid */}
      <section className="mx-auto max-w-5xl px-4 py-20">
        <h2 className="text-3xl font-bold text-center mb-4">Free to start. Deeper with a subscription.</h2>
        <p className="text-gray-400 text-center mb-16 max-w-xl mx-auto">
          Take the quiz and get your type for free. Unlock backtesting and deeper analytics to build real conviction.
        </p>
        <div className="grid md:grid-cols-2 gap-8 max-w-3xl mx-auto">
          <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-8">
            <p className="text-sm font-medium text-gray-400 mb-2">Free</p>
            <p className="text-3xl font-bold mb-6">$0</p>
            <ul className="space-y-3 text-sm text-gray-300">
              <li className="flex items-start gap-2">
                <span className="text-indigo-400 mt-0.5">&#10003;</span>
                Full Financial Personality Assessment
              </li>
              <li className="flex items-start gap-2">
                <span className="text-indigo-400 mt-0.5">&#10003;</span>
                Your 16-type result with profile
              </li>
              <li className="flex items-start gap-2">
                <span className="text-indigo-400 mt-0.5">&#10003;</span>
                Shareable result card
              </li>
              <li className="flex items-start gap-2">
                <span className="text-indigo-400 mt-0.5">&#10003;</span>
                Basic portfolio recommendation
              </li>
            </ul>
          </div>
          <div className="rounded-2xl border border-indigo-500/50 bg-[var(--surface)] p-8 relative">
            <div className="absolute -top-3 left-8 bg-indigo-600 text-white text-xs font-semibold px-3 py-1 rounded-full">
              Coming Soon
            </div>
            <p className="text-sm font-medium text-indigo-400 mb-2">Mirror Pro</p>
            <p className="text-3xl font-bold mb-6">
              $9<span className="text-lg font-normal text-gray-400">/mo</span>
            </p>
            <ul className="space-y-3 text-sm text-gray-300">
              <li className="flex items-start gap-2">
                <span className="text-indigo-400 mt-0.5">&#10003;</span>
                Everything in Free
              </li>
              <li className="flex items-start gap-2">
                <span className="text-indigo-400 mt-0.5">&#10003;</span>
                Full historical backtesting
              </li>
              <li className="flex items-start gap-2">
                <span className="text-indigo-400 mt-0.5">&#10003;</span>
                Deeper portfolio analytics
              </li>
              <li className="flex items-start gap-2">
                <span className="text-indigo-400 mt-0.5">&#10003;</span>
                Rebalancing suggestions
              </li>
              <li className="flex items-start gap-2">
                <span className="text-indigo-400 mt-0.5">&#10003;</span>
                Compare with a friend
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-4xl px-4 py-16 text-center">
        <h2 className="text-3xl font-bold mb-4">
          Ready to meet your investor self?
        </h2>
        <p className="text-gray-400 mb-8 max-w-lg mx-auto">
          5-8 minutes. No signup. No credit card. Just self-knowledge.
        </p>
        <Link
          href="/quiz"
          className="inline-flex items-center justify-center px-8 py-4 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-semibold text-lg hover:from-indigo-500 hover:to-purple-500 transition-all shadow-lg shadow-indigo-500/25"
        >
          Take the Assessment
        </Link>
      </section>
    </div>
  );
}

function StepCard({ number, title, description }: { number: string; title: string; description: string }) {
  return (
    <div className="card-hover rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-8">
      <span className="text-5xl font-bold text-indigo-500/20">{number}</span>
      <h3 className="text-xl font-semibold mt-2 mb-3">{title}</h3>
      <p className="text-gray-400 text-sm leading-relaxed">{description}</p>
    </div>
  );
}

function SpectrumCard({
  title,
  poleA,
  poleB,
  description,
  source,
  color,
}: {
  title: string;
  poleA: string;
  poleB: string;
  description: string;
  source: string;
  color: string;
}) {
  return (
    <div className="card-hover rounded-2xl border border-[var(--border)] bg-[var(--background)] p-6">
      <div className={`h-1 w-16 rounded-full bg-gradient-to-r ${color} mb-4`} />
      <h3 className="text-lg font-semibold mb-1">{title}</h3>
      <div className="flex items-center gap-3 mb-3">
        <span className="text-sm text-gray-300 font-medium">{poleA}</span>
        <div className={`flex-1 h-1.5 rounded-full bg-gradient-to-r ${color} opacity-40`} />
        <span className="text-sm text-gray-300 font-medium">{poleB}</span>
      </div>
      <p className="text-sm text-gray-400 mb-2">{description}</p>
      <p className="text-xs text-gray-600 italic">{source}</p>
    </div>
  );
}
