import { StudentInteraction } from "@/types/interaction";

/**
 * Computes an engagement weight scalar W_i based on completion rate and explicit actions.
 * Higher values signify stronger genuine interest; low values filter out noisy scrolls/skips.
 */
export function calculateEngagementWeight(
  interaction: StudentInteraction,
  reelDurationSeconds: number
): number {
  // If explicitly skipped within < 3 seconds or very low watch time, treat as negligible signal
  if (interaction.action === "skip" || (interaction.watchDurationSeconds < 3 && interaction.completionRate < 0.15)) {
    return 0.05;
  }

  let baseWeight = 0.5;

  // 1. Completion-based baseline weighting
  const rate = interaction.completionRate;
  if (rate >= 1.2 || interaction.action === "replay") {
    // Replayed video -> very high engagement
    baseWeight = 1.6;
  } else if (rate >= 0.9 || interaction.action === "complete") {
    // Completed entire video -> high engagement
    baseWeight = 1.2;
  } else if (rate >= 0.5) {
    // Watched substantial portion -> standard engagement
    baseWeight = 0.8;
  } else if (rate >= 0.25) {
    baseWeight = 0.5;
  } else {
    baseWeight = 0.2;
  }

  // 2. Action bonuses
  let actionBonus = 0;
  switch (interaction.action) {
    case "save":
      actionBonus = 0.7; // Very strong intent to re-reference
      break;
    case "share":
      actionBonus = 0.5; // High social endorsement
      break;
    case "like":
      actionBonus = 0.35; // Positive affirmation
      break;
    case "replay":
      actionBonus = 0.3;
      break;
    default:
      break;
  }

  const finalWeight = baseWeight + actionBonus;
  // Clamp between 0.05 (almost zero) and 2.5 (maximum enthusiasm)
  return Math.max(0.05, Math.min(2.5, finalWeight));
}

/**
 * Calculates exponential time decay factor lambda in [0, 1].
 * Recent interactions carry more weight, while preserving historical session context.
 *
 * @param interactionTimestamp Epoch milliseconds
 * @param referenceTimestamp Epoch milliseconds (current or session latest)
 * @param halfLifeSeconds Decay half-life in seconds (default: 3600 = 1 hour)
 */
export function calculateTimeDecay(
  interactionTimestamp: number,
  referenceTimestamp: number,
  halfLifeSeconds: number = 3600
): number {
  const deltaSeconds = Math.max(0, (referenceTimestamp - interactionTimestamp) / 1000);
  const halfLife = Math.max(60, halfLifeSeconds);
  return Math.exp((-Math.LN2 * deltaSeconds) / halfLife);
}
