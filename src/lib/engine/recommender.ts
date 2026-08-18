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
 * Main recommendation pipeline orchestrator for
 * "THE ALGORITHM KNOWS YOU TOO WELL".
 *
 * Fully deterministic, purely in-memory, and explainable.
 *
 * Defensive guarantees:
 * - Does not mutate the supplied catalog or interaction arrays.
 * - Handles missing/empty catalogs safely.
 * - Ignores invalid catalog entries before indexing them.
 * - Uses finite timestamps only when supplied.
 */
export function recommendNextReel(
  interactions: StudentInteraction[],
  options: RecommenderOptions = {}
): RecommendationResult {
  /*
   * Defensive catalog handling.
   *
   * The recommendation engine expects a usable catalog. If a caller passes
   * an empty/invalid catalog, fall back to the known-safe mock catalog rather
   * than allowing catalog[0] access to throw at runtime.
   */
  const suppliedCatalog = options.catalog;

  const catalog =
    Array.isArray(suppliedCatalog) && suppliedCatalog.length > 0
      ? suppliedCatalog.filter(
        (reel): reel is Reel =>
          Boolean(reel) &&
          typeof reel.id === "string" &&
          reel.id.trim().length > 0
      )
      : MOCK_REELS;

  /*
   * Final defensive fallback.
   *
   * MOCK_REELS is expected to be non-empty, but keeping this guard makes the
   * public pipeline safer if the data source is ever changed.
   */
  if (catalog.length === 0) {
    throw new Error(
      "Recommendation engine requires at least one valid Reel in the catalog."
    );
  }

  const reelMap = new Map<string, Reel>(
    catalog.map((reel) => [reel.id, reel])
  );

  /*
   * Never mutate the caller's interaction array.
   *
   * A shallow copy is sufficient because this pipeline only reads the
   * interaction objects.
   */
  const safeInteractions = Array.isArray(interactions)
    ? [...interactions]
    : [];

  // 1. Determine Current Reel
  const currentReelId =
    typeof options.currentReelId === "string" &&
      options.currentReelId.trim().length > 0
      ? options.currentReelId
      : safeInteractions.length > 0
        ? safeInteractions[safeInteractions.length - 1].reelId
        : undefined;

  const currentReel = currentReelId
    ? reelMap.get(currentReelId)
    : undefined;

  /*
   * Only use a valid finite reference timestamp.
   *
   * This prevents NaN / Infinity from entering downstream temporal
   * calculations while preserving the normal behavior for valid values.
   */
  const referenceTimestamp =
    typeof options.referenceTimestamp === "number" &&
      Number.isFinite(options.referenceTimestamp)
      ? options.referenceTimestamp
      : undefined;

  // 2. Infer Latent Interest Profile
  const inferredProfile = inferStudentProfile(
    safeInteractions,
    catalog,
    referenceTimestamp
  );

  // 3. Score & Rank All Candidates
  const rankedCandidates = scoreCandidates(
    catalog,
    inferredProfile,
    safeInteractions,
    currentReelId
  );

  // 4. Select Top Non-Disqualified Candidate
  const topCandidateBreakdown = rankedCandidates.find(
    (candidate) => !candidate.isDisqualified
  );

  /*
   * Normally rankedCandidates contains catalog candidates.
   * Keep a safe fallback so a malformed/empty scoring result cannot cause
   * an undefined property access.
   */
  const fallbackReel = catalog[0];

  const topCandidateId =
    topCandidateBreakdown?.reelId ?? fallbackReel.id;

  const recommendedReel =
    reelMap.get(topCandidateId) ?? fallbackReel;

  // 5. Generate Transparent Structured Explanation
  const explanation = generateStructuredExplanation(
    currentReel,
    recommendedReel,
    inferredProfile,
    safeInteractions.length
  );

  return {
    recommendedReel,
    inferredProfile,
    explanation,
    rankedCandidates,
  };
}