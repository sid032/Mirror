# Mirror — PRFAQ

Last updated: 2026-07-05
Status: Pre-MVP / concept validation

---

## Press Release

**FOR IMMEDIATE RELEASE**

### Mirror helps investors figure out who they are before telling them what to buy

**[City], [Launch Date]** — Today Mirror launched, a web app that helps retail investors build an investment approach around their own values, risk temperament, and time horizon — instead of chasing the next hot tip, guru, or headline.

Most investing apps start with the market: today's top movers, a risk score reduced to a single number, a robo-advisor's allocation percentage. Mirror starts with the person. In about 10 minutes, users take Mirror's Financial Personality Assessment — a research-grounded questionnaire that places them on four spectrums (drawing on established behavioral-finance research into risk tolerance and investor psychology) to produce one of 16 Financial Personality Types. Combined with a short set of questions about their life — age, income, obligations, goals, existing assets — Mirror proposes an illustrative portfolio built from stocks, ETFs, crypto, precious metals, and bonds, along with a plan for how to phase into it over time.

Before committing a dollar, users can back-test the recommendation: "if I'd put $10,000 into this portfolio 10 years ago, here's what it would be worth today, and here's what the ride looked like along the way" — including the drawdowns, not just the upside.

"Every tool out there optimizes for one thing: returns," said [Founder Name], founder of Mirror. "That pushes people to copy whoever's winning right now. But when the market turns — and it always turns — copying someone else's thesis gives you nothing to hold onto. You bail at the exact wrong moment because you never understood why you were in it in the first place. Mirror's bet is that self-knowledge, not another signal, is what actually keeps people invested through a full cycle."

Mirror is free to take the assessment and get a starter recommendation. A paid subscription unlocks full backtesting, deeper portfolio analytics, and ongoing rebalancing suggestions as life circumstances change.

Mirror is an educational tool, not a registered investment adviser. It does not manage money, execute trades, or provide individualized investment advice — users act on their own accounts, at their own discretion. Mirror is available today as a responsive web app at [mirror.xyz — placeholder].

---

## FAQ

### External / customer questions

