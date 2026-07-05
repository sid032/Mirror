# Mirror — Product Requirements Document

Last updated: 2026-07-05
Status: Draft for founder review — pre-build
Related docs: `MARKET_RESEARCH.md`, `PRFAQ.md`

---

## 1. Problem statement

Retail investors don't lack information about what to buy — they're drowning in metrics-driven signals. What they lack is a durable, identity-rooted decision framework that lets them originate and defend their own investment choices, so that when markets move against them they can tell "I was wrong about my thesis" apart from "I followed someone else's thesis" — and adjust the right thing.

Mirror's bet: self-knowledge (values, risk temperament, time horizon) produces conviction that outlasts any single asset's performance, and conviction — not information — is the scarce resource in retail investing.

**Who has this problem, concretely:** self-directed retail investors (US, v1) who are either (a) new and overwhelmed by an unlimited menu of "what to buy" content, or (b) experienced but have been burned by following external signals (a guru, a subreddit, a momentum trade) and have no framework to fall back on, or (c) already trying to invest according to their values but limited to blunt exclusionary screens (ESG) that don't address risk or time horizon. See `MARKET_RESEARCH.md` §4 for full persona detail.

**Why now:** (1) self-directed brokerage accounts have grown from 19% to 33% of US investors 2018-2025 (Broadridge, cited in market research) — more people are making their own calls with less structure than ever; (2) the finance-personality-quiz format already has validated demand and existing incumbents (Goldman Sachs/Myers-Briggs Company, NerdWallet, SoFi) proving people will engage with this format, but none extend past the quiz into an actual plan — that's open ground; (3) ESG/thematic investing, the last major attempt at "values-based investing," is in outflow and credibility decline (see market research §2b), creating a moment to reposition "values-driven" around a more durable, multi-dimensional framing rather than a single politicized screen.

---

## 2. Goals and non-goals

### Goals (v1 / MVP)
- Ship a shareable financial-personality quiz grounded in real behavioral-finance research that functions as the primary acquisition/growth loop.
- Convert quiz completion into a concrete, personalized (but not individually-advised) portfolio recommendation.
- Let users build confidence in that recommendation via historical backtesting before they act on it elsewhere.
- Establish a credible, defensible "education, not advice" posture from day one — in copy, in legal footing, and in product structure — so it's not a bolt-on disclaimer added after a regulator asks.
- Prove the funnel: quiz → recommendation → backtest → paid conversion, with real data, before investing in Phase 2 (conversational agent) or Phase 3 (brokerage integration).

### Non-goals (v1 / MVP)
- Individualized investment advice, financial planning, or tax advice (explicitly out of scope, not just deferred).
- Trade execution or brokerage account custody of any kind.
- A conversational AI agent for portfolio tweaking (Phase 2).
- Options, futures, margin, or any leveraged product — permanently out of scope, not a phasing decision.
- Native iOS/Android apps (responsive web only; a native app is a possible future bet, not committed).
- Multi-currency / non-US regulatory frameworks (v1 is US-only; internationalization is unscoped).
- Continuous/algorithmic rebalancing execution — Mirror v1 surfaces static recommendations and (paid tier) periodic rebalancing *suggestions* a human reads and acts on, not automated rebalancing.

---

## 3. Target users

See `MARKET_RESEARCH.md` §4 for full detail. Three primary personas, in priority order for MVP design:

1. **The Burned Momentum-Chaser** — highest emotional resonance with the core thesis, most likely to convert to paid (has capital, has scar tissue, wants a framework). Design the onboarding narrative primarily for this persona.
2. **The Overwhelmed First-Timer** — largest volume, best fit for the free/viral top of funnel, lower near-term monetization.
3. **The Values-Driven Investor Wanting ESG-But-Deeper** — smaller segment, but most likely to scrutinize quiz rigor; useful as a forcing function for methodology quality.

---

## 4. MVP scope

