import type { RiskTemperamentPole, OriginOfCapitalPole, DecisionStylePole, ValuesOrientationPole } from "./spectrums";

/**
 * The 16 four-letter personality codes.
 * Letter order is fixed: Risk Temperament — Origin of Capital — Decision Style — Values Orientation.
 * e.g. "BEIR" = Bold, Earned, Independent, Returns-Primary.
 */
export type PersonalityCode =
  | "GEIR" | "GEIV" | "GECR" | "GECV"
  | "GPIR" | "GPIV" | "GPCR" | "GPCV"
  | "BEIR" | "BEIV" | "BECR" | "BECV"
  | "BPIR" | "BPIV" | "BPCR" | "BPCV";

export type FamilyName = "The Steady Hands" | "The Safe-and-Sound" | "The Full Send" | "The Big Swing";

export interface PersonalityType {
  code: PersonalityCode;
  name: string;
  family: FamilyName;
  tagline: string;
  description: string;
  strength: string;
  blindSpot: string;
  /** Hex accent color, e.g. "#1B4F5C". */
  accentColor: string;
  /** Single-color line/emoji-style icon concept, e.g. "a tortoise, line-art, sunglasses on". */
  iconConcept: string;
  poles: {
    riskTemperament: RiskTemperamentPole;
    originOfCapital: OriginOfCapitalPole;
    decisionStyle: DecisionStylePole;
    valuesOrientation: ValuesOrientationPole;
  };
}

export const FAMILIES: Record<FamilyName, { builtFrom: string; dominantTemperament: string }> = {
  "The Steady Hands": {
    builtFrom: "Guarded + Earned (GE__)",
    dominantTemperament: "Careful with money because you fought for it — trust your own judgment, not the room's.",
  },
  "The Safe-and-Sound": {
    builtFrom: "Guarded + Passive (GP__)",
    dominantTemperament: "Careful with money that wasn't a personal battle to acquire — protect it, don't test it.",
  },
  "The Full Send": {
    builtFrom: "Bold + Earned (BE__)",
    dominantTemperament: "Took real risk to get here and see no reason to stop — trust your own nerve.",
  },
  "The Big Swing": {
    builtFrom: "Bold + Passive (BP__)",
    dominantTemperament:
      "Comfortable with risk on money that came to you a different way — chasing upside without the scar tissue that usually earns caution.",
  },
};

