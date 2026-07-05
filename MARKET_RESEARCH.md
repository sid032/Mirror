# Mirror — Market Research

Last updated: 2026-07-05
Owner: Product

---

## 1. Purpose of this document

Ground Mirror's strategy in three questions: (1) is there an actual gap in the competitive landscape, (2) is the market big enough to matter, (3) what could kill this specific bet. This is a wedge-market analysis for a company that doesn't exist yet — treat the sizing as directional, not diligence-grade.

---

## 2. Competitive landscape

### 2a. Robo-advisors / automated portfolio tools

| Player | Fee | Minimum | Tax-loss harvesting | Personalization basis |
|---|---|---|---|---|
| Betterment | 0.25%/yr (or $4/mo under a balance threshold) | $0 | Yes, automated | Age, goal, stated risk tolerance (short questionnaire) |
| Wealthfront | 0.25%/yr | $500 | Yes, automated; direct indexing (stock-level TLH) unlocks at $100k | Age, goal, stated risk tolerance; strongest tax-optimization engine of the three |
| M1 Finance | $0 (or $3/mo "Plus") | $100 | No | User builds/selects their own "pie" (custom or expert-built), so personalization is manual, not inferred |

**How they compete today:** on fee basis points, tax efficiency, and account minimums — a race to the bottom on cost that has been largely won (0.25% is now the default price point across the category, per multiple 2025-2026 comparisons). Differentiation has moved to tax mechanics (Wealthfront's direct indexing) and breadth of account types (cash management, IRAs, 529s).

**The onboarding questionnaire is the tell.** All three intake flows ask 5-10 questions about goals, time horizon, and a self-reported risk-tolerance number (e.g., "how would you react if your portfolio dropped 10% in a month?"). This is functionally a thin, single-use version of what Grable & Lytton built as a validated 13-item psychometric instrument — deployed once, at signup, to set an asset allocation, then discarded. None of the three surface it back to the user as an identity artifact, let alone a shareable one. The output is an allocation percentage, not self-knowledge. **This is the gap**: robo-advisors answer "what allocation should I hold" computationally; they never build the user's internal case for *why*, so there's nothing to fall back on when the number drops.

**Regulatory note:** Both Wealthfront (2018, $250K) and Betterment (2025, $9M) have been fined by the SEC — not for the advice itself, but for misrepresenting how their automated tax-loss harvesting worked. This is a live reminder that once you're registered as an RIA and making automated portfolio decisions on a client's behalf, the SEC will hold marketing claims to a fiduciary standard. It's also the direct rationale for Mirror's locked non-custodial, education-only posture in v1 — the moment Mirror executes trades or gives individualized advice, this liability class becomes Mirror's problem too.

### 2b. Values-aligned / thematic investing products

ESG screeners (funds/platforms that filter or tilt a portfolio by environmental/social/governance criteria) and thematic ETF platforms (clean energy, gender diversity, etc.) are the closest existing attempt at "invest your values." Two independent, current data points on where this category stands:

- Sustainable funds recorded their first full year of net outflows in 2025 — roughly $84B withdrawn from ESG strategies globally — though Morningstar attributes a meaningful share to UK institutional reallocation out of pooled vehicles rather than genuine investor abandonment.
- In the US specifically, ESG funds have seen 14 consecutive months of net outflows as of early 2026, compounding a politicized backlash that intensified after the 2024 election cycle. Thematic sub-categories are worse off — of 33 global biodiversity-themed funds tracked by Morningstar, six have already closed.

**Why this is a gap, not a competitor:** ESG/thematic products treat "values" as a *filter applied to a universe of assets* (exclude fossil fuels, tilt toward diversity metrics) — a values-as-screen model that is one-dimensional, politically coded, and doesn't touch risk temperament, time horizon, or behavioral tendencies at all. It answers "what do I exclude," not "who am I as an investor and what follows from that." The recent outflows are partly a referendum on the *politicization* of that one axis, not evidence that identity-driven investing is a bad wedge — if anything it suggests a single-axis, values-as-filter approach is fragile precisely because it's reduced to a proxy war rather than genuine self-knowledge. Mirror's bet is multi-dimensional (values + risk temperament + time horizon), not a single ideological screen, which should be more durable — but this is an inference, not a proven claim, and worth stress-testing before leaning on "look, ESG is dying, we're different" as a pitch.

### 2c. Viral personality-quiz precedents outside finance

- **16Personalities**: free MBTI-style test, taken over 1 billion times across 45+ languages since 2011, unfunded/bootstrapped. Monetizes via premium reports and ~$7M/month in estimated organic search traffic value (SEO-driven, not primarily social virality) as of Jan 2025. Its single biggest viral event was organic and non-repeatable — MBTI became a dating-compatibility fad in South Korea during COVID, with reporting that nearly half the population had taken it by Dec 2021. That's a reminder that "viral" often means one uncontrollable cultural moment layered on top of years of steady SEO/word-of-mouth compounding — don't plan the business model around catching lightning, plan around the compounding mechanics.
- **What's transferably real, independent of the K-Korea anomaly**: (1) a 4-letter/16-type output is legible and memorable in a way a percentile score isn't; (2) the shareable result card (type name + one-line description + visual identity) is the actual viral unit, not the quiz itself; (3) SEO compounds — thousands of long-tail "what does INTJ mean for..." pages outlast any single viral spike; (4) low time-to-value (5-10 minutes) and zero-cost-to-take is the floor requirement for share-before-signup virality.
- **Directly relevant precedent already exists in finance and is NOT hypothetical**: The Myers-Briggs Company partnered with Marcus by Goldman Sachs to publish a "financial personality quiz" (via CNBC Select) identifying four types — "confident money manager," "short-term strategist," "value-based planner," "laid-back balancer." NerdWallet has its own money-personality quiz grounded in Dr. Brad Klontz's Kansas State University research (four "money scripts": Money Worship, Money Avoidance, Money Vigilance, Money Status). SoFi and TurboTax also run branded money-personality quizzes. **This means Mirror is not creating a category, it's entering one with active incumbents who already have brand and distribution (Goldman Sachs, Intuit, SoFi).** None of them go past the quiz into a full portfolio recommendation + backtest + paid tier — that's the differentiation to press on — but "nobody else has done a finance MBTI quiz" is false and should not appear in any pitch deck.

---

## 3. Market sizing (TAM/SAM/SOM)

Framing: the wedge is **US retail, self-directed investors** — people already comfortable executing their own trades (since Mirror doesn't custody assets in v1, it needs users who will act on a recommendation via their own brokerage).

**TAM — US retail self-directed investors:**
Broadridge data (cited across multiple 2025 industry sources) puts the share of US investors with self-directed brokerage accounts at 33% in 2025, up from 19% in 2018. Separately, a market-sizing report puts self-directed accounts in the US at roughly 59 million (with the US representing ~41% of a global total). Goldman Sachs estimates this cohort holds ~$12 trillion in assets, about 10% of total US equity market cap. Take **~50-60 million people** as the TAM ceiling for "someone who self-directs investing decisions in the US." (Two independent sources — Broadridge-derived share-of-investors and a market-sizing-report account count — converge in the same range; treat as reasonably confirmed, not single-source.)

**SAM — the segment that is both self-directed AND underserved by "just tell me the number":**
Not all 50-60M self-directed investors are the target. Narrow to people who are self-directed *but lack conviction* — i.e., people currently self-directing by copying tips, following influencers/momentum, or paralyzed by choice, rather than people with an established, confident personal thesis (that second group is already served, or self-served, and isn't the wedge). No clean public data isolates this psychographic slice. Reasoning chain: retail-investor surveys consistently show large majorities of newer/younger investors report following social media or "finfluencers" for investment decisions, and first-time investing surged post-2020-2021 meme-stock era. If even a conservative third of the 50-60M self-directed base fits "wants a framework, doesn't have one" — this is an assumption, not a measured figure — SAM lands around **15-20 million US adults**.

**SOM — realistic 3-year capture:**
Comparable freemium-quiz-to-paid-subscription funnels (16Personalities' premium reports, Duolingo's early free-to-paid ratios, other quiz-led consumer products) typically convert low single-digit percentages of quiz-takers to any paid tier, with quiz-takers themselves being a fraction of total reach (most people who take a shareable quiz never become "users" of anything else). A believable 3-year target: reach 2-3M quiz completions (viral + SEO-driven, similar order of magnitude to a well-executed niche quiz property, well short of 16Personalities' scale), convert 8-15% of completions into an actual account with saved profile/recommendation (typical for a "quiz-to-product" funnel where the next step requires real personal financial inputs, which is a much higher-friction ask than a personality quiz alone), and convert 3-6% of *those* accounts to paid. That nets out to roughly **150,000-450,000 registered users and 5,000-25,000 paying subscribers** at a plausible 3-year horizon. This is a back-of-envelope model with wide bands — the actual value depends entirely on quiz-to-signup conversion, which won't be known until MVP data exists. Flag this explicitly to the founder: **do not build a financial model that assumes a specific number in this range until there's real funnel data.**

---

## 4. Target user segmentation

**Persona 1 — "The Overwhelmed First-Timer"**
Late 20s, first real disposable income, has a brokerage account they opened during a bull run or because a friend told them to, holds cash or a handful of random stock picks. Doesn't know the difference between an ETF and a stock pick, decision-paralyzed by the sheer number of "top 10 stocks to buy" content pieces. Wants permission to have a simple, defensible plan rather than optimizing for maximum returns. Primary value from Mirror: removes decision paralysis by giving them *a* starting framework, not *the* optimal one.

**Persona 2 — "The Burned Momentum-Chaser"**
Late 20s-40s, has been investing for a few years, chased meme stocks/crypto/a specific guru's picks, got burned in a drawdown (2022 rate-hike cycle, a specific crypto crash, etc.), and is now either sitting in cash out of fear or still chasing the next signal because they never developed their own thesis. This is the most emotionally resonant persona for the "how you do something is how you do everything" positioning — they've already lived the failure mode Mirror is designed to prevent. Primary value: a retrospective, "here's what you actually are and here's why what you did before didn't fit you," which is a stronger hook than a first-timer's blank-slate framing.

**Persona 3 — "The Values-Driven Investor Wanting ESG-But-Deeper"**
30s-50s, already tried an ESG screener or excludes certain sectors, but is dissatisfied because values-as-filter didn't tell them how much risk to take, when to buy, or how to react to volatility — it only told them what to avoid. Wants values integrated into the *whole* decision (risk tolerance, time horizon, asset mix), not bolted onto a screen. Likely more skeptical/discerning than Persona 1 — this persona will scrutinize the 16-type framework's rigor and bail if it reads as fluffy.

**A fourth persona worth naming as a risk, not a target:** the audience most likely to actually go viral with the quiz (young, social-media-native, browsing) skews younger and has less investable capital than the audience most likely to convert to paid backtesting/analytics. This mismatch between the growth engine's natural audience and the monetizable audience is a structural tension the roadmap needs to address explicitly, not assume away.

---

## 5. Key risks

**1. Regulatory — the RIA boundary.**
The SEC's line is between *impersonal* advice (not tailored to a specific client's situation) and advice tailored to an individual — the latter requires RIA registration and fiduciary obligations. The "Internet Adviser Exemption" pathway exists for algorithm-driven advice delivered via interactive website based on client-supplied data, but current SEC guidance (2024 rule updates) tightened this and pushed toward requiring registration for anything beyond genuinely generic content once the platform is using personal financial data to shape a specific recommendation. Mirror's design — quiz type + age/income/goals feeding a specific portfolio suggestion — sits close to the tailored-advice side of that line, even with careful "investors with your profile often consider..." copy. **This is a single-source-adjacent synthesis of SEC guidance, not a legal opinion — Mirror needs actual securities counsel before launch to confirm the education-only posture holds up, not just careful copywriting.** Betterment ($9M) and Wealthfront ($250K) were fined for how they *described* their automation, not for the automation existing — the enforcement pattern skews toward marketing-claims accuracy, but Mirror's specific structure (quiz-driven personalized-feeling output, no custody) hasn't been tested by a direct precedent that this research surfaced.

**2. Behavioral-finance credibility risk — rigorous framework or astrology with a portfolio attached.**
The academic lineage is real (Barnewall 1987, Bailard-Biehl-Kaiser 1986, Pompian 2008's four Behavioral Investor Types, Grable & Lytton's validated 13-item risk-tolerance scale with documented Cronbach's α ~0.77). But none of these source frameworks use a 4-spectrum/16-type MBTI-style architecture — that structure is borrowed wholesale from Myers-Briggs, which is itself widely criticized in psychology for poor test-retest reliability and binary-izing continuous traits. Mirror is proposing a *novel combination*: real underlying constructs (risk tolerance, active/passive orientation, values-orientation, time horizon) forced into an MBTI-shaped 16-type output for shareability. That combination has not been validated as a psychometric instrument by anyone. The credibility risk is bidirectional: skeptical, financially sophisticated users (Persona 3, and frankly the founder's target "sharp" audience) will smell the MBTI-style packaging as marketing over substance if the underlying items aren't rigorously validated; conversely, if the quiz is *too* clinical/long, it kills the shareability the growth loop depends on. **This tension is not fully resolved and is the single largest product-design risk** — see PRD open questions.

**3. A direct incumbent already exists — CNBC/Myers-Briggs Company/Marcus by Goldman Sachs financial-personality quiz, NerdWallet's Klontz-based money-personality quiz, plus SoFi and TurboTax quizzes.** None of them extend into a recommendation engine, backtest, or paid tier, which is real whitespace — but they have existing brand trust (Goldman Sachs, Intuit) and SEO footholds for exactly the query terms ("financial personality quiz," "investor personality type") Mirror would need to rank for organically. Mirror's differentiation has to be "quiz is the beginning, not the destination," and needs a distribution plan that doesn't rely solely on outranking Goldman Sachs and Intuit on SEO.

**4. Virality-doesn't-guarantee-retention.**
16Personalities' own history illustrates this: a billion completions, but the business model is thin (premium reports, ads) precisely because a personality result is a moment of insight, not a habit. Mirror's monetizable features (backtesting, rebalancing suggestions) are not naturally recurring for a self-directed, buy-and-hold-oriented product — if the value prop worked as intended (durable conviction, "you don't need to check the news"), the app has a built-in tension where success looks like *less* engagement, not more. This needs an explicit answer in the roadmap for what the recurring paid-tier value is beyond the first backtest session (see PRD success metrics / retention definition).

**5. Narrow asset scope may undercut backtest credibility for crypto-only or gold-heavy personality types.** Backtesting "if I'd invested in this portfolio N years ago" is far more persuasive for stocks/ETFs/bonds (deep, clean historical data, e.g., via existing market data APIs) than for crypto (extremely short history for most assets, extreme volatility that can make backtests look either amazing or terrifying depending on the window chosen) or physical metals (spot price history is fine, but "paper vs. physical" framing and storage/premium costs complicate a clean simulation). This is a data/product risk to flag for the PRD's backtest section, not just a market risk.