**In scope:**
- Financial Personality Assessment (quiz): 4 spectrums, 16 resulting types, shareable result card.
- Personalized input collection: age, family/dependents, income band, location (state, for basic tax-wrapper awareness only — not tax advice), mortgage/homeownership status, financial goals, existing assets (rough categories, not account-linked in v1).
- Rules-based recommendation engine: deterministic logic (quiz type + inputs → asset-class weighting + illustrative holdings + phasing guidance). Explicitly NOT an LLM-driven or conversational system in v1.
- Backtest visualization: "if you'd invested $X starting [date], here's the value over time" for the recommended portfolio, including drawdown periods.
- Freemium paywall: quiz + static recommendation free; backtesting + deeper analytics + rebalancing suggestions paid.
- Responsive web app, mobile-first.

**Explicitly deferred (not MVP):**
- Conversational agent for tweaking the recommendation (Phase 2).
- Any brokerage integration / trade execution (Phase 3).
- Account-linking / aggregation of a user's actual existing brokerage holdings (v1 uses self-reported category estimates only).
- Multi-goal portfolios (e.g., separate recommendations for "retirement" vs. "house down payment" running concurrently) — v1 is single-goal-primary.
- Social/community features beyond the single shareable result card (no feeds, no comparing portfolios with friends beyond the quiz-type share).

---

## 5. Feature requirements

### 5.1 Financial Personality Assessment (the quiz)

**Methodology grounding.** The quiz is a synthesis, not a single validated instrument — this needs to be stated plainly to users (see PRFAQ) and internally. It draws on four separate, independently-published lines of behavioral-finance research, each mapped to one spectrum:

| Spectrum | Poles | Grounded in | What it captures |
|---|---|---|---|
| **Risk Temperament** | Guarded (G) — Bold (B) | Grable & Lytton's 13-item financial risk-tolerance scale (validated, Cronbach's α ≈ 0.77 across 2007-2013 data per the 15-year retrospective) | Willingness to accept volatility/loss for higher expected return — the most rigorously validated axis available. |
| **Origin of Capital / Locus of Control** | Earned (E) — Inherited-or-Passive (P) | Barnewall's 1987 active/passive two-way model | Whether the person's relationship to money comes from having personally taken risk to build it (more contrarian, wants control) vs. having received or grown it passively (more security-oriented, more likely to defer to consensus). |
| **Decision Style** | Independent (I) — Consensus-Seeking (C) | Bailard, Biehl & Kaiser's Five-Way Model (method-of-action axis: careful vs. impetuous; confidence axis: confident vs. anxious) | Collapses BB&K's 2x2 (five-type) space into a single spectrum for whether someone makes decisions autonomously and confidently vs. seeks validation/consultation and is anxious about being wrong alone. |
| **Values Orientation** | Returns-Primary (R) — Values-Primary (V) | Not drawn from a single named academic scale — this axis is Mirror's own addition, informed by the founder's thesis and by observed ESG/thematic investor behavior (see market research §2b) rather than a peer-reviewed instrument. Flagged explicitly: this is the weakest-grounded of the four spectrums and should be labeled internally as such. | Whether the person optimizes purely for financial outcome or wants the portfolio's composition to reflect personal/ethical values even at some cost to expected return. |

**Honest framing for the founder:** three of four spectrums have real academic lineage; the fourth (Values Orientation) is invented for this product and should not be marketed as "research-backed" without that caveat. Additionally, collapsing BB&K's 2-dimensional, 5-type space into a single binary spectrum is a simplification Mirror is making for the sake of the 4-spectrum architecture — defensible as design synthesis, but not a faithful reproduction of BB&K, and should be described as "inspired by" not "based on" if asked precisely.

**16 types.** Four binary spectrums (G/B x E/P x I/C x R/V) = 16 combinations, each given a short name (e.g., "Bold Independent Returns-seeker," working title format TBD — actual naming/branding is a separate workstream, likely with `ux-ui` input, not a product-requirements decision). Each type ships with: a written profile (self-description, common blind spots, common strengths), a suggested starting asset-class emphasis (directional only — the recommendation engine, not the type itself, produces the actual numbers), and a shareable card (type name + one-line tagline + visual identity, optimized for social sharing per the growth-loop requirement).

