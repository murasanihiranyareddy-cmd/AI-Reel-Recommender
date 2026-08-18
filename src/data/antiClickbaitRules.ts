export const QUALITY_THRESHOLDS = {
  /**
   * Maximum hype score permitted for a candidate to be eligible for recommendation.
   * If a reel exceeds this hype threshold AND has low substance, it is disqualified.
   */
  MAX_PERMISSIBLE_HYPE_SCORE: 0.70,

  /**
   * Minimum substance score required to bypass strict hype gating.
   */
  MIN_REQUIRED_SUBSTANCE_SCORE: 0.35,

  /**
   * Weight multipliers for scoring engine
   */
  HYPE_PENALTY_WEIGHT: 0.30,
  SUBSTANCE_REWARD_WEIGHT: 0.25,
};

/**
 * Clickbait / Sensationalist patterns that signal low-effort hype
 */
export const HYPE_BUZZWORD_PATTERNS = [
  /get rich/i,
  /make \$\d+/i,
  /guaranteed job/i,
  /in \d+ days/i,
  /in \d+ weeks/i,
  /in \d+ hours/i,
  /secret tools/i,
  /replace programmers/i,
  /stop learning coding/i,
  /effortless/i,
  /hack your way/i,
];

/**
 * Evaluates whether text content contains known sensationalist clickbait cues
 */
export function detectHypeMarkers(text: string): { markerCount: number; matchedPatterns: string[] } {
  const matched: string[] = [];
  for (const pattern of HYPE_BUZZWORD_PATTERNS) {
    if (pattern.test(text)) {
      matched.push(pattern.source);
    }
  }
  return {
    markerCount: matched.length,
    matchedPatterns: matched,
  };
}