export const PERSONALITY_TYPES: Record<PersonalityCode, PersonalityType> = {
  GEIR: {
    code: "GEIR",
    name: "Old Money Energy",
    family: "The Steady Hands",
    tagline: "New money panics. You just rebalance.",
    description:
      "You built this yourself, and you're not letting a hot tip or a headline talk you out of the plan. Boring and rich beats exciting and broke, and you made peace with that trade a long time ago.",
    strength: "Rarely panic-sells; your conviction is earned, not borrowed.",
    blindSpot: "Can hold onto \"safe\" long past the point it's actually costing you growth.",
    accentColor: "#1B4F5C",
    iconConcept: "a tortoise, line-art, sunglasses on",
    poles: { riskTemperament: "G", originOfCapital: "E", decisionStyle: "I", valuesOrientation: "R" },
  },
  GEIV: {
    code: "GEIV",
    name: "Built Different",
    family: "The Steady Hands",
    tagline: "Earned it your way. Keeping it your way too.",
    description:
      "You made this money by taking real risk, and you decide, alone, exactly where it goes — including making sure it doesn't fund anything you'd be embarrassed to explain. Careful and principled was never a contradiction for you.",
    strength: "Rare combination of discipline and principle — you don't compromise on either.",
    blindSpot: "Values-screening can quietly narrow your options more than you've priced in.",
    accentColor: "#1E5C4A",
    iconConcept: "an oak tree, line-art, deep roots visible",
    poles: { riskTemperament: "G", originOfCapital: "E", decisionStyle: "I", valuesOrientation: "V" },
  },
  GECR: {
    code: "GECR",
    name: "Verified",
    family: "The Steady Hands",
    tagline: "I built this. I'm still asking around first.",
    description:
      "You earned every dollar of this and you're careful with all of it — but you're also the one who won't move until someone else has checked the math. That's not indecision, that's how you've stayed out of trouble this long.",
    strength: "Rigorous due diligence — you rarely act on incomplete information.",
    blindSpot: "Seeking consensus on a guarded strategy can mean you move too slowly to act at all.",
    accentColor: "#2A6B78",
    iconConcept: "a lighthouse, line-art",
    poles: { riskTemperament: "G", originOfCapital: "E", decisionStyle: "C", valuesOrientation: "R" },
  },
  GECV: {
    code: "GECV",
    name: "Receipts and Ethics",
    family: "The Steady Hands",
    tagline: "Careful money, clear conscience, group-approved.",
    description:
      "You earned this the hard way, you're not reckless with it, and you want the people you trust and the values you hold both in the room for every call. Investing solo and fast just isn't your move.",
    strength: "Builds portfolios that survive scrutiny — from you, your people, and your conscience.",
    blindSpot: "Waiting for group buy-in on values-aligned picks can mean missing the window.",
    accentColor: "#2F6E5E",
    iconConcept: "a grove of trees, line-art",
    poles: { riskTemperament: "G", originOfCapital: "E", decisionStyle: "C", valuesOrientation: "V" },
  },
  GPIR: {
    code: "GPIR",
    name: "Don't Touch My Bag",
    family: "The Safe-and-Sound",
    tagline: "Didn't earn it. Absolutely not losing it.",
    description:
      "However this money found you, you know exactly what it's worth, and your instinct is to protect it, not stress-test it. You'll make the call yourself — you just don't need the call to be exciting.",
    strength: "Excellent at capital preservation and avoiding unforced errors.",
    blindSpot: "Independence plus caution can mean you don't ask for help even when a second opinion would improve the plan.",
    accentColor: "#3B7A8C",
    iconConcept: "a shield, line-art, simple",
    poles: { riskTemperament: "G", originOfCapital: "P", decisionStyle: "I", valuesOrientation: "R" },
  },
  GPIV: {
    code: "GPIV",
    name: "Quiet Money",
    family: "The Safe-and-Sound",
    tagline: "Low volatility. High standards.",
    description:
      "You're protective of what you have and you'd rather decide alone than by committee, but underneath the caution is a real point of view about what your money should stand for. You don't post about your values — you just don't fund what violates them.",
    strength: "Quietly consistent — your values-aligned choices don't waver with headlines.",
    blindSpot: "Going it alone on a values-screen can mean you never stress-test whether the screen still fits you.",
    accentColor: "#3F7D6E",
    iconConcept: "a compass, line-art",
    poles: { riskTemperament: "G", originOfCapital: "P", decisionStyle: "I", valuesOrientation: "V" },
  },
  GPCR: {
    code: "GPCR",
    name: "Ask First",
    family: "The Safe-and-Sound",
    tagline: "Sleep easy. Check twice. Repeat.",
    description:
      "Preservation is the whole game for you, and you feel best after talking the plan through with someone you trust. There's no shame in wanting backup — it's kept you out of situations your bolder friends aren't laughing about anymore.",
    strength: "Rarely blindsided — you build in checks before you build in risk.",
    blindSpot: "The safest-sounding option in the room isn't always the safest one on paper.",
    accentColor: "#4A8AA0",
    iconConcept: "a bird's nest with an egg, line-art",
    poles: { riskTemperament: "G", originOfCapital: "P", decisionStyle: "C", valuesOrientation: "R" },
  },
  GPCV: {
    code: "GPCV",
    name: "Soft Life, Solid Values",
    family: "The Safe-and-Sound",
    tagline: "Protect the peace. Protect the principles.",
    description:
      "You protect what you have, you like company while you decide, and you want your money to actually reflect what you care about. A good plan, for you, is one the whole group can agree on and you can still feel good about later.",
    strength: "Builds portfolios the whole crew can actually get behind.",
    blindSpot: "Consensus-seeking on values calls can mean the loudest voice in the room wins, not the most informed one.",
    accentColor: "#4C8A78",
    iconConcept: "a hearth flame in a simple house outline, line-art",
    poles: { riskTemperament: "G", originOfCapital: "P", decisionStyle: "C", valuesOrientation: "V" },
  },
  BEIR: {
    code: "BEIR",
    name: "Self-Made",
    family: "The Full Send",
    tagline: "Built the bag yourself. Now watch it grow.",
    description:
      "You took the risk, you built the thing, and you're absolutely not playing it safe with what it made you. You call your own shots and you're here for growth, not comfort. This is the energy that builds fortunes — and occasionally torches them, and you know that too.",
    strength: "Genuine conviction under pressure — you don't flinch at volatility you chose on purpose.",
    blindSpot: "Confidence in your own read can tip into ignoring signals that would make anyone else pause.",
    accentColor: "#C1441E",
    iconConcept: "a lit torch, line-art",
    poles: { riskTemperament: "B", originOfCapital: "E", decisionStyle: "I", valuesOrientation: "R" },
  },
  BEIV: {
    code: "BEIV",
    name: "Moral of the Story",
    family: "The Full Send",
    tagline: "Big risk. Bigger principles.",
    description:
      "You made this money betting on yourself, and there's no version of you that parks it somewhere that contradicts what you believe. Bold and values-driven was never a contradiction — it's just how you run things.",
    strength: "Puts real conviction behind values-aligned bets instead of hedging them into irrelevance.",
    blindSpot: "Values-driven confidence can start to feel like proof you're right, even when the market disagrees.",
    accentColor: "#D14A2A",
    iconConcept: "a phoenix silhouette, line-art",
    poles: { riskTemperament: "B", originOfCapital: "E", decisionStyle: "I", valuesOrientation: "V" },
  },
  BECR: {
    code: "BECR",
    name: "Green Light",
    family: "The Full Send",
    tagline: "I'll take the risk. Let me just run it by the group.",
    description:
      "You've taken real risks to get where you are, and you're ready to take more — you just like running the play by people you trust before you commit. That's not hesitation, that's turning a good idea into a great one before capital moves.",
    strength: "Bold ideas get pressure-tested before capital goes behind them.",
    blindSpot: "A confident room can talk itself into a risk that none of you would take alone.",
    accentColor: "#DB5A2E",
    iconConcept: "a megaphone, line-art",
    poles: { riskTemperament: "B", originOfCapital: "E", decisionStyle: "C", valuesOrientation: "R" },
  },
  BECV: {
    code: "BECV",
    name: "For The Culture",
    family: "The Full Send",
    tagline: "Bet on yourself. Then bet on something bigger.",
    description:
      "You earned this by taking real chances, and you want it to keep taking chances — on causes and companies you actually believe in. You want company for the ride, because the biggest bets are more fun, and safer, made with people who believe what you believe.",
    strength: "Rallies real capital behind real conviction — this isn't values-as-decoration.",
    blindSpot: "Shared enthusiasm for a cause can crowd out a clear-eyed look at the numbers.",
    accentColor: "#E06A3E",
    iconConcept: "a raised-banner mark, line-art",
    poles: { riskTemperament: "B", originOfCapital: "E", decisionStyle: "C", valuesOrientation: "V" },
  },
  BPIR: {
    code: "BPIR",
    name: "Send It",
    family: "The Big Swing",
    tagline: "Didn't earn it slow. Not growing it slow either.",
    description:
      "However this money found you, you're not treating it like something fragile. You make the call yourself, you're built for volatility, and you're chasing upside on your own terms. Nobody's blessing required.",
    strength: "Genuinely comfortable with volatility — you don't confuse a drawdown with a mistake.",
    blindSpot: "No one checking your logic means no one catching it when the logic is wrong.",
    accentColor: "#E8792E",
    iconConcept: "a comet, line-art",
    poles: { riskTemperament: "B", originOfCapital: "P", decisionStyle: "I", valuesOrientation: "R" },
  },
  BPIV: {
    code: "BPIV",
    name: "Wild Card, Good Heart",
    family: "The Big Swing",
    tagline: "Bold on the outside. Principled underneath.",
    description:
      "You're comfortable with risk and comfortable deciding solo, but you're not chasing return just to chase it — you want the upside and the alignment. It's a rare combo, and honestly, you know it.",
    strength: "Doesn't need consensus to hold a values line under pressure.",
    blindSpot: "Going solo on both risk and values means your blind spots have no one checking them.",
    accentColor: "#EA8642",
    iconConcept: "a fox, line-art, alert posture",
    poles: { riskTemperament: "B", originOfCapital: "P", decisionStyle: "I", valuesOrientation: "V" },
  },
  BPCR: {
    code: "BPCR",
    name: "Hype Squad",
    family: "The Big Swing",
    tagline: "In it for the gains. In it with the group chat.",
    description:
      "However this money came to you, you're ready to swing for it, and you're happiest doing it alongside people just as fired up as you are. Energy is part of your edge — just make sure the group's actually right about something, not just loud.",
    strength: "Brings genuine energy and speed to opportunities others are still deliberating on.",
    blindSpot: "Group excitement is a terrible substitute for a plan, and the easiest way to lose money fast.",
    accentColor: "#F0954E",
    iconConcept: "a rocket, line-art",
    poles: { riskTemperament: "B", originOfCapital: "P", decisionStyle: "C", valuesOrientation: "R" },
  },
  BPCV: {
    code: "BPCV",
    name: "Good Vibes, Big Bets",
    family: "The Big Swing",
    tagline: "Bold, values-led, better with backup.",
    description:
      "You want real growth and you want your money to actually stand for something, and you'd rather figure both out with people who get it than alone with a spreadsheet. You bring the energy; the group sharpens the thesis.",
    strength: "Turns shared conviction into actual action instead of just talk.",
    blindSpot: "It's easy to mistake a room's enthusiasm for a room's expertise.",
    accentColor: "#F5A25A",
    iconConcept: "a sparkler burst, line-art",
    poles: { riskTemperament: "B", originOfCapital: "P", decisionStyle: "C", valuesOrientation: "V" },
  },
};

export function getPersonalityType(code: PersonalityCode): PersonalityType {
  return PERSONALITY_TYPES[code];
}

export const ALL_PERSONALITY_CODES = Object.keys(PERSONALITY_TYPES) as PersonalityCode[];
