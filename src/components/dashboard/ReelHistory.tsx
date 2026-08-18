"use client";

import React from "react";
import { Reel } from "@/types/reel";
import { StudentInteraction } from "@/types/interaction";
import { ReelCard } from "./ReelCard";

interface ReelHistoryProps {
  reels: Reel[];
  interactions: StudentInteraction[];
}

export const ReelHistory: React.FC<ReelHistoryProps> = ({ reels, interactions }) => {
  const reelMap = new Map<string, Reel>(reels.map((r) => [r.id, r]));

  // Calculate summary metrics
  const totalSeconds = interactions.reduce((acc, curr) => acc + curr.watchDurationSeconds, 0);
  const avgCompletion =
    interactions.length > 0
      ? Math.round(
          (interactions.reduce((acc, curr) => acc + curr.completionRate, 0) / interactions.length) * 100
        )
      : 0;
  const highEngagementCount = interactions.filter(
    (i) => i.action === "save" || i.action === "share" || i.action === "like" || i.completionRate >= 1.0
  ).length;

  return (
    <section className="space-y-4">
      {/* Header & Stats bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-1">
        <div>
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-indigo-500" />
            <h2 className="text-base sm:text-lg font-bold tracking-wide uppercase text-slate-200">
              Recent Reel Interactions
            </h2>
          </div>
          <p className="text-xs text-slate-400 mt-0.5">
            Behavioral signals captured across student&apos;s active feed session
          </p>
        </div>

        {/* Telemetry pill badges */}
        <div className="flex items-center gap-2 text-xs">
          <div className="px-3 py-1 rounded-lg glass-panel text-slate-300 border border-slate-700">
            <span className="text-slate-400">Total Dwell:</span>{" "}
            <strong className="text-white font-mono">{totalSeconds}s</strong>
          </div>
          <div className="px-3 py-1 rounded-lg glass-panel text-slate-300 border border-slate-700">
            <span className="text-slate-400">Avg Completion:</span>{" "}
            <strong className="text-emerald-400 font-mono">{avgCompletion}%</strong>
          </div>
          <div className="px-3 py-1 rounded-lg glass-panel text-slate-300 border border-slate-700 hidden sm:block">
            <span className="text-slate-400">Engaged Signals:</span>{" "}
            <strong className="text-indigo-300 font-mono">{highEngagementCount}/{interactions.length}</strong>
          </div>
        </div>
      </div>

      {/* Grid of Reel Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {interactions.map((interaction, idx) => {
          const reel = reelMap.get(interaction.reelId);
          if (!reel) return null;
          return <ReelCard key={interaction.reelId} reel={reel} interaction={interaction} index={idx} />;
        })}
      </div>
    </section>
  );
};
