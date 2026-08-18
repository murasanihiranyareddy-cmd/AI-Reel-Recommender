import { Reel, TechCategory, DifficultyLevel } from "./reel";
import { LatentInterestProfile } from "./profile";

export interface CandidateScoreBreakdown {
  reelId: string;
  title: string;
  category: TechCategory;
  semanticScore: number;
  difficultyScore: number;
  substanceScore: number;
  hypePenalty: number;
  redundancyPenalty: number;
  finalScore: number;
  isDisqualified: boolean;
  disqualificationReason?: string;
}

export interface StructuredExplanation {
  currentReel: string;
  interestDetected: string;
  why: string;
  recommendedTechReel: string;
  category: TechCategory;
  whyThisRecommendation: string;
  difficulty: DifficultyLevel;
  confidence: "High" | "Medium" | "Low";
  formattedText: string;
}

export interface RecommendationResult {
  recommendedReel: Reel;
  inferredProfile: LatentInterestProfile;
  explanation: StructuredExplanation;
  rankedCandidates: CandidateScoreBreakdown[];
}
