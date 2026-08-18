import { DifficultyLevel } from "./reel";

export interface LatentInterestProfile {
  /**
   * Domain affinities: Normalized distribution across macro domains [0.0 - 1.0]
   */
  domainAffinities: Record<string, number>;

  /**
   * Primary inferred macro domain
   */
  topDomain: string;

  /**
   * Human-interpretable persona hypothesis (e.g., "Software Engineering & Developer Career Preparation")
   */
  inferredStudentPersona: string;

  /**
   * Co-occurring latent intent themes (e.g., ["interview_readiness", "swe_lifestyle", "dev_tools"])
   */
  latentIntentVectors: string[];

  /**
   * Verified, persistent technical focus areas where the student has engaged in multiple high-substance interactions
   * (e.g., ["java"] in Scenario 8, ["machine_learning"] in Scenario 1)
   */
  specializedTechFocus: string[];

  /**
   * Surface keywords that occurred in isolation and should be suppressed from dominating recommendations
   */
  suppressedSurfaceKeywords: string[];

  /**
   * Inferred cognitive difficulty level preference
   */
  demonstratedDifficulty: DifficultyLevel;

  /**
   * Confidence in this profile hypothesis
   */
  confidence: "High" | "Medium" | "Low";

  /**
   * Total interactions analyzed
   */
  totalInteractions: number;

  /**
   * Total weighted signal strength
   */
  cumulativeWeight: number;
}
