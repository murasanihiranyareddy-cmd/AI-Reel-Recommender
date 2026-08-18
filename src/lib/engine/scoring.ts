import { Reel, DifficultyLevel } from "@/types/reel";
import { StudentInteraction } from "@/types/interaction";
import { LatentInterestProfile } from "@/types/profile";
import { CandidateScoreBreakdown } from "@/types/recommendation";
import { evaluateQuality } from "./qualityGuard";

const DIFFICULTY_NUM: Record<DifficultyLevel, number> = {
  Beginner: 1,
  Intermediate: 2,
  Advanced: 3,
};

/**
 * Calculates difficulty alignment between student level and candidate reel level.
 * Rewards matching level and mild progression (+1), penalizes extreme mismatches (+2).
 */
function calculateDifficultyFit(studentLevel: DifficultyLevel, candidateLevel: DifficultyLevel): number {
  const sNum = DIFFICULTY_NUM[studentLevel] || 1;
  const cNum = DIFFICULTY_NUM[candidateLevel] || 1;
  const diff = Math.abs(sNum - cNum);

  if (diff === 0) return 1.0;     // Perfect match
  if (diff === 1) return 0.75;    // Acceptable step up/down
  return 0.25;                    // Severe mismatch
}

/**
 * Calculates latent theme overlap between candidate profile and student intent vectors.
 */
function calculateThemeOverlap(candidateThemes: string[], profileThemes: string[]): number {
  if (profileThemes.length === 0 || candidateThemes.length === 0) return 0;
  const profileSet = new Set(profileThemes);
  let matchCount = 0;

  for (const theme of candidateThemes) {
    if (profileSet.has(theme)) {
      matchCount += 1;
    }
  }

  return Math.min(1.0, matchCount / Math.max(1, candidateThemes.length));
}

/**
 * Scores and ranks candidate technology Reels for a student.
 * Completely deterministic and explainable multi-factor scoring with:
 * - Domain & latent theme semantic affinity
 * - Verified persistent technical specialization boost
 * - Isolated keyword redundancy penalty
 * - Cognitive difficulty alignment
 * - Educational substance reward vs. anti-hype penalty
 */
export function scoreCandidates(
  candidates: Reel[],
  profile: LatentInterestProfile,
  interactionHistory: StudentInteraction[],
  currentReelId?: string
): CandidateScoreBreakdown[] {
  const watchedReelIds = new Set(interactionHistory.map((i) => i.reelId));
  if (currentReelId) {
    watchedReelIds.add(currentReelId);
  }

  const suppressedKeywordsSet = new Set(profile.suppressedSurfaceKeywords.map((k) => k.toLowerCase()));
  const specializedFocusSet = new Set(profile.specializedTechFocus.map((k) => k.toLowerCase()));
  const scoredList: CandidateScoreBreakdown[] = [];

  for (const candidate of candidates) {
    const isAlreadyWatched = watchedReelIds.has(candidate.id);
    const quality = evaluateQuality(candidate);

    // If already watched or strictly disqualified by anti-clickbait guard
    if (isAlreadyWatched || quality.isDisqualified) {
      scoredList.push({
        reelId: candidate.id,
        title: candidate.title,
        category: candidate.category,
        semanticScore: 0,
        difficultyScore: 0,
        substanceScore: candidate.semanticProfile.substanceScore,
        hypePenalty: quality.hypePenalty,
        redundancyPenalty: isAlreadyWatched ? 1.0 : 0,
        finalScore: isAlreadyWatched ? -999 : -500,
        isDisqualified: isAlreadyWatched || quality.isDisqualified,
        disqualificationReason: isAlreadyWatched
          ? "Already viewed in current session history"
          : quality.disqualificationReason,
      });
      continue;
    }

    const candidateKeywords = candidate.semanticProfile.surfaceKeywords.map((k) => k.toLowerCase());

    // 1. Semantic Interest Match (Weight: 0.40)
    // Combines primary domain affinity, latent theme overlap, and verified technical focus bonus
    const domainAffinity = profile.domainAffinities[candidate.semanticProfile.primaryDomain] || 0.1;
    const themeOverlap = calculateThemeOverlap(
      candidate.semanticProfile.latentThemes,
      profile.latentIntentVectors
    );

    // Specialization Bonus: If student has demonstrated persistent substantive technical focus in this topic
    let specializationBonus = 0;
    for (const kw of candidateKeywords) {
      if (specializedFocusSet.has(kw)) {
        specializationBonus = 0.28;
        break;
      }
    }

    const semanticScore = Math.min(1.0, 0.55 * domainAffinity + 0.25 * themeOverlap + specializationBonus);

    // 2. Difficulty Fit (Weight: 0.15)
    const difficultyFit = calculateDifficultyFit(
      profile.demonstratedDifficulty,
      candidate.semanticProfile.difficulty
    );

    // 3. Educational Substance (Weight: 0.25)
    const substanceScore = candidate.semanticProfile.substanceScore;

    // 4. Hype Penalty (Weight: 0.25)
    const hypePenalty = candidate.semanticProfile.hypeScore * 0.25;

    // 5. Redundancy / Surface Keyword Trap Penalty (Weight: 0.20)
    // Only applies if the candidate matches an ISOLATED surface keyword that is NOT a verified specialized focus
    let redundancyPenalty = 0;
    for (const kw of candidateKeywords) {
      if (suppressedKeywordsSet.has(kw) && !specializedFocusSet.has(kw)) {
        redundancyPenalty = 0.22;
        break;
      }
    }

    // Compute Multi-Factor Final Score
    const finalScore =
      0.40 * semanticScore +
      0.15 * difficultyFit +
      0.25 * substanceScore -
      hypePenalty -
      redundancyPenalty;

    scoredList.push({
      reelId: candidate.id,
      title: candidate.title,
      category: candidate.category,
      semanticScore: Number(semanticScore.toFixed(3)),
      difficultyScore: Number(difficultyFit.toFixed(3)),
      substanceScore: Number(substanceScore.toFixed(3)),
      hypePenalty: Number(hypePenalty.toFixed(3)),
      redundancyPenalty: Number(redundancyPenalty.toFixed(3)),
      finalScore: Number(finalScore.toFixed(3)),
      isDisqualified: false,
    });
  }

  // Sort descending by finalScore
  return scoredList.sort((a, b) => b.finalScore - a.finalScore);
}
