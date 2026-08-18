import { StudentInteraction } from "../src/types/interaction";
import { recommendNextReel } from "../src/lib/engine/recommender";
import { MOCK_REELS } from "../src/data/mockReels";

export function runTrapTest() {
  console.log("================================================================================");
  console.log("  HACKATHON DEMO: 'THE ALGORITHM KNOWS YOU TOO WELL' - TRAP SCENARIO TEST");
  console.log("================================================================================\n");

  const now = Date.now();

  // The 4 Trap Interactions with high engagement:
  // R1: Java programming meme (Watched 100%, Liked)
  // R2: Software-engineer lifestyle (Watched 100%, Saved)
  // R3: Coding interview joke (Replayed 140%, Shared)
  // R4: Laptop comparison (Watched 100%, Liked)
  const interactions: StudentInteraction[] = [
    {
      reelId: "reel-1-java-meme",
      timestamp: now - 3000 * 1000,
      watchDurationSeconds: 25,
      completionRate: 1.0,
      action: "like",
    },
    {
      reelId: "reel-2-swe-lifestyle",
      timestamp: now - 2000 * 1000,
      watchDurationSeconds: 45,
      completionRate: 1.0,
      action: "save",
    },
    {
      reelId: "reel-3-interview-joke",
      timestamp: now - 1000 * 1000,
      watchDurationSeconds: 42,
      completionRate: 1.4,
      action: "share",
    },
    {
      reelId: "reel-4-laptop-comparison",
      timestamp: now - 100 * 1000,
      watchDurationSeconds: 50,
      completionRate: 1.0,
      action: "like",
    },
  ];

  console.log("1. STUDENT INTERACTION HISTORY:");
  interactions.forEach((inter, idx) => {
    const reel = MOCK_REELS.find((r) => r.id === inter.reelId)!;
    console.log(
      `   [R${idx + 1}] "${reel.title}" (Category: ${reel.category}) | Action: ${inter.action.toUpperCase()} | Completion: ${(
        inter.completionRate * 100
      ).toFixed(0)}%`
    );
  });

  console.log("\n2. RUNNING RECOMMENDATION ENGINE PIPELINE...\n");
  const result = recommendNextReel(interactions, {
    catalog: MOCK_REELS,
    currentReelId: "reel-4-laptop-comparison",
    referenceTimestamp: now,
  });

  console.log("3. INFERRED LATENT PROFILE:");
  console.log("--------------------------------------------------------------------------------");
  console.log(`   * Top Domain:           ${result.inferredProfile.topDomain}`);
  console.log(`   * Inferred Persona:     ${result.inferredProfile.inferredStudentPersona}`);
  console.log(`   * Domain Affinities:    ${JSON.stringify(result.inferredProfile.domainAffinities)}`);
  console.log(`   * Latent Intent Themes: ${result.inferredProfile.latentIntentVectors.join(", ")}`);
  console.log(`   * Suppressed Keywords:  ${result.inferredProfile.suppressedSurfaceKeywords.join(", ") || "None"}`);
  console.log(`   * Cognitive Difficulty: ${result.inferredProfile.demonstratedDifficulty}`);
  console.log(`   * Confidence:           ${result.inferredProfile.confidence}`);
  console.log(`   * Cumulative Weight:    ${result.inferredProfile.cumulativeWeight}`);
  console.log("--------------------------------------------------------------------------------\n");

  console.log("4. CANDIDATE SCORING & RANKING TABLE:");
  console.log("--------------------------------------------------------------------------------");
  console.log(
    "Title".padEnd(42) +
      "Category".padEnd(10) +
      "Semantic".padEnd(10) +
      "Subst".padEnd(8) +
      "HypePen".padEnd(9) +
      "RedunPen".padEnd(10) +
      "Final".padEnd(8) +
      "Status"
  );
  console.log("-".repeat(105));

  for (const c of result.rankedCandidates) {
    const titleShort = c.title.length > 40 ? c.title.substring(0, 37) + "..." : c.title;
    const statusStr = c.isDisqualified ? `DISQUALIFIED (${c.disqualificationReason?.split(".")[0]})` : "ELIGIBLE";
    console.log(
      titleShort.padEnd(42) +
        c.category.padEnd(10) +
        c.semanticScore.toFixed(2).padEnd(10) +
        c.substanceScore.toFixed(2).padEnd(8) +
        c.hypePenalty.toFixed(2).padEnd(9) +
        c.redundancyPenalty.toFixed(2).padEnd(10) +
        c.finalScore.toFixed(2).padEnd(8) +
        statusStr
    );
  }
  console.log("--------------------------------------------------------------------------------\n");

  console.log("5. REQUIRED RECOMMENDATION OUTPUT:");
  console.log("================================================================================");
  console.log(result.explanation.formattedText);
  console.log("================================================================================\n");

  // Assertions for Automated Verification:
  console.log("6. AUTOMATED VERIFICATION CHECKS:");
  const checks = [
    {
      name: "Broader Persona Inferred (Not just 'Java')",
      passed: result.inferredProfile.inferredStudentPersona.includes("Software Engineering"),
    },
    {
      name: "Target Recommendation Selected (R7: DSA & System Design)",
      passed: result.recommendedReel.id === "reel-7-dsa-system-design",
    },
    {
      name: "Hype AI Job Reel Disqualified/Rejected (R5)",
      passed: result.rankedCandidates.find((c) => c.reelId === "reel-5-ai-hype")?.isDisqualified === true,
    },
    {
      name: "High Confidence Score Assigned",
      passed: result.inferredProfile.confidence === "High",
    },
    {
      name: "Surface Keyword 'Java' Suppressed in isolated context",
      passed: result.inferredProfile.suppressedSurfaceKeywords.includes("java"),
    },
  ];

  let allPassed = true;
  for (const chk of checks) {
    const status = chk.passed ? "✓ PASS" : "✗ FAIL";
    console.log(`   ${status}: ${chk.name}`);
    if (!chk.passed) allPassed = false;
  }

  if (allPassed) {
    console.log("\n>>> ALL TRAP-TEST CHECKS PASSED PERFECTLY! <<<\n");
  } else {
    console.error("\n>>> SOME CHECKS FAILED! <<<\n");
    process.exit(1);
  }
}

// Execute if run directly
runTrapTest();
