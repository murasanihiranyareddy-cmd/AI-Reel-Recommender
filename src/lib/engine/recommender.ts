import { Reel } from "@/types/reel";
import { StudentInteraction } from "@/types/interaction";
import { RecommendationResult } from "@/types/recommendation";
import { MOCK_REELS } from "@/data/mockReels";
import { inferStudentProfile } from "./inference";
import { scoreCandidates } from "./scoring";
import { generateStructuredExplanation } from "./explainer";

export interface RecommenderOptions {
  catalog?: Reel[];
  currentReelId?: string;
  referenceTimestamp?: number;
}

/**
 * Main recommendation pipeline orchestrator for 'THE ALGORITHM KNOWS YOU TOO WELL'.
 * Fully deterministic, purely in-memory, highly explainable.
 */
export function recommendNextReel(
  interactions: StudentInteraction[],
  options: RecommenderOptions = {}
): RecommendationResult {
  const catalog = options.catalog ?? MOCK_REELS;
  const reelMap = new Map<string, Reel>(catalog.map((r) => [r.id, r]));

  // 1. Determine Current Reel
  const currentReelId =
    options.currentReelId ??
    (interactions.length > 0 ? interactions[interactions.length - 1].reelId : undefined);
  const currentReel = currentReelId ? reelMap.get(currentReelId) : undefined;

  // 2. Infer Latent Interest Profile (Cross-signal semantic synthesis)
  const inferredProfile = inferStudentProfile(
    interactions,
    catalog,
    options.referenceTimestamp
  );

  // 3. Score & Rank All Candidates
  const rankedCandidates = scoreCandidates(
    catalog,
    inferredProfile,
    interactions,
    currentReelId
  );

  // 4. Select Top Non-Disqualified Candidate
  const topCandidateBreakdown = rankedCandidates.find((c) => !c.isDisqualified);
  const topCandidateId = topCandidateBreakdown ? topCandidateBreakdown.reelId : catalog[0].id;
  const recommendedReel = reelMap.get(topCandidateId) ?? catalog[0];

  // 5. Generate Transparent Structured Explanation
  const explanation = generateStructuredExplanation(
    currentReel,
    recommendedReel,
    inferredProfile,
    interactions.length
  );

  return {
    recommendedReel,
    inferredProfile,
    explanation,
    rankedCandidates,
  };
}
