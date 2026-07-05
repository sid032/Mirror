import { FinancialPersonalityType, FinancialPersonalityCode } from "./types";

export const personalityTypes: Record<FinancialPersonalityCode, FinancialPersonalityType> = {
  GEIR: {
    code: "GEIR",
    name: "The Ironclad",
    tagline: "Built it yourself. Protecting it your way.",
    emoji: "🛡️",
    color: "from-slate-600 to-slate-800",
    profile:
      "You earned your capital through hard work and risk-taking, and you're not about to gamble it away. You trust your own research over the crowd's opinion, and you optimize for returns, not feelings. Your portfolio is a fortress — diversified, deliberate, and built to weather storms without panic-selling. You don't need anyone's permission to hold your position.",
    strengths: [
      "Disciplined risk management rooted in personal experience",
      "Independent research habits — immune to herd mentality",
      "Clear-eyed focus on measurable outcomes",
    ],
    blindSpots: [
      "May miss opportunities by being too defensive with hard-earned capital",
      "Can dismiss valid outside perspectives as noise",
      "Risk of analysis paralysis — wanting perfect data before acting",
    ],
    assetEmphasis: "Conservative equity/bond mix with a tilt toward value stocks and dividend payers",
  },
  GEIV: {
    code: "GEIV",
    name: "The Architect",
    tagline: "Building wealth with purpose, brick by brick.",
    emoji: "📐",
    color: "from-emerald-600 to-teal-700",
    profile:
      "You've built your capital through your own effort and you want it to reflect who you are, not just what returns the most. You do your own homework and invest according to principles, even when the crowd goes the other way. For you, the portfolio isn't just a number — it's a statement about the world you want to live in.",
    strengths: [
      "Strong conviction rooted in both personal experience and values",
      "Willing to accept lower returns for alignment with beliefs",
      "Thorough, independent research process",
    ],
    blindSpots: [
      "May over-concentrate in values-aligned sectors at the cost of diversification",
      "Can be slow to adapt when values-aligned investments underperform structurally",
      "Risk of conflating moral conviction with investment conviction",
    ],
    assetEmphasis: "ESG-tilted equities and green bonds with conservative overall allocation",
  },
  GECR: {
    code: "GECR",
    name: "The Strategist",
    tagline: "Earned it the hard way. Plans it the smart way.",
    emoji: "♟️",
    color: "from-blue-600 to-indigo-700",
    profile:
      "You've earned your wealth firsthand and you're careful with it — but you know you don't have to figure everything out alone. You read widely, consult trusted sources, and build your approach from the best available thinking. Your portfolio reflects collective wisdom filtered through personal caution.",
    strengths: [
      "Combines personal financial discipline with willingness to learn",
      "Good at synthesizing expert opinions into a coherent plan",
      "Risk-aware without being risk-paralyzed",
    ],
    blindSpots: [
      "Can delay decisions waiting for consensus that never fully forms",
      "May over-rely on expert opinion during market stress",
      "Risk of information overload from too many advisory inputs",
    ],
    assetEmphasis: "Balanced 60/40-style allocation with advisor-recommended index funds",
  },
  GECV: {
    code: "GECV",
    name: "The Steward",
    tagline: "Earned it with effort. Investing it with intention.",
    emoji: "🌿",
    color: "from-green-600 to-emerald-700",
    profile:
      "You built your wealth through your own work and you feel a responsibility to invest it meaningfully — not just profitably. You're cautious by nature but open to guidance, especially from advisors and communities that share your values. Your ideal portfolio does well by doing good, and you want to understand why every dollar is where it is.",
    strengths: [
      "Deep sense of financial responsibility and purpose",
      "Open to expert guidance while maintaining personal standards",
      "Patient, long-term orientation aligned with values",
    ],
    blindSpots: [
      "May sacrifice returns for values alignment beyond what's necessary",
      "Can be swayed by values-based marketing without rigorous analysis",
      "Risk of guilt-driven investing decisions",
    ],
    assetEmphasis: "Impact-focused funds with conservative, advisor-guided allocation",
  },
  GPIR: {
    code: "GPIR",
    name: "The Sentinel",
    tagline: "Guarding the legacy. Trusting no one's plan but your own.",
    emoji: "🏛️",
    color: "from-amber-700 to-yellow-800",
    profile:
      "Your capital came to you — through inheritance, windfall, or passive growth — and your instinct is to protect it fiercely. You do your own research, make your own calls, and focus squarely on preserving and growing what you have. You're skeptical of advisors who don't have skin in the game and prefer simple, transparent investments you can monitor yourself.",
    strengths: [
      "Strong preservation instinct protects against catastrophic loss",
      "Self-reliant research approach avoids conflicts of interest",
      "Clear-headed focus on capital preservation over speculation",
    ],
    blindSpots: [
      "Preservation focus may lead to under-investing and losing to inflation",
      "Distrust of advisors can mean missing genuinely useful guidance",
      "May struggle to deploy capital actively when opportunities arise",
    ],
    assetEmphasis: "Treasury bonds, gold, and blue-chip dividend stocks — capital preservation first",
  },
  GPIV: {
    code: "GPIV",
    name: "The Keeper",
    tagline: "Preserving what matters — the wealth and the principles behind it.",
    emoji: "🔑",
    color: "from-violet-600 to-purple-700",
    profile:
      "You received your capital and feel a duty to both protect it and use it meaningfully. You trust your own judgment on where your money should go, guided by principles rather than pure return chasing. For you, wealth is a responsibility, and the portfolio should reflect the values you want to carry forward.",
    strengths: [
      "Principled approach to wealth stewardship",
      "Independent thinker with a values compass",
      "Naturally conservative — won't chase trends that conflict with beliefs",
    ],
    blindSpots: [
      "May be too rigid in values criteria, limiting investment universe",
      "Risk of decision paralysis when values and returns conflict directly",
      "Can underestimate the importance of active portfolio management",
    ],
    assetEmphasis: "Values-screened bonds and equities with a preservation-first posture",
  },
  GPCR: {
    code: "GPCR",
    name: "The Anchor",
    tagline: "Steady hands. Trusted voices. Measured moves.",
    emoji: "⚓",
    color: "from-cyan-600 to-blue-700",
    profile:
      "You came into your capital passively and you're cautious about risking what you didn't build yourself. You lean on trusted advisors, financial communities, and proven strategies rather than going it alone. You'd rather move slowly and correctly than take a bold swing you can't defend. Stability is the plan.",
    strengths: [
      "Realistic about what you don't know — willingness to seek help",
      "Conservative instincts provide natural downside protection",
      "Methodical, process-driven approach to financial decisions",
    ],
    blindSpots: [
      "Over-reliance on advisors can mask lack of personal financial literacy",
      "May pay excessive fees for advice that isn't adding value",
      "Risk of status-quo bias — staying in a default allocation too long",
    ],
    assetEmphasis: "Target-date funds and managed allocation strategies via trusted platforms",
  },
  GPCV: {
    code: "GPCV",
    name: "The Nurturer",
    tagline: "Wealth received with care. Invested with conscience.",
    emoji: "🌱",
    color: "from-lime-600 to-green-700",
    profile:
      "You received your wealth and feel deeply that it should serve a purpose beyond just growing. You're naturally cautious and prefer to invest alongside communities and advisors who share your values. Your portfolio is as much about the impact as the return — you want to nurture growth in the world, not just in your account balance.",
    strengths: [
      "Strong alignment between personal values and financial behavior",
      "Community-oriented approach provides accountability and support",
      "Patient, nurturing investment style suited to long-term impact",
    ],
    blindSpots: [
      "May sacrifice too much return for impact without measuring actual outcomes",
      "Can be taken advantage of by feel-good marketing from funds with thin impact credentials",
      "Risk of financial passivity — assuming good intentions equal good outcomes",
    ],
    assetEmphasis: "Community development bonds, impact funds, and ESG-screened conservative allocation",
  },
  BEIR: {
    code: "BEIR",
    name: "The Maverick",
    tagline: "Built it from nothing. Betting on what's next.",
    emoji: "🚀",
    color: "from-red-500 to-orange-600",
    profile:
      "You made your money by taking risks, and you invest the same way — boldly, independently, and with your eyes on maximum returns. You trust your gut, you move fast, and you're comfortable with volatility because you've lived through worse. You don't need hand-holding or a committee. You need an edge.",
    strengths: [
      "High risk tolerance backed by real experience with volatility",
      "Decisive and action-oriented — no paralysis by analysis",
      "Entrepreneurial instinct for spotting asymmetric opportunities",
    ],
    blindSpots: [
      "Overconfidence from past success — survivorship bias in your own narrative",
      "May concentrate too heavily in high-conviction bets without hedging",
      "Risk of confusing luck with skill in a bull market",
    ],
    assetEmphasis: "Growth stocks, crypto allocation, and concentrated high-conviction positions",
  },
  BEIV: {
    code: "BEIV",
    name: "The Trailblazer",
    tagline: "Self-made, purpose-driven, and ahead of the curve.",
    emoji: "🌄",
    color: "from-orange-500 to-amber-600",
    profile:
      "You earned your capital through personal risk-taking and you want it to blaze a trail — not just make money, but fund the future you believe in. You make independent calls, you're comfortable with volatility, and you'll back values-aligned investments even when the conventional wisdom says otherwise. You're here to prove that conviction and returns aren't opposites.",
    strengths: [
      "Rare combination of boldness and principled conviction",
      "Willing to bet on emerging sectors others haven't validated yet",
      "Personal experience with risk makes you resilient in drawdowns",
    ],
    blindSpots: [
      "May over-allocate to values-aligned bets without sufficient diversification",
      "Risk of mission-driven tunnel vision on specific themes",
      "Can underestimate how long values-driven investments take to prove out",
    ],
    assetEmphasis: "Clean energy, impact-driven growth stocks, and sustainable-theme ETFs with higher equity allocation",
  },
  BECR: {
    code: "BECR",
    name: "The Captain",
    tagline: "Self-made and sharp — assembling the best crew for the voyage.",
    emoji: "🎯",
    color: "from-indigo-500 to-blue-600",
    profile:
      "You've built your wealth through your own efforts and you're not afraid to bet big — but you're smart enough to bring the best minds along for the ride. You read the research, listen to the analysts, and pressure-test your thesis before you move. You lead, but you lead by assembling and curating the best available intelligence.",
    strengths: [
      "Combines boldness with intellectual humility",
      "Excellent at synthesizing multiple expert viewpoints into action",
      "Risk tolerance backed by diligent preparation",
    ],
    blindSpots: [
      "Can over-engineer decisions by consulting too many sources",
      "May anchor too heavily on consensus during inflection points",
      "Risk of bold positioning with slow execution",
    ],
    assetEmphasis: "Diversified growth portfolio across sectors, tilted toward analyst-favored positions",
  },
  BECV: {
    code: "BECV",
    name: "The Catalyst",
    tagline: "Earned it, believes in it, and rallying others to the cause.",
    emoji: "⚡",
    color: "from-yellow-500 to-orange-500",
    profile:
      "You built your wealth yourself and you're putting it to work for something bigger. You're bold, values-driven, and you don't go it alone — you seek out communities, experts, and movements that align with your mission. For you, investing is activism with a compound interest rate. You want to change the system from the inside.",
    strengths: [
      "Powerful combination of conviction, capital, and community",
      "Willing to take bold positions for values-driven outcomes",
      "Inspires and attracts co-investors to shared missions",
    ],
    blindSpots: [
      "May conflate community enthusiasm with investment quality",
      "Risk of movement-driven FOMO on values-aligned assets",
      "Can overlook diversification when a cause feels urgent",
    ],
    assetEmphasis: "Impact investing, community solar/clean energy funds, and stakeholder-focused equities",
  },
  BPIR: {
    code: "BPIR",
    name: "The Voyager",
    tagline: "Inherited the means. Charting your own course.",
    emoji: "🧭",
    color: "from-sky-500 to-cyan-600",
    profile:
      "You came into your capital passively, but you're not content to let it sit. You're bold, independent, and hungry for returns — treating your inherited or passive wealth as fuel for exploration, not a museum piece. You trust your own judgment over advisors and you're willing to venture into volatile territory for outsized gains.",
    strengths: [
      "Willingness to deploy passive capital actively and ambitiously",
      "Independent thinking prevents herd behavior",
      "Comfortable with volatility — treats drawdowns as buying opportunities",
    ],
    blindSpots: [
      "May take outsized risks with capital you didn't experience building",
      "Overconfidence in independent judgment without earned-experience calibration",
      "Risk of treating investing as entertainment rather than stewardship",
    ],
    assetEmphasis: "High-growth equities, emerging markets, and a meaningful crypto allocation",
  },
  BPIV: {
    code: "BPIV",
    name: "The Visionary",
    tagline: "Means to dream big. Values to aim true.",
    emoji: "🔭",
    color: "from-purple-500 to-pink-600",
    profile:
      "You received your capital and you see it as a canvas for the future you want to create. Bold, independent, and values-driven, you invest in the long arc of change — backing tomorrow's solutions even when today's market doesn't see them yet. You're comfortable being early, being wrong for a while, and holding through the noise.",
    strengths: [
      "Long-term, thesis-driven approach aligned with personal mission",
      "Comfortable being contrarian on values-driven investments",
      "Capital position allows patience that most investors can't afford",
    ],
    blindSpots: [
      "Being early can look identical to being wrong — need exit criteria",
      "Risk of narrative-driven investing without fundamental anchoring",
      "May underweight near-term financial needs for long-term vision",
    ],
    assetEmphasis: "Venture-style public market positions, clean tech, and frontier impact investments",
  },
  BPCR: {
    code: "BPCR",
    name: "The Navigator",
    tagline: "Boldly steering inherited wealth with expert counsel at the helm.",
    emoji: "🗺️",
    color: "from-teal-500 to-emerald-600",
    profile:
      "You came into your capital passively but you're not passive about growing it. Bold by nature, you want to take big swings — but you're wise enough to surround yourself with smart advisors and proven frameworks. You synthesize expert guidance with your own ambition to chart an aggressive but informed course.",
    strengths: [
      "Combines boldness with willingness to leverage expertise",
      "Comfortable delegating parts of the process while maintaining strategic control",
      "Ambitious growth orientation with a safety net of advice",
    ],
    blindSpots: [
      "May outsource too much conviction to advisors during volatile periods",
      "Risk of bold positioning without deep personal understanding of the risks",
      "Can be whipsawed between personal ambition and advisor caution",
    ],
    assetEmphasis: "Aggressively diversified global portfolio guided by advisor allocation models",
  },
  BPCV: {
    code: "BPCV",
    name: "The Harmonizer",
    tagline: "Aligning inherited wealth with the world it should serve.",
    emoji: "🎵",
    color: "from-pink-500 to-rose-600",
    profile:
      "You received your wealth and you feel the weight of that — the opportunity to use capital for something that matters. Bold enough to take non-obvious positions, values-driven enough to care where every dollar goes, and community-oriented enough to want alignment with people who share your mission. You're trying to harmonize growth with meaning.",
    strengths: [
      "Deep values alignment creates durable investment conviction",
      "Community-supported approach provides accountability and idea flow",
      "Bold enough to back long-term impact themes",
    ],
    blindSpots: [
      "May prioritize narrative appeal over financial fundamentals",
      "Risk of values-fatigue — burnout from trying to optimize for too many non-financial factors",
      "Can underestimate the difficulty of measuring real-world impact",
    ],
    assetEmphasis: "Community development finance, impact bonds, and values-screened global equities",
  },
};

export function getPersonalityType(code: FinancialPersonalityCode): FinancialPersonalityType {
  return personalityTypes[code];
}

export function getAllTypes(): FinancialPersonalityType[] {
  return Object.values(personalityTypes);
}