**Question count and format.** Target 24-32 forced-choice or Likert-scale items (6-8 per spectrum), completable in 5-8 minutes on mobile. Rationale: Grable & Lytton's validated instrument is 13 items for risk tolerance *alone*; covering four spectrums at that same rigor would require 50+ items, which kills completion/shareability. This is a deliberate rigor-for-completion-rate tradeoff — flagged as an open risk (§10), not hidden. Format should mix forced-choice ("which are you more likely to do") and Likert-scale (5-point agreement) items per typical psychometric practice, avoiding pure true/false which is noisier.

**Growth loop mechanics (this is not a bolt-on, it's a requirement):**
- Result card must be visually shareable (image export, not just a link) sized for Instagram Stories / iMessage / group chats.
- Public, unauthenticated result-view URL per type (for the "someone shared their result, I want to see what that type means" landing flow) — SEO surface area, akin to 16Personalities' long-tail-page strategy.
- "Compare with a friend" mechanic: two completed quizzes can generate a simple compatibility/contrast view (e.g., "you're both Bold, but your Decision Style differs — here's what that means for how you'd invest together"). This is a growth mechanic, not a couples'-finance product — scope it narrowly for MVP (a shareable comparison card, not joint account features).
- No login required to take the quiz and see your type; login/email capture happens at the transition into personalized inputs (step 2), not before.

### 5.2 Personalized inputs

Collected after the quiz, before the recommendation is generated. Required for MVP: age, dependents/family obligations (binary + rough count), income band (ranges, not exact figures, to reduce friction and sensitivity), state (US, for basic tax-wrapper context, e.g., mentioning 529s/IRAs generically — not state-specific tax advice), homeownership/mortgage status, primary financial goal (retirement / home purchase / general wealth-building / other, single-select for v1 per non-goals), rough existing investable assets (bands, self-reported, not account-linked).

Each input should have a stated reason in-product for why it's being asked (e.g., "time horizon changes how much volatility makes sense for you") — this is both a trust/completion-rate lever and part of the "not just a data grab" credibility posture given the trust burden this category carries.

### 5.3 Recommendation engine

**Approach:** deterministic, rules-based logic. Explicitly not an LLM or ML model for MVP — this is a locked decision. Rationale (worth stating plainly): a rules engine is auditable, testable, reproducible, and defensible in the "this is educational content, not individualized advice" framing, because the same type + same inputs always produces the same output, which is much easier to characterize as generic/impersonal to counsel than a generative model's output would be.

**Inputs:** Financial Personality Type (16 values) x personalized inputs (§5.2).

**Logic shape (illustrative, not final — actual weighting table is a downstream design/actuarial-style exercise, likely needing input from someone with portfolio-construction expertise, not pure engineering):**
- Risk Temperament (G-B) is the primary driver of equity/bond/crypto weighting bands (e.g., Guarded types get a bond/cash floor; Bold types get room for a crypto allocation within the stated narrow asset scope).
- Time horizon (derived from age + goal, e.g., retirement at 30 vs. home purchase in 3 years) modulates the Risk Temperament-driven band — a Bold type with a 3-year house-purchase horizon should get pulled toward more conservative weighting than their type alone suggests, and the logic needs an explicit, visible rule for how much horizon overrides type (this interaction is the most important design decision in the engine and needs its own spec before engineering estimates).
- Values Orientation (R-V) determines whether values-screened variants of asset picks are surfaced (e.g., broad-market ETF vs. an ESG-tilted equivalent) — implemented as swappable building blocks, not a separate recommendation path.
- Decision Style and Origin-of-Capital spectrums inform the *plan* framing (phasing/DCA guidance, how much "why this" narrative context to surface) more than the numeric weights themselves — an Independent/Earned type gets more raw data and less hand-holding narrative; a Consensus-Seeking/Passive type gets more explanatory scaffolding for the same underlying allocation.

**Output format:** target asset-class allocation (percentages across stocks/ETFs/crypto/metals/bonds), illustrative example holdings within each class (e.g., "a broad US equity index fund" rather than a specific ticker recommendation, to stay on the generic/educational side of the line — legal to confirm exact specificity threshold), a phasing/DCA suggestion (e.g., lump-sum vs. split over N months, driven by Risk Temperament and stated goals), and a written rationale tying the output back to the user's specific type and inputs ("because you're a [Type] with a [X]-year horizon, this plan emphasizes...").

### 5.4 Backtest

**Inputs:** the recommended portfolio (from §5.3), a user-selected historical start date and dollar amount, optional recurring contribution amount.

**Outputs:** portfolio value over time chart from start date to present, annualized return, maximum drawdown and the date range it occurred, and a "what it would have felt like" callout for at least one major drawdown period in the selected window (e.g., 2020 COVID crash, 2022 rate-hike bear market) — this is a deliberate product requirement, not just a nice-to-have, because the entire point of the feature per the product vision is to build resilience/confidence *including* seeing the hard periods, not just the happy-path return line.

**Data source assumptions (needs confirmation from engineering/data sourcing, flagged as open question):** equities/ETFs/bonds have decades of clean daily-close data available via standard market data providers; crypto backtests are meaningfully constrained by short histories for most assets (e.g., meaningful daily data for most tokens only goes back a few years) and extreme volatility that makes cherry-picked windows either wildly overstate or understate expected experience; physical/paper metals can use spot price history but the product needs to decide (and disclose) whether it's modeling spot price, a specific ETF proxy (e.g., GLD/SLV), or something else, since those diverge on fees/tracking. **This is a real risk to backtest credibility flagged in market research §5 — recommend the backtest UI explicitly caveat shorter-history assets rather than silently truncating or extrapolating.**

### 5.5 (Phase 2, described not scoped) Conversational agent

Post-MVP. Users converse with an AI agent to tweak the rules-engine-generated recommendation (e.g., "I want less crypto exposure," "show me a version without individual stocks") and adjust the buy-in plan. This is explicitly deferred because (a) it introduces the individualized-advice regulatory question in a much sharper form — a conversational agent responding to specific user asks reads much more like tailored advice than a static rules output, and needs its own compliance review before scoping, and (b) MVP should validate the core funnel and recommendation-engine logic before adding conversational complexity on top of an unproven base. Not further specified in this PRD; will get its own spec when scheduled.

---

## 6. Success metrics

**Activation:**
- Quiz completion rate (start → see result): target benchmark against typical online quiz completion rates (60-80% is a reasonable range for a well-designed 5-8 minute quiz; needs real baseline once live, not asserted here).
- Quiz-to-personalized-inputs conversion (result → provides personal inputs → sees recommendation): this is the harder step (real financial data, requires more trust) and the metric most worth obsessing over early, since market research's SOM model treats this as the single biggest unknown in the whole funnel.

**Virality / growth loop:**
- K-factor for the quiz specifically (shares per completed quiz x conversion rate of those shares into new completions) — instrument from day one given this is the stated primary growth lever, not an afterthought metric.
- Share rate (% of completions that generate at least one share action) and organic/SEO-driven traffic to public type-result pages, tracked separately from paid/referral traffic to isolate the organic compounding effect that made 16Personalities' model work long-term (see market research §2c).

**Monetization:**
- Free-to-paid conversion rate, measured from account creation (not from quiz completion, to avoid diluting the metric with the large drop-off of people who never intended to go past the quiz).
- Time-to-first-paid-conversion (does backtesting get used same-session, or does it require a return visit — informs whether paywall placement is right).

**Retention:**
- This metric is in real tension with the product's own thesis (see market research §5, PRFAQ internal FAQ) — if Mirror succeeds at building durable conviction, users may check in *less*, not more. **Resolved 2026-07-05 (founder decision):** rather than committing to life-event-triggered return visits as the sole retention framing, Mirror will hedge by building genuinely recurring value into the paid tier — see Phase 1.5 in §7. Track both: (a) life-event-triggered return visits (goal changes, market-drawdown check-ins) as the thesis-authentic signal, and (b) standard WAU/session-frequency against the new recurring paid-tier touchpoints (quarterly reviews, market-event nudges) as the conventional growth signal investors/hires will expect. Report both — don't let the conventional metric quietly replace the thesis-authentic one, and don't let "engagement is low by design" become an excuse to skip building real recurring value.

---

## 7. Phased roadmap

**Phase 1 — MVP (this PRD):** Quiz + 16 types + shareable result card, personalized inputs, rules-based recommendation engine, backtest visualization, freemium paywall. Goal: validate the funnel end to end with real user data before committing further engineering investment. **Shipped as a working build 2026-07-05** — see engineering handoff notes; not yet exposed to real users or real market data.

**Phase 1.5 — Recurring paid-tier value (added 2026-07-05, founder decision):** Before or alongside Phase 2, add features that give paying users a legitimate, non-manufactured reason to return regularly — this directly answers the retention-philosophy tension in §6. Concretely: (a) a scheduled quarterly portfolio review ("here's how your plan has drifted, here's whether it still fits your type and goals"), (b) market-event-triggered nudges tied to real drawdowns/rallies ("the market just dropped 10% — here's what that means for your plan, and a reminder of why you built it this way"), (c) a periodic rebalancing suggestion prompt (already scoped as a paid-tier feature in §4, but needs a triggering cadence/mechanism, e.g. calendar-based or drift-threshold-based). This is a deliberate, partial trade-off against the product's "you shouldn't need to check in" purity — accepted explicitly by the founder in exchange for a growth/retention story that doesn't require explaining to every investor or hire why low engagement is actually good news. Needs its own spec (trigger logic, notification channel, content generation approach) before scoping into engineering.

**Phase 2 — Conversational agent:** LLM-driven conversational interface for tweaking the rules-engine recommendation and buy-in plan. Requires: (a) compliance review of the sharper individualized-advice question this raises, (b) a validated MVP recommendation engine to tweak *from* (agent modifies a trusted baseline, doesn't originate from scratch), (c) a decision on whether conversational outputs stay within the same asset-scope guardrails as MVP (recommend yes, don't loosen scope at the same time as adding agent complexity).

**Phase 3 — Brokerage integration:** Enable users to act on the recommendation without leaving Mirror — likely via a brokerage partnership/API (e.g., Plaid-style account linking at minimum, potentially execution via a partner broker-dealer) rather than Mirror itself becoming a broker-dealer or RIA, which would be a fundamentally different regulatory posture and business (this is a build-vs-partner decision to make explicitly when this phase is scheduled, not assumed). This phase is where the regulatory posture of the entire company is most likely to need to change — flag for founder and counsel well before scoping, since "add brokerage integration" is not a simple feature add, it's a potential business-model and regulatory-status change.

---

## 8. Open risks / open questions

Carried forward from market research, plus PRD-specific items requiring founder decision:

1. **Values Orientation spectrum has no academic grounding** (§5.1) — is Mirror comfortable being explicit about this in methodology copy, or does the founder want to invest in developing/validating this axis properly (e.g., partnering with a behavioral-finance academic) before launch? This is a credibility-vs-timeline tradeoff the founder should weigh in on directly.
2. **Is 16 types the right number?** MBTI-style 16 is chosen for shareability/precedent, not because 16 was independently derived as the right granularity for predicting financial behavior. Pompian's own framework uses 4 types. Fewer types = more defensible academically and easier to build robust recommendation logic per type; more types = better shareability/novelty but thinner statistical/behavioral basis per type and a combinatorially larger recommendation-logic surface to design and test. Founder input needed on which side of this tradeoff Mirror leans into and why.
3. **Quiz rigor vs. completion-rate tradeoff** (§5.1) — 24-32 items is already a compromise against the source instruments' combined rigor. Needs real user-testing data (drop-off by item) before finalizing length, not just a design decision made in the abstract.
4. **Regulatory posture needs actual securities counsel, not just this document.** The "education not advice" framing is a sound product design direction but this PRD is not a legal opinion — flagged in both market research and PRFAQ, repeating here because it gates launch.
5. **RESOLVED (engineering, 2026-07-05).** Recommendation engine's horizon-override logic is now implemented and explicitly documented as a one-directional de-risking rule — see `src/lib/recommendation/horizonOverride.ts` in the MVP build. Still worth a review pass by someone with portfolio-construction expertise before this informs any real money, but it's no longer an open spec question.
6. **Backtest data sourcing for crypto and metals** (§5.4) is a real constraint, not just a caveat. **Interim status:** the MVP build uses a clearly-labeled synthetic/illustrative dataset (see `SYNTHETIC_DATA_DISCLAIMER` in the codebase and the in-app "About this data" disclosure) so the feature could ship without a live data contract. This still needs a real data-sourcing decision (which provider, which proxies for crypto/metals) before Mirror is used with real money or real users — not resolved, just unblocked for demo purposes.
7. **RESOLVED (founder decision, 2026-07-05).** Retention will be measured both ways — life-event-triggered return visits (thesis-authentic) and standard engagement against new recurring paid-tier touchpoints (conventional). See updated §6 and the new Phase 1.5 in §7.
8. **RESOLVED (founder decision, 2026-07-05).** The viral/paying audience gap is real and not being engineered around for now — Mirror is explicitly playing the long game: let the quiz go viral among younger, lower-capital users, accept weak near-term paid conversion from that cohort, and monetize as their income grows over time rather than adding a second monetization path or skewing distribution older. Revenue/runway planning should assume a multi-year lag on this segment's monetization, not near-term ARPU from viral traffic.

---

## 9. Compliance / legal requirements (education-only posture)

This section reflects locked product decisions, not final legal sign-off — actual securities counsel review is a launch-blocking dependency, not a nice-to-have.

- **No individualized advice language.** UX copy must avoid direct imperatives tied to a specific user's situation (e.g., "you should buy X," "we recommend you allocate Y%"). Preferred pattern: "investors with your profile often consider..." / "a common approach for [Type] is..." — descriptive/generic framing, not prescriptive/individual framing, applied consistently across quiz results, recommendation output, and any rebalancing suggestions.
- **No custody, no execution.** Mirror never touches user funds or places trades in v1/v2 (Phase 2 conversational agent included) — this only changes if/when Phase 3 brokerage integration is scoped, which itself may require a different regulatory structure (partner broker-dealer relationship at minimum).
- **Clear, unavoidable disclosure** at first use and at minimum on every recommendation/backtest screen: this is educational content, not individualized investment advice; Mirror is not a registered investment adviser; past performance (backtest) does not guarantee future results; users should consult a licensed advisor for individualized advice.
- **Backtest-specific disclosure:** explicit statement that backtested/simulated performance does not represent actual investment results and has inherent limitations (survivorship bias in index construction, hindsight bias in asset selection, data-availability gaps particularly for crypto — see §5.4).
- **Data privacy:** personalized inputs (§5.2) include sensitive financial information (income band, assets, goals) — needs standard data privacy review (data retention policy, whether inputs are used for anything beyond generating the user's own recommendation, e.g., aggregate product analytics, and appropriate disclosure of that use) even though this PRD doesn't treat privacy architecture as a feature requirement per se.
- **Marketing claims discipline:** given the Wealthfront ($250K, 2018) and Betterment ($9M, 2025) SEC enforcement actions were both about misrepresenting automated features in marketing (not the automation itself), Mirror's marketing/PR (including the PRFAQ press release framing) needs the same scrutiny — claims about the recommendation engine's rigor, the quiz's research grounding, and backtest accuracy should be reviewed for overstatement before publication, not just the in-product disclosures.

---

## 10. What this PRD deliberately does not solve

- Exact quiz item wording and psychometric validation study design (a research/content workstream, not a PRD-level decision).
- Exact recommendation-engine weighting tables (a portfolio-construction design exercise, flagged in §8.5, not specified here).
- Visual/brand identity for the 16 types (a `ux-ui` workstream).
- Final legal/compliance sign-off (a counsel workstream; this PRD states the intended posture, not a cleared posture).
