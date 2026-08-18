import { Reel, DifficultyLevel } from "@/types/reel";
import { StudentInteraction } from "@/types/interaction";
import { LatentInterestProfile } from "@/types/profile";
import { calculateEngagementWeight, calculateTimeDecay } from "./telemetry";

const DIFFICULTY_MAP: Record<DifficultyLevel, number> = {
  Beginner: 1,
  Intermediate: 2,
  Advanced: 3,
};

const NUM_TO_DIFFICULTY: Record<number, DifficultyLevel> = {
  1: "Beginner",
  2: "Intermediate",
  3: "Advanced",
};

interface KeywordStats {
  count: number;
  totalWeight: number;
  substanceSum: number;
}

/**
 * Infers a student's latent technology interests from a sequence of interactions.
 * Avoids shallow keyword-matching by mapping signals into hierarchical domains,
 * aggregating weighted latent themes, and principled distinction between:
 *  1. Isolated surface keyword occurrences (e.g. 1 meme -> suppressed)
 *  2. Repeated, high-substance technical specializations (e.g. 4 deep dives -> specializedTechFocus)
 */
export function inferStudentProfile(
  interactions: StudentInteraction[],
  reelCatalog: Reel[],
  referenceTimestamp?: number
): LatentInterestProfile {
  const currentRefTime = referenceTimestamp ?? Date.now();
  const reelMap = new Map<string, Reel>(reelCatalog.map((r) => [r.id, r]));

  if (interactions.length === 0) {
    return {
      domainAffinities: {},
      topDomain: "General Computer Science",
      inferredStudentPersona: "New Student Exploring Technology",
      latentIntentVectors: [],
      specializedTechFocus: [],
      suppressedSurfaceKeywords: [],
      demonstratedDifficulty: "Beginner",
      confidence: "Low",
      totalInteractions: 0,
      cumulativeWeight: 0,
    };
  }

  const rawDomainScores: Record<string, number> = {};
  const themeScores: Record<string, number> = {};
  const keywordOccurrences: Record<string, KeywordStats> = {};
  let totalEffectiveWeight = 0;
  let weightedDifficultySum = 0;
  let difficultyWeightTotal = 0;

  for (const interaction of interactions) {
    const reel = reelMap.get(interaction.reelId);
    if (!reel) continue;

    const engWeight = calculateEngagementWeight(interaction, reel.durationSeconds);
    const decay = calculateTimeDecay(interaction.timestamp, currentRefTime);
    const effectiveWeight = engWeight * decay;

    totalEffectiveWeight += effectiveWeight;

    // 1. Accumulate Macro Domain Affinity
    const domain = reel.semanticProfile.primaryDomain;
    rawDomainScores[domain] = (rawDomainScores[domain] || 0) + effectiveWeight;

    // 2. Accumulate Latent Themes
    for (const theme of reel.semanticProfile.latentThemes) {
      themeScores[theme] = (themeScores[theme] || 0) + effectiveWeight;
    }

    // 3. Track Surface Keywords with substance and weight metrics
    for (const kw of reel.semanticProfile.surfaceKeywords) {
      const lowerKw = kw.toLowerCase();
      if (!keywordOccurrences[lowerKw]) {
        keywordOccurrences[lowerKw] = { count: 0, totalWeight: 0, substanceSum: 0 };
      }
      keywordOccurrences[lowerKw].count += 1;
      keywordOccurrences[lowerKw].totalWeight += effectiveWeight;
      keywordOccurrences[lowerKw].substanceSum += reel.semanticProfile.substanceScore;
    }

    // 4. Track Cognitive Difficulty
    const diffVal = DIFFICULTY_MAP[reel.semanticProfile.difficulty] || 1;
    weightedDifficultySum += diffVal * effectiveWeight;
    difficultyWeightTotal += effectiveWeight;
  }

  // Normalize Domain Affinities
  const domainAffinities: Record<string, number> = {};
  let topDomain = "General Computer Science";
  let maxDomainScore = -1;

  if (totalEffectiveWeight > 0) {
    for (const [dom, score] of Object.entries(rawDomainScores)) {
      const normalized = score / totalEffectiveWeight;
      domainAffinities[dom] = Number(normalized.toFixed(3));
      if (score > maxDomainScore) {
        maxDomainScore = score;
        topDomain = dom;
      }
    }
  }

  // Identify Top Latent Themes
  const sortedThemes = Object.entries(themeScores)
    .sort((a, b) => b[1] - a[1])
    .map(([theme]) => theme);

  // Principled Distinction:
  // 1. Specialized Tech Focus: Repeated (>= 2), high-substance (avg >= 0.65), strong engagement (weight >= 1.5)
  // 2. Suppressed Surface Keywords: Isolated (count == 1) in a session with >= 3 interactions
  const specializedTechFocus: string[] = [];
  const suppressedSurfaceKeywords: string[] = [];

  for (const [kw, stats] of Object.entries(keywordOccurrences)) {
    const avgSubstance = stats.count > 0 ? stats.substanceSum / stats.count : 0;

    if (stats.count >= 2 && avgSubstance >= 0.65 && stats.totalWeight >= 1.5) {
      specializedTechFocus.push(kw);
    } else if (interactions.length >= 3 && stats.count === 1) {
      suppressedSurfaceKeywords.push(kw);
    }
  }

  // Synthesize Inferred Student Persona
  let inferredStudentPersona = topDomain;
  const topThemesSet = new Set(sortedThemes.slice(0, 5));

  if (specializedTechFocus.includes("java") && (topDomain.includes("Systems") || topDomain.includes("Software Engineering"))) {
    inferredStudentPersona = "Java & JVM Enterprise Backend Engineering Specialist";
  } else if (
    topThemesSet.has("ai_fundamentals") ||
    topThemesSet.has("machine_learning") ||
    topThemesSet.has("neural_networks") ||
    topDomain === "Artificial Intelligence & Machine Learning"
  ) {
    inferredStudentPersona = "Artificial Intelligence & Machine Learning (AI / ML)";
  } else if (
    topThemesSet.has("cloud_architecture") ||
    topThemesSet.has("devops") ||
    topThemesSet.has("kubernetes") ||
    topDomain === "Cloud Computing & DevOps"
  ) {
    inferredStudentPersona = "Cloud Computing, DevOps & Infrastructure";
  } else if (
    topThemesSet.has("ethical_hacking") ||
    topThemesSet.has("network_defense") ||
    topThemesSet.has("cybersecurity") ||
    topDomain === "Cybersecurity & Network Defense"
  ) {
    inferredStudentPersona = "Cybersecurity & Network Defense";
  } else if (
    topThemesSet.has("computer_systems") ||
    topThemesSet.has("cpu_architecture") ||
    topThemesSet.has("gpu_compute") ||
    topDomain === "Hardware & Computer Systems"
  ) {
    inferredStudentPersona = "Hardware & Computer Systems";
  } else if (
    topThemesSet.has("swe_lifestyle") ||
    topThemesSet.has("interview_prep") ||
    topThemesSet.has("dev_tools") ||
    topThemesSet.has("code_humor") ||
    topDomain === "Software Engineering & Developer Career"
  ) {
    inferredStudentPersona = "Software Engineering & Developer Career Preparation (Aspiring SWE / CS Student)";
  } else if (
    topThemesSet.has("jvm") ||
    topThemesSet.has("memory_optimization") ||
    topThemesSet.has("system_design") ||
    topThemesSet.has("java_internals") ||
    topDomain === "Core Systems & Architecture"
  ) {
    inferredStudentPersona = "Systems & Backend Engineering Specialist";
  } else if (topThemesSet.has("algorithms") || topThemesSet.has("data_structures")) {
    inferredStudentPersona = "DSA & Competitive Programming Focused Student";
  }

  // Determine Demonstrated Cognitive Level
  const avgDiff = difficultyWeightTotal > 0 ? weightedDifficultySum / difficultyWeightTotal : 1;
  const roundedDiff = Math.min(3, Math.max(1, Math.round(avgDiff)));
  const demonstratedDifficulty = NUM_TO_DIFFICULTY[roundedDiff];

  // Calculate Confidence (High / Medium / Low)
  let confidence: "High" | "Medium" | "Low" = "Low";
  const topDomainConcentration = domainAffinities[topDomain] || 0;

  if (interactions.length >= 4 && totalEffectiveWeight >= 3.0 && topDomainConcentration >= 0.60) {
    confidence = "High";
  } else if (interactions.length >= 2 && totalEffectiveWeight >= 1.2 && topDomainConcentration >= 0.40) {
    confidence = "Medium";
  } else {
    confidence = "Low";
  }

  return {
    domainAffinities,
    topDomain,
    inferredStudentPersona,
    latentIntentVectors: sortedThemes.slice(0, 6),
    specializedTechFocus,
    suppressedSurfaceKeywords,
    demonstratedDifficulty,
    confidence,
    totalInteractions: interactions.length,
    cumulativeWeight: Number(totalEffectiveWeight.toFixed(2)),
  };
}
