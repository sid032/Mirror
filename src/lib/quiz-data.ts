import { QuizQuestion } from "./types";

// 32 questions: 8 per spectrum
// Mix of forced-choice and likert-scale framing
// optionA = first pole (Guarded / Earned / Independent / Returns-Primary)
// optionB = second pole (Bold / Passive / Consensus / Values-Primary)

export const quizQuestions: QuizQuestion[] = [
  // === RISK TEMPERAMENT (Guarded vs Bold) — questions 1-8 ===
  {
    id: 1,
    spectrum: "risk",
    text: "Your portfolio drops 15% in a single month. What's your gut reaction?",
    optionA: "Review everything, consider trimming risk, sleep on it before acting",
    optionB: "This is why I keep cash on hand — time to buy the dip",
  },
  {
    id: 2,
    spectrum: "risk",
    text: "A friend tells you about a high-growth investment that could 3x — or lose 60%. You think:",
    optionA: "The downside risk isn't worth it. I'd rather grow steadily.",
    optionB: "Tell me more. I can handle the loss if the upside is real.",
  },
  {
    id: 3,
    spectrum: "risk",
    text: "How do you feel about having some of your portfolio in assets with extreme volatility (like crypto or early-stage stocks)?",
    optionA: "Not comfortable — I prefer proven, stable asset classes",
    optionB: "Excited — volatility is where the opportunity lives",
  },
  {
    id: 4,
    spectrum: "risk",
    text: "Which of these better describes your ideal portfolio?",
    optionA: "Grows slowly and predictably, even if it means lower total returns",
    optionB: "Has real upside potential, even if it means wild swings along the way",
  },
  {
    id: 5,
    spectrum: "risk",
    text: "You're choosing between two investment options. Option A returns 6% almost certainly. Option B has a 50% chance of returning 15% and a 50% chance of returning -2%.",
    optionA: "Option A — I value certainty",
    optionB: "Option B — the expected value is higher",
  },
  {
    id: 6,
    spectrum: "risk",
    text: "When you hear about a market crash on the news, your first thought is:",
    optionA: "I hope my savings are protected",
    optionB: "I wonder what just went on sale",
  },
  {
    id: 7,
    spectrum: "risk",
    text: "Imagine you've saved a significant amount. How would you feel putting 80% of it into the stock market?",
    optionA: "Anxious — that feels like too much at risk",
    optionB: "Fine — sitting in cash feels like a bigger risk over time",
  },
  {
    id: 8,
    spectrum: "risk",
    text: "Which statement resonates more?",
    optionA: "I'd rather protect what I have than reach for more",
    optionB: "I'd rather risk a loss for the chance at a bigger win",
  },

  // === ORIGIN OF CAPITAL / LOCUS OF CONTROL (Earned vs Passive) — questions 9-16 ===
  {
    id: 9,
    spectrum: "origin",
    text: "How did you primarily build (or receive) whatever wealth you have today?",
    optionA: "Through my own work, side hustles, or entrepreneurial risk-taking",
    optionB: "Through inheritance, family support, passive income, or a windfall",
  },
  {
    id: 10,
    spectrum: "origin",
    text: "When you think about your money, which feels more true?",
    optionA: "I remember exactly what I went through to earn it",
    optionB: "It feels more like something I'm stewarding than something I built",
  },
  {
    id: 11,
    spectrum: "origin",
    text: "If you lost half your portfolio tomorrow, your deepest reaction would be:",
    optionA: "I've rebuilt from scratch before. I'd do it again, but it would sting deeply.",
    optionB: "I'd feel like I let down the people or circumstances that gave me this position",
  },
  {
    id: 12,
    spectrum: "origin",
    text: "Which better describes your relationship to financial risk?",
    optionA: "I've taken real financial risks in my life — starting a business, a career bet, a big move",
    optionB: "I haven't had to take big financial risks. My situation has been more stable or supported.",
  },
  {
    id: 13,
    spectrum: "origin",
    text: "When you disagree with conventional financial wisdom, you tend to:",
    optionA: "Trust my own experience — I've seen what works in my own financial life",
    optionB: "Wonder if I'm missing something — the experts probably know more than I do",
  },
  {
    id: 14,
    spectrum: "origin",
    text: "How do you think about adding to your investments each month?",
    optionA: "Every dollar I invest is a dollar I actively earned and chose to deploy",
    optionB: "I have income or capital that flows in somewhat automatically",
  },
  {
    id: 15,
    spectrum: "origin",
    text: "Which scenario feels closer to your reality?",
    optionA: "I've had to fight for every financial advantage I have",
    optionB: "I've been fortunate — my financial starting point was better than most",
  },
  {
    id: 16,
    spectrum: "origin",
    text: "When making a big financial decision, which instinct dominates?",
    optionA: "I want control. This is my money and I need to own the outcome.",
    optionB: "I want security. I'd rather preserve what's here than bet it on my own judgment.",
  },

  // === DECISION STYLE (Independent vs Consensus) — questions 17-24 ===
  {
    id: 17,
    spectrum: "decision",
    text: "Before making a major financial decision, you typically:",
    optionA: "Do your own research and decide alone",
    optionB: "Talk to friends, advisors, or online communities before deciding",
  },
  {
    id: 18,
    spectrum: "decision",
    text: "You find an investment thesis that no one in your circle agrees with. You:",
    optionA: "If my analysis is sound, I'll invest regardless of what others think",
    optionB: "If nobody else sees it, I'm probably missing something",
  },
  {
    id: 19,
    spectrum: "decision",
    text: "How do you feel about financial advisors?",
    optionA: "I trust my own judgment more than someone who doesn't know my full situation",
    optionB: "I value having an expert perspective — they see patterns I might miss",
  },
  {
    id: 20,
    spectrum: "decision",
    text: "When you read conflicting financial advice from two credible sources, you:",
    optionA: "Form your own opinion using both inputs plus your own experience",
    optionB: "Look for a third source to break the tie — you want to find the consensus view",
  },
  {
    id: 21,
    spectrum: "decision",
    text: "Your close friend just made a killing on an investment you passed on. You think:",
    optionA: "Good for them. My strategy works for me, and I'm comfortable with my reasoning.",
    optionB: "Maybe I should reconsider — if someone I trust did well, maybe I'm being too cautious.",
  },
  {
    id: 22,
    spectrum: "decision",
    text: "Which describes your approach to learning about investing?",
    optionA: "I read primary sources — SEC filings, white papers, research — and form my own view",
    optionB: "I follow analysts, newsletters, and communities to learn what smart people are doing",
  },
  {
    id: 23,
    spectrum: "decision",
    text: "If a popular financial commentator said your portfolio was poorly constructed, you would:",
    optionA: "Shrug it off. They don't know my situation or my reasoning.",
    optionB: "Take it seriously and re-evaluate. Public credibility matters for a reason.",
  },
  {
    id: 24,
    spectrum: "decision",
    text: "When it comes to investment decisions, which feels more natural?",
    optionA: "I'd rather be wrong on my own terms than right because I followed the crowd",
    optionB: "I'd rather be right with the group than wrong trying to be contrarian",
  },

  // === VALUES ORIENTATION (Returns-Primary vs Values-Primary) — questions 25-32 ===
  {
    id: 25,
    spectrum: "values",
    text: "If two investments had identical expected returns, but one was in fossil fuels and one was in clean energy, you'd:",
    optionA: "Pick whichever has the better risk-adjusted profile — the sector is irrelevant",
    optionB: "Pick clean energy — if returns are equal, your values should break the tie",
  },
  {
    id: 26,
    spectrum: "values",
    text: "Would you accept a lower expected return to avoid investing in industries you find morally objectionable?",
    optionA: "No — my portfolio's job is to make money, not make a statement",
    optionB: "Yes — I can't genuinely hold something I find harmful, even if it pays well",
  },
  {
    id: 27,
    spectrum: "values",
    text: "When you hear about a company with great financials but terrible labor practices, you think:",
    optionA: "The market prices in everything. If it's profitable, it's a valid investment.",
    optionB: "I couldn't own it. How a company treats people matters to me personally.",
  },
  {
    id: 28,
    spectrum: "values",
    text: "Which statement better describes your investing philosophy?",
    optionA: "My portfolio and my personal values are separate domains",
    optionB: "My portfolio should reflect who I am and what I care about",
  },
  {
    id: 29,
    spectrum: "values",
    text: "How important is it to you that the companies you invest in are actively working to reduce their environmental impact?",
    optionA: "Not important — I care about their business fundamentals",
    optionB: "Very important — it's part of how I evaluate long-term viability",
  },
  {
    id: 30,
    spectrum: "values",
    text: "If you discovered that your most profitable holding was involved in something you found ethically wrong, you'd:",
    optionA: "Hold it — separating emotions from investments is a skill",
    optionB: "Sell it — no return is worth compromising what you stand for",
  },
  {
    id: 31,
    spectrum: "values",
    text: "How do you feel about so-called 'sin stocks' (tobacco, gambling, weapons)?",
    optionA: "If they perform well, they deserve a place in a diversified portfolio",
    optionB: "I'd exclude them even if they outperform — some things aren't negotiable",
  },
  {
    id: 32,
    spectrum: "values",
    text: "When choosing between two funds, one with slightly higher returns and one labeled 'socially responsible,' you'd:",
    optionA: "Go with the higher returns — labels don't change my calculus",
    optionB: "Give the socially responsible fund a serious look — alignment matters to me",
  },
];
