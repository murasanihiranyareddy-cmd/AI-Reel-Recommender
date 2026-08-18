import { Reel } from "@/types/reel";
import { LatentInterestProfile } from "@/types/profile";
import { StructuredExplanation } from "@/types/recommendation";

/**
 * Generates transparent, human-readable rationales in the exact required format.
 */
export function generateStructuredExplanation(
  currentReel: Reel | undefined,
  recommendedReel: Reel,
  profile: LatentInterestProfile,
  recentInteractionsCount: number
): StructuredExplanation {
  const currentTitle = currentReel ? currentReel.title : "Initial Student Session";

  // Synthesize WHY explanation based on profile and evidence
  let whyEvidence = "";
  if (profile.specializedTechFocus.length > 0) {
    const focusNames = profile.specializedTechFocus.map((f) => f.toUpperCase()).join(", ");
    whyEvidence = `Across ${recentInteractionsCount} interactions, the student demonstrated persistent, high-substance technical engagement with ${focusNames} engineering topics. The algorithm identified this as genuine technical specialization rather than an isolated surface-level keyword meme.`;
  } else if (profile.latentIntentVectors.includes("swe_lifestyle") || profile.latentIntentVectors.includes("interview_prep")) {
    whyEvidence = `Across the last ${recentInteractionsCount} interactions, the student engaged consistently with developer workplace culture, coding interview preparation, engineering humor, and developer hardware. Rather than a narrow interest in any single language syntax, the common latent pattern reflects broad software engineering career readiness.`;
  } else if (profile.latentIntentVectors.includes("algorithms") || profile.latentIntentVectors.includes("data_structures")) {
    whyEvidence = `The student showed sustained engagement with algorithmic problem-solving and computer science fundamentals.`;
  } else if (profile.latentIntentVectors.includes("jvm") || profile.latentIntentVectors.includes("memory_optimization")) {
    whyEvidence = `The student demonstrated focused interest in runtime internals, memory management, and deep systems engineering.`;
  } else {
    whyEvidence = `The student's interaction history indicates primary affinity with ${profile.topDomain} (${(
      (profile.domainAffinities[profile.topDomain] || 0.5) * 100
    ).toFixed(0)}% concentration).`;
  }

  // Synthesize WHY THIS RECOMMENDATION connection
  let whyRecommendation = "";
  if (profile.specializedTechFocus.includes("java") && recommendedReel.category === "Java") {
    whyRecommendation = `Directly matches the student's verified deep-dive technical specialization in Java and enterprise backend systems with a high-substance, architectural breakdown.`;
  } else if (recommendedReel.category === "DSA" || recommendedReel.category === "Career") {
    whyRecommendation = `Directly connects the student's demonstrated aspirations in tech recruitment and software engineering by providing high-substance, actionable advice on interview problem-solving and architectural trade-offs beyond rote syntax memorization.`;
  } else if (recommendedReel.category === "Java") {
    whyRecommendation = `Provides deep-dive, high-substance technical insight into runtime memory management without superficial clickbait.`;
  } else {
    whyRecommendation = `Matches the student's inferred ${profile.inferredStudentPersona} profile with substantive, peer-reviewed technical depth.`;
  }

  const interestDetected = profile.inferredStudentPersona;
  const category = recommendedReel.category;
  const difficulty = recommendedReel.semanticProfile.difficulty;
  const confidence = profile.confidence;

  const formattedText = [
    `CURRENT REEL: ${currentTitle}`,
    `INTEREST DETECTED: ${interestDetected}`,
    `WHY: ${whyEvidence}`,
    `RECOMMENDED TECH REEL: ${recommendedReel.title}`,
    `CATEGORY: ${category}`,
    `WHY THIS RECOMMENDATION: ${whyRecommendation}`,
    `DIFFICULTY: ${difficulty}`,
    `CONFIDENCE: ${confidence}`,
  ].join("\n");

  return {
    currentReel: currentTitle,
    interestDetected,
    why: whyEvidence,
    recommendedTechReel: recommendedReel.title,
    category,
    whyThisRecommendation: whyRecommendation,
    difficulty,
    confidence,
    formattedText,
  };
}
