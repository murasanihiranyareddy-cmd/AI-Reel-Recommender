import { Reel } from "@/types/reel";
import { QUALITY_THRESHOLDS, detectHypeMarkers } from "@/data/antiClickbaitRules";

export interface QualityAssessment {
  isDisqualified: boolean;
  disqualificationReason?: string;
  hypePenalty: number;
  substanceScore: number;
}

/**
 * Assesses educational substance vs. sensationalist clickbait for a Reel candidate.
 * Disqualifies or applies severe penalties to low-substance hype traps.
 */
export function evaluateQuality(reel: Reel): QualityAssessment {
  const { hypeScore, substanceScore } = reel.semanticProfile;

  // Check explicit text markers in caption and title
  const textCues = detectHypeMarkers(`${reel.title} ${reel.caption}`);

  // Disqualification condition: High hype AND low substance
  if (
    hypeScore >= QUALITY_THRESHOLDS.MAX_PERMISSIBLE_HYPE_SCORE &&
    substanceScore < QUALITY_THRESHOLDS.MIN_REQUIRED_SUBSTANCE_SCORE
  ) {
    return {
      isDisqualified: true,
      disqualificationReason: `Exceeds maximum hype threshold (${(hypeScore * 100).toFixed(0)}%) with insufficient educational substance (${(substanceScore * 100).toFixed(0)}%). Disqualified by anti-clickbait guard.`,
      hypePenalty: 1.0,
      substanceScore,
    };
  }

  if (textCues.markerCount >= 2 && substanceScore < 0.3) {
    return {
      isDisqualified: true,
      disqualificationReason: `Detected multiple sensationalist clickbait patterns (${textCues.matchedPatterns.join(", ")}) with low substance score.`,
      hypePenalty: 1.0,
      substanceScore,
    };
  }

  // Linear continuous penalty for remaining candidates
  const penalty = hypeScore * QUALITY_THRESHOLDS.HYPE_PENALTY_WEIGHT;

  return {
    isDisqualified: false,
    hypePenalty: penalty,
    substanceScore,
  };
}