**Is this financial advice? Are you a registered investment adviser?**
No. Mirror is an education and self-directed decision-support tool. The quiz results, personality-type content, and portfolio suggestions are illustrative and generic — built from your inputs, but not individualized investment advice from a fiduciary, and Mirror is not registered as an investment adviser with the SEC or any state regulator. Mirror does not know your full financial picture (we don't see your other accounts, debts, or tax situation in the depth a financial planner would), does not custody your money, and does not execute trades. You review what Mirror shows you and decide, on your own judgment, whether and how to act on it in your own brokerage account. If you want individualized advice that accounts for your complete financial situation, talk to a licensed financial advisor.

**How is this different from a robo-advisor like Betterment or Wealthfront?**
Robo-advisors take your money, manage it, and rebalance it for you — you're paying them (typically ~0.25%/year of assets under management) to make ongoing decisions on your behalf, and they're registered as investment advisers because of that. Mirror doesn't touch your money and doesn't make ongoing decisions for you. Mirror's product is the framework and the plan — you execute it yourself, in whatever brokerage you already use. Practically: robo-advisors ask you 5-10 quick questions once, at signup, mostly to satisfy a compliance requirement, then output a number. Mirror's assessment is the product itself — a fuller, research-grounded picture of who you are as an investor that you can revisit, share, and use to explain your own decisions to yourself later.

**How is this different from an ESG screener or thematic ETF platform?**
Those tools let you filter *what* you invest in — exclude fossil fuels, tilt toward a theme. That's one input, and it doesn't tell you how much risk to carry, how long to hold, or how to react when your values-aligned pick drops 30%. Mirror treats values as one of several inputs (alongside risk temperament and time horizon) that together shape both *what* you hold and *how* you hold it — including how you're supposed to react in a drawdown, because that reaction was part of the plan from day one.

**Is the 16-type personality thing just astrology for investors?**
Fair question, and we take it seriously. The assessment is built on real, published behavioral-finance research — work on financial risk-tolerance psychometrics (Grable & Lytton's validated risk-tolerance scale), and behavioral investor typologies from researchers like Barnewall, Bailard/Biehl/Kaiser, and Pompian. What's novel is packaging those established constructs into a shareable, memorable 16-type format, similar in spirit to how Myers-Briggs popularized (but didn't invent) personality psychology. We're upfront that the 16-type packaging itself hasn't been independently validated as a single instrument — it's a synthesis for usability, not a new peer-reviewed scale. If you want the seriousness of the underlying research without the packaging, our methodology page shows exactly which questions map to which established framework.

**What can I actually invest in through Mirror?**
Mirror's recommendations are limited to stocks, ETFs, crypto, physical/paper precious metals (gold/silver), and bonds. We deliberately exclude options, futures, and any margin/leverage products — those don't fit a values-and-temperament-driven, buy-and-hold-oriented approach, and the risk profile is different enough that it deserves its own tool, not a bolt-on to this one.

**Do I need a brokerage account already?**
Yes, for now. Mirror doesn't execute trades in v1 — you take the recommendation to your existing brokerage (or open one) and place trades yourself. We're exploring direct brokerage integration for a future release.

**What does it cost?**
Free: the assessment, your Financial Personality Type, and a basic starter portfolio recommendation. Paid subscription: full backtesting, deeper analytics, and ongoing rebalancing suggestions as your life changes.

### Internal / stakeholder questions

**Why will anyone take this quiz instead of the dozen finance-personality quizzes that already exist (Goldman Sachs/Myers-Briggs Company's CNBC-published quiz, NerdWallet's money-personality quiz, SoFi, TurboTax)?**
Those quizzes stop at the type. None of them connect the result to a concrete portfolio recommendation, a backtest, or an ongoing product relationship. Mirror's quiz is the top of a funnel, not the whole product — the differentiation and the monetization both live downstream of the type. This means our GTM claim has to be "the quiz that turns into a plan," not "the first financial personality quiz," which would be false and easily disproven.

**Why would someone pay, given the free tier already gives them a portfolio recommendation?**
The free tier answers "what should I hold." The paid tier answers "should I still be holding this, and do I actually believe the story I told myself" — backtesting builds the emotional case for conviction, and ongoing rebalancing suggestions keep the relationship alive as life changes (new job, new kid, market moves). The open risk (flagged in the PRD) is that a genuinely successful outcome for the user — durable conviction, low need to fiddle — is in tension with the recurring-engagement assumptions of a subscription business. We need the paid tier's value to come from life-stage changes and periodic reassessment, not from manufacturing anxiety to drive engagement, which would undercut the entire premise of the product.

**What's the regulatory risk if we get this wrong?**
Both Wealthfront ($250K, 2018) and Betterment ($9M, 2025) were fined by the SEC — not for automating advice, but for misrepresenting how the automation worked in their marketing. The SEC's core distinction is between impersonal/generic advice and advice tailored to an individual client; the more Mirror's output looks individually tailored (which is the whole point of the product) the closer it sits to that line. We are treating "education, not advice" as a locked product posture, not just a legal disclaimer — but this document is not a legal opinion, and Mirror needs securities counsel to confirm the specific quiz-to-recommendation flow holds up before launch, particularly around the "investors with your profile often consider..." copy pattern and whether the personalized-inputs step (age, income, goals) pushes the product over the tailored-advice line despite the disclaimers.

**What happens when the recommended portfolio underperforms right after someone shares their result?**
This is a real reputational exposure specific to a shareable-quiz growth loop: virality means a large cohort forms fast, and if that cohort enters near a local top, a drawdown is a shared, visible, correlated bad experience — magnified by the fact that they publicly shared their "type" as identity, not just a private recommendation. The backtest feature and onboarding copy need to actively set the expectation that drawdowns are normal and even expected as part of "holding to your thesis" — this needs explicit product and legal review before launch, not just implicit trust in good UX copy.

**Is 16 types the right number, or scope creep from wanting to copy Myers-Briggs?**
Open question for the founder — see PRD open questions. 16 types (4 binary spectrums) is a deliberate homage to MBTI for shareability/legibility, but it hasn't been validated as the right granularity for financial-behavior prediction the way it's loosely validated (with real caveats) for the underlying single-axis constructs. Fewer types (e.g., Pompian's 4) may be more defensible academically; more types dilute shareability. This tradeoff is made explicitly, not hidden, in the PRD.
