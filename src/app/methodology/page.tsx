import Link from "next/link";

export default function MethodologyPage() {
  return (
    <div className="page-enter min-h-screen">
      <div className="mx-auto max-w-3xl px-4 py-12">
        <h1 className="text-3xl sm:text-4xl font-bold mb-3">Methodology</h1>
        <p className="text-gray-400 mb-10 text-lg">
          How Mirror&apos;s Financial Personality Assessment works, what it draws on, and what it
          doesn&apos;t claim.
        </p>

        {/* Honest framing */}
        <div className="rounded-xl bg-indigo-950/30 border border-indigo-800/30 px-4 py-4 mb-10">
          <h3 className="text-sm font-semibold text-indigo-300 mb-2">Upfront disclosure</h3>
          <p className="text-sm text-gray-300 leading-relaxed">
            Mirror&apos;s assessment is a <strong>synthesis</strong>, not a single validated
            psychometric instrument. It combines insights from four separate, independently-published
            lines of behavioral-finance research into a 16-type framework inspired by the
            MBTI format for memorability and shareability. The 16-type packaging itself has
            not been independently validated as a single instrument. We state this plainly
            because we believe transparency about methodology is more trustworthy than
            overstating scientific backing.
          </p>
        </div>

        {/* The 4 spectrums */}
        <h2 className="text-2xl font-bold mb-6">The four spectrums</h2>

        <div className="space-y-8 mb-12">
          <SpectrumSection
            title="Risk Temperament"
            poles="Guarded (G) — Bold (B)"
            source="Grable & Lytton's 13-item financial risk-tolerance scale"
            validation="Validated instrument with documented Cronbach's alpha of approximately 0.77 across 2007-2013 data per the 15-year retrospective study."
            description="Measures your willingness to accept volatility and potential loss in exchange for higher expected returns. This is the most rigorously validated axis in the assessment and serves as the primary driver of your portfolio's equity/bond allocation."
            color="from-blue-500 to-blue-600"
          />
          <SpectrumSection
            title="Origin of Capital / Locus of Control"
            poles="Earned (E) — Passive (P)"
            source="Barnewall's active/passive two-way investor model (1987)"
            validation="Published behavioral-finance typology with established use in financial planning literature."
            description="Captures whether your relationship to money comes from having personally taken risk to build it (more contrarian, wants control) versus having received or grown it passively (more security-oriented, more likely to defer to consensus). This affects how much control and independence you want over investment decisions."
            color="from-amber-500 to-orange-500"
          />
          <SpectrumSection
            title="Decision Style"
            poles="Independent (I) — Consensus-Seeking (C)"
            source="Bailard, Biehl & Kaiser's Five-Way Model"
            validation="Published behavioral-finance framework. Mirror collapses BB&K's 2-dimensional, 5-type space into a single binary spectrum — this is a simplification for the 4-spectrum architecture, described as 'inspired by' rather than 'based on' BB&K."
            description="Determines whether you make financial decisions autonomously and confidently, or whether you seek validation, consultation, and expert input before acting. This primarily influences how much narrative context and hand-holding your recommendation includes, rather than the numeric allocation itself."
            color="from-emerald-500 to-teal-500"
          />
          <SpectrumSection
            title="Values Orientation"
            poles="Returns-Primary (R) — Values-Primary (V)"
            source="Mirror's own addition"
            validation='This axis is NOT drawn from a single named academic scale. It is informed by the founder&apos;s thesis and observed ESG/thematic investor behavior, not a peer-reviewed instrument. It is the weakest-grounded of the four spectrums and is labeled as such.'
            description="Captures whether you optimize purely for financial outcome or want your portfolio's composition to reflect personal and ethical values, even at some cost to expected return. Values-Primary types see ESG-screened alternatives where available."
            color="from-purple-500 to-pink-500"
          />
        </div>

        {/* 16 types */}
        <h2 className="text-2xl font-bold mb-3">Why 16 types?</h2>
        <p className="text-sm text-gray-300 leading-relaxed mb-4">
          Four binary spectrums (G/B &times; E/P &times; I/C &times; R/V) produce 16 combinations.
          This structure is a deliberate homage to the MBTI framework for shareability and
          legibility — people find a 4-letter code with a memorable name more engaging than a
          percentile score.
        </p>
        <p className="text-sm text-gray-400 leading-relaxed mb-10">
          The tradeoff is explicit: fewer types (e.g., Pompian&apos;s 4 Behavioral Investor Types)
          may be more defensible academically; 16 types offer better shareability but a thinner
          statistical basis per type. Mirror has chosen to optimize for engagement and
          self-recognition while being transparent about this choice.
        </p>

        {/* Recommendation engine */}
        <h2 className="text-2xl font-bold mb-3">The recommendation engine</h2>
        <p className="text-sm text-gray-300 leading-relaxed mb-4">
          Mirror uses a <strong>deterministic, rules-based</strong> engine — not an AI or machine
          learning model. The same type + same inputs always produces the same output. This is
          a deliberate choice: a rules engine is auditable, testable, and reproducible, which
          strengthens the &ldquo;educational content, not individualized advice&rdquo; posture.
        </p>
        <div className="rounded-xl bg-[var(--surface)] border border-[var(--border)] p-4 mb-4">
          <h4 className="text-sm font-semibold mb-2">How inputs map to output:</h4>
          <ul className="space-y-2 text-sm text-gray-300">
            <li>
              <strong className="text-gray-200">Risk Temperament</strong> is the primary driver of equity/bond/crypto weighting bands.
            </li>
            <li>
              <strong className="text-gray-200">Time horizon</strong> (derived from age + goal) modulates the risk-driven band — a Bold type with a 3-year horizon gets pulled toward more conservative weighting.
            </li>
            <li>
              <strong className="text-gray-200">Values Orientation</strong> determines whether ESG-screened holdings are surfaced.
            </li>
            <li>
              <strong className="text-gray-200">Decision Style + Origin</strong> primarily influence the narrative framing depth, not the numeric allocation.
            </li>
          </ul>
        </div>
        <p className="text-sm text-gray-400 leading-relaxed mb-10">
          The output includes: target asset-class allocation (percentages), illustrative example
          holdings (broad categories, not specific ticker recommendations), phasing/DCA guidance,
          and a written rationale tying the output to your type and inputs.
        </p>

        {/* Backtest */}
        <h2 className="text-2xl font-bold mb-3">Backtesting</h2>
        <p className="text-sm text-gray-300 leading-relaxed mb-4">
          The backtest feature simulates how your recommended portfolio allocation would have
          performed using historical return data for representative asset classes. It deliberately
          includes drawdown periods and &ldquo;what it would have felt like&rdquo; context for major
          market events — because the point is to build resilience, not just show a happy-path
          return line.
        </p>
        <div className="rounded-xl bg-amber-950/30 border border-amber-800/30 px-4 py-3 mb-10">
          <p className="text-xs text-amber-200/70">
            <strong>Backtest limitations:</strong> Simulated/backtested performance does not
            represent actual investment results. Inherent limitations include survivorship bias
            in index construction, hindsight bias in asset selection, and data-availability gaps
            — particularly for crypto assets (meaningful data for most tokens only goes back a
            few years) and precious metals (spot price vs. ETF proxy divergence). The simulation
            does not account for trading costs, taxes, or fund expense ratios.
          </p>
        </div>

        {/* What Mirror is not */}
        <h2 className="text-2xl font-bold mb-3">What Mirror is not</h2>
        <ul className="space-y-3 text-sm text-gray-300 mb-10">
          <li className="flex items-start gap-2">
            <span className="text-red-400 mt-0.5 shrink-0">&times;</span>
            <span>
              <strong>Not a registered investment adviser.</strong> Mirror is not registered
              with the SEC or any state regulator as an investment adviser.
            </span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-red-400 mt-0.5 shrink-0">&times;</span>
            <span>
              <strong>Not individualized investment advice.</strong> Portfolio suggestions are
              illustrative and generic — built from your inputs, but not tailored fiduciary
              advice.
            </span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-red-400 mt-0.5 shrink-0">&times;</span>
            <span>
              <strong>Not a brokerage or custodian.</strong> Mirror never touches your money
              or executes trades. You act on your own accounts at your own discretion.
            </span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-red-400 mt-0.5 shrink-0">&times;</span>
            <span>
              <strong>Not a validated psychometric instrument.</strong> The 16-type framework
              is a novel synthesis for accessibility, not a peer-reviewed scale.
            </span>
          </li>
        </ul>

        {/* CTA */}
        <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-8 text-center">
          <h2 className="text-2xl font-bold mb-3">Ready to find your type?</h2>
          <p className="text-gray-400 mb-6">32 questions. 5-8 minutes. No signup required.</p>
          <Link
            href="/quiz"
            className="inline-flex items-center justify-center px-8 py-4 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-semibold hover:from-indigo-500 hover:to-purple-500 transition-all"
          >
            Take the Assessment
          </Link>
        </div>
      </div>
    </div>
  );
}

function SpectrumSection({
  title,
  poles,
  source,
  validation,
  description,
  color,
}: {
  title: string;
  poles: string;
  source: string;
  validation: string;
  description: string;
  color: string;
}) {
  return (
    <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6">
      <div className={`h-1 w-12 rounded-full bg-gradient-to-r ${color} mb-4`} />
      <h3 className="text-lg font-semibold mb-1">{title}</h3>
      <p className="text-sm text-gray-400 font-mono mb-3">{poles}</p>
      <p className="text-sm text-gray-300 leading-relaxed mb-3">{description}</p>
      <div className="rounded-lg bg-[var(--background)] p-3">
        <p className="text-xs text-gray-500">
          <strong className="text-gray-400">Source:</strong> {source}
        </p>
        <p className="text-xs text-gray-500 mt-1">
          <strong className="text-gray-400">Validation status:</strong> {validation}
        </p>
      </div>
    </div>
  );
}
