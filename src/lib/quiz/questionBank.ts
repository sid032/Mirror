import type { QuizQuestion } from "./questionTypes";

/**
 * The Mirror Financial Personality Assessment question bank.
 * 28 items total, 7 per spectrum, mixing forced-choice and 5-point Likert
 * per PRD §5.1. Authored for this product — not lifted from the source
 * instruments (Grable & Lytton, Barnewall, BB&K), which are cited for
 * conceptual grounding only (see src/lib/personality/spectrums.ts).
 *
 * Each question maps to exactly one spectrum and carries an explicit
 * `highPole` indicating which pole a high-scoring answer signals.
 */
export const QUESTION_BANK: QuizQuestion[] = [
  // ---------------------------------------------------------------------
  // Risk Temperament (G — Guarded / B — Bold)
  // ---------------------------------------------------------------------
  {
    id: "rt-01",
    spectrum: "riskTemperament",
    format: "likert",
    highPole: "B",
    prompt: "If my portfolio dropped 20% in a month, I'd see it mostly as a buying opportunity.",
  },
  {
    id: "rt-02",
    spectrum: "riskTemperament",
    format: "forcedChoice",
    highPole: "B",
    prompt: "A friend offers you into a high-upside, high-risk deal. You're more likely to...",
    optionA: { text: "Pass — I'd rather keep my money somewhere predictable.", pole: "G" },
    optionB: { text: "Put in an amount I can afford to lose completely.", pole: "B" },
  },
  {
    id: "rt-03",
    spectrum: "riskTemperament",
    format: "likert",
    highPole: "G",
    prompt: "I'd rather earn a lower but steady return than risk a loss chasing a higher one.",
  },
  {
    id: "rt-04",
    spectrum: "riskTemperament",
    format: "forcedChoice",
    highPole: "B",
    prompt: "Which sounds more like your ideal portfolio?",
    optionA: { text: "Mostly bonds and cash, small equity slice.", pole: "G" },
    optionB: { text: "Mostly equities, with room for something speculative.", pole: "B" },
  },
  {
    id: "rt-05",
    spectrum: "riskTemperament",
    format: "likert",
    highPole: "B",
    prompt: "I check my portfolio during a market crash out of curiosity, not dread.",
  },
  {
    id: "rt-06",
    spectrum: "riskTemperament",
    format: "likert",
    highPole: "G",
    prompt: "Losing money I've invested would bother me longer than gaining the same amount would please me.",
  },
  {
    id: "rt-07",
    spectrum: "riskTemperament",
    format: "forcedChoice",
    highPole: "G",
    prompt: "You have $10,000 to invest for a goal 10 years out. You...",
    optionA: { text: "Want to know the worst-case drawdown before anything else.", pole: "G" },
    optionB: { text: "Want to know the best-case upside before anything else.", pole: "B" },
  },

  // ---------------------------------------------------------------------
  // Origin of Capital (E — Earned / P — Passive/Inherited)
  // ---------------------------------------------------------------------
  {
    id: "oc-01",
    spectrum: "originOfCapital",
    format: "likert",
    highPole: "E",
    prompt: "Most of the money I'd invest, I built myself through work, a business, or active saving.",
  },
  {
    id: "oc-02",
    spectrum: "originOfCapital",
    format: "forcedChoice",
    highPole: "P",
    prompt: "The bulk of your investable money came from...",
    optionA: { text: "Years of my own income and deliberate saving.", pole: "E" },
    optionB: { text: "A gift, inheritance, windfall, or a partner's earnings.", pole: "P" },
  },
  {
    id: "oc-03",
    spectrum: "originOfCapital",
    format: "likert",
    highPole: "P",
    prompt: "I think of this money as something I'm stewarding more than something I made happen.",
  },
  {
    id: "oc-04",
    spectrum: "originOfCapital",
    format: "forcedChoice",
    highPole: "E",
    prompt: "When you think about your money's origin story, you feel...",
    optionA: { text: "I fought for every dollar of this and I know exactly what it cost me.", pole: "E" },
    optionB: { text: "This found its way to me more than I engineered it.", pole: "P" },
  },
  {
    id: "oc-05",
    spectrum: "originOfCapital",
    format: "likert",
    highPole: "E",
    prompt: "I'm naturally skeptical of consensus advice — I trust conclusions I've stress-tested myself.",
  },
  {
    id: "oc-06",
    spectrum: "originOfCapital",
    format: "likert",
    highPole: "P",
    prompt: "When it comes to money decisions, I'd rather defer to someone with more experience than trust my own instinct.",
  },
  {
    id: "oc-07",
    spectrum: "originOfCapital",
    format: "forcedChoice",
    highPole: "E",
    prompt: "If an advisor's recommendation contradicted your own read on a decision, you'd...",
    optionA: { text: "Trust my own read — I've earned that confidence.", pole: "E" },
    optionB: { text: "Defer to their expertise over my instinct.", pole: "P" },
  },

  // ---------------------------------------------------------------------
  // Decision Style (I — Independent / C — Consensus-seeking)
  // ---------------------------------------------------------------------
  {
    id: "ds-01",
    spectrum: "decisionStyle",
    format: "likert",
    highPole: "C",
    prompt: "Before making a financial decision, I want at least one other person to weigh in.",
  },
  {
    id: "ds-02",
    spectrum: "decisionStyle",
    format: "forcedChoice",
    highPole: "I",
    prompt: "You're about to make an investing decision. You...",
    optionA: { text: "Decide on my own once I've done my own research.", pole: "I" },
    optionB: { text: "Run it by a friend, partner, or community first.", pole: "C" },
  },
  {
    id: "ds-03",
    spectrum: "decisionStyle",
    format: "likert",
    highPole: "I",
    prompt: "I'm comfortable making a financial call and living with the outcome without seeking validation.",
  },
  {
    id: "ds-04",
    spectrum: "decisionStyle",
    format: "likert",
    highPole: "C",
    prompt: "Making an investing decision alone, with no second opinion, makes me anxious.",
  },
  {
    id: "ds-05",
    spectrum: "decisionStyle",
    format: "forcedChoice",
    highPole: "C",
    prompt: "A trusted forum or group chat is split on a decision you're facing. You...",
    optionA: { text: "Take the disagreement as a signal to keep researching with them.", pole: "C" },
    optionB: { text: "Take it as a sign to just trust your own judgment and move.", pole: "I" },
  },
  {
    id: "ds-06",
    spectrum: "decisionStyle",
    format: "likert",
    highPole: "I",
    prompt: "Once I've made up my mind on a financial decision, I rarely second-guess it because of other people's opinions.",
  },
  {
    id: "ds-07",
    spectrum: "decisionStyle",
    format: "forcedChoice",
    highPole: "I",
    prompt: "Which is closer to how you actually operate?",
    optionA: { text: "I'd rather be confidently wrong on my own call than slow and validated.", pole: "I" },
    optionB: { text: "I'd rather be slower and validated than fast and alone.", pole: "C" },
  },

  // ---------------------------------------------------------------------
  // Values Orientation (R — Returns-Primary / V — Values-Primary)
  // ---------------------------------------------------------------------
  {
    id: "vo-01",
    spectrum: "valuesOrientation",
    format: "likert",
    highPole: "V",
    prompt: "I'd accept somewhat lower expected returns to avoid investing in companies that conflict with my values.",
  },
  {
    id: "vo-02",
    spectrum: "valuesOrientation",
    format: "forcedChoice",
    highPole: "R",
    prompt: "Two similar funds are available: one is the lowest-cost, broadest option; one is values-screened but slightly costlier. You pick...",
    optionA: { text: "The lowest-cost, broadest option — performance comes first.", pole: "R" },
    optionB: { text: "The values-screened option, even at a small cost.", pole: "V" },
  },
  {
    id: "vo-03",
    spectrum: "valuesOrientation",
    format: "likert",
    highPole: "R",
    prompt: "When I invest, the only thing that really matters is the financial outcome.",
  },
  {
    id: "vo-04",
    spectrum: "valuesOrientation",
    format: "likert",
    highPole: "V",
    prompt: "I want to be able to explain to myself what my money is funding, not just what it's earning.",
  },
  {
    id: "vo-05",
    spectrum: "valuesOrientation",
    format: "forcedChoice",
    highPole: "V",
    prompt: "You find out a top-performing holding in your portfolio does business in a way you find ethically troubling. You...",
    optionA: { text: "Keep it — performance is performance.", pole: "R" },
    optionB: { text: "Look seriously at swapping it out, even if it costs some return.", pole: "V" },
  },
  {
    id: "vo-06",
    spectrum: "valuesOrientation",
    format: "likert",
    highPole: "R",
    prompt: "\"Values-based investing\" mostly sounds like a way to underperform with extra steps.",
  },
  {
    id: "vo-07",
    spectrum: "valuesOrientation",
    format: "forcedChoice",
    highPole: "V",
    prompt: "When picking between two similar asset options, what tips the decision for you?",
    optionA: { text: "Whichever has the better expected risk-adjusted return, full stop.", pole: "R" },
    optionB: { text: "Whichever one I'd feel better about owning, all else equal.", pole: "V" },
  },
];

export const QUESTIONS_PER_SPECTRUM = 7;
export const TOTAL_QUESTIONS = QUESTION_BANK.length;
