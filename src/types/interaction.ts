export type InteractionAction =
  | "skip"        // Skipped quickly (< 3 seconds) -> weak/suppressed signal
  | "watch"       // Watched 30% - 80% -> standard baseline signal
  | "complete"    // Watched 100% -> strong positive signal
  | "replay"      // Rewatched 1+ times -> very strong positive signal
  | "like"        // Explicit endorsement
  | "save"        // Explicit intent to study / reference
  | "share";      // Social endorsement

export interface StudentInteraction {
  reelId: string;
  timestamp: number;
  watchDurationSeconds: number;
  completionRate: number; // watchDuration / reel.durationSeconds (can exceed 1.0 on replays)
  action: InteractionAction;
}
