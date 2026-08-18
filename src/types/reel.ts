export type TechCategory =
  | "AI"
  | "DSA"
  | "Java"
  | "HLD"
  | "Cybersecurity"
  | "Cloud"
  | "Hardware"
  | "Career"
  | "Other";

export type DifficultyLevel = "Beginner" | "Intermediate" | "Advanced";

export interface ReelSemanticProfile {
  /**
   * Broad conceptual domain (e.g., "Software Engineering & Developer Career", "Core Systems & Architecture")
   */
  primaryDomain: string;

  /**
   * Specific sub-disciplines (e.g., ["Technical Interview Prep", "Developer Workflow & Productivity"])
   */
  subdomains: string[];

  /**
   * Latent themes capturing underlying intent (e.g., ["interview_prep", "swe_lifestyle", "dev_tools"])
   */
  latentThemes: string[];

  /**
   * Literal tokens mentioned in audio/captions (e.g., ["java", "m3 macbook", "leetcode"])
   */
  surfaceKeywords: string[];

  /**
   * Target cognitive depth
   */
  difficulty: DifficultyLevel;

  /**
   * Educational substance metric (0.0: pure meme/noise -> 1.0: rigorous technical insight)
   */
  substanceScore: number;

  /**
   * Sensationalism / buzzword density (0.0: factual & realistic -> 1.0: hyper-clickbait)
   */
  hypeScore: number;
}

export interface Reel {
  id: string;
  title: string;
  creator: string;
  caption: string;
  durationSeconds: number;
  category: TechCategory;
  semanticProfile: ReelSemanticProfile;
  contentSummary: string;
  thumbnailUrl?: string;
  videoUrl?: string;
}
