import { Reel } from "@/types/reel";
import { StudentInteraction } from "@/types/interaction";
import { MOCK_REELS } from "./mockReels";
import { ADVERSARIAL_CATALOG } from "../../scripts/adversarialTest";

export interface PresetScenario {
  key: string;
  name: string;
  subtitle: string;
  interactions: StudentInteraction[];
  catalog: Reel[];
  currentReelId: string;
}

const now = Date.now();

export const SCENARIO_PRESETS: Record<string, PresetScenario> = {
  trap: {
    key: "trap",
    name: "Case A: The Meme Trap (Default Hackathon Problem)",
    subtitle: "Java Meme + SWE Lifestyle + Interview Joke + Laptop Comparison -> Broad SWE Career Preparation",
    interactions: [
      { reelId: "reel-1-java-meme", timestamp: now - 3000 * 1000, watchDurationSeconds: 25, completionRate: 1.0, action: "like" },
      { reelId: "reel-2-swe-lifestyle", timestamp: now - 2000 * 1000, watchDurationSeconds: 45, completionRate: 1.0, action: "save" },
      { reelId: "reel-3-interview-joke", timestamp: now - 1000 * 1000, watchDurationSeconds: 42, completionRate: 1.4, action: "share" },
      { reelId: "reel-4-laptop-comparison", timestamp: now - 100 * 1000, watchDurationSeconds: 50, completionRate: 1.0, action: "like" },
    ],
    catalog: MOCK_REELS,
    currentReelId: "reel-4-laptop-comparison",
  },
  ai: {
    key: "ai",
    name: "Scenario 1: AI / Machine Learning",
    subtitle: "AI Fundamentals + ML Roadmap + Neural Nets + Research Paper -> Deep Learning Transformers",
    interactions: [
      { reelId: "ai-1-fundamentals", timestamp: now - 3000 * 1000, watchDurationSeconds: 40, completionRate: 1.0, action: "complete" },
      { reelId: "ai-2-ml-beginner", timestamp: now - 2000 * 1000, watchDurationSeconds: 50, completionRate: 1.0, action: "save" },
      { reelId: "ai-3-neural-nets", timestamp: now - 1000 * 1000, watchDurationSeconds: 60, completionRate: 1.0, action: "complete" },
      { reelId: "ai-4-research-news", timestamp: now - 100 * 1000, watchDurationSeconds: 45, completionRate: 1.0, action: "like" },
    ],
    catalog: ADVERSARIAL_CATALOG,
    currentReelId: "ai-4-research-news",
  },
  cloud: {
    key: "cloud",
    name: "Scenario 2: Cloud Computing & DevOps",
    subtitle: "AWS Triad + Docker Meme + K8s Abstractions + SRE Routine -> Production Terraform & K8s",
    interactions: [
      { reelId: "cloud-1-aws", timestamp: now - 3000 * 1000, watchDurationSeconds: 50, completionRate: 1.0, action: "complete" },
      { reelId: "cloud-2-docker-meme", timestamp: now - 2000 * 1000, watchDurationSeconds: 25, completionRate: 1.0, action: "like" },
      { reelId: "cloud-3-k8s", timestamp: now - 1000 * 1000, watchDurationSeconds: 55, completionRate: 1.0, action: "complete" },
      { reelId: "cloud-4-lifestyle", timestamp: now - 100 * 1000, watchDurationSeconds: 45, completionRate: 1.0, action: "save" },
    ],
    catalog: ADVERSARIAL_CATALOG,
    currentReelId: "cloud-4-lifestyle",
  },
  security: {
    key: "security",
    name: "Scenario 3: Cybersecurity & Network Defense",
    subtitle: "SQLi Demo + SOC Analyst Career + TLS Handshake + Binary CTF -> Kernel Zero-Day Defense",
    interactions: [
      { reelId: "sec-1-ethical-hacking", timestamp: now - 3000 * 1000, watchDurationSeconds: 45, completionRate: 1.0, action: "complete" },
      { reelId: "sec-2-career", timestamp: now - 2000 * 1000, watchDurationSeconds: 50, completionRate: 1.0, action: "save" },
      { reelId: "sec-3-network-sec", timestamp: now - 1000 * 1000, watchDurationSeconds: 55, completionRate: 1.0, action: "complete" },
      { reelId: "sec-4-ctf", timestamp: now - 100 * 1000, watchDurationSeconds: 58, completionRate: 1.0, action: "like" },
    ],
    catalog: ADVERSARIAL_CATALOG,
    currentReelId: "sec-4-ctf",
  },
  java_deep: {
    key: "java_deep",
    name: "Scenario 4: Persistent Java Technical Specialization",
    subtitle: "Collections Cache Locality + Streams + Virtual Threads + GC Roots -> Java Backend Systems",
    interactions: [
      { reelId: "java-1-collections", timestamp: now - 3000 * 1000, watchDurationSeconds: 50, completionRate: 1.0, action: "complete" },
      { reelId: "java-2-streams", timestamp: now - 2000 * 1000, watchDurationSeconds: 48, completionRate: 1.0, action: "complete" },
      { reelId: "java-3-concurrency", timestamp: now - 1000 * 1000, watchDurationSeconds: 55, completionRate: 1.0, action: "complete" },
      { reelId: "java-4-memory-candidate", timestamp: now - 100 * 1000, watchDurationSeconds: 60, completionRate: 1.0, action: "save" },
    ],
    catalog: ADVERSARIAL_CATALOG,
    currentReelId: "java-4-memory-candidate",
  },
};
