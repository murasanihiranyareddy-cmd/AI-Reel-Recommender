"use client";

import React from "react";
import { RecommendationResult } from "@/types/recommendation";

interface RecommendationCardProps {
  result: RecommendationResult;
}

export const RecommendationCard: React.FC<RecommendationCardProps> = ({ result }) => {
  const { recommendedReel, explanation } = result;
  const { semanticProfile } = recommendedReel;

  const substancePercent = Math.round(semanticProfile.substanceScore * 100);
  const hypePercent = Math.round(semanticProfile.hypeScore * 100);

  return (
    <section className="relative p-6 sm:p-10 rounded-3xl glass-panel border border-emerald-500/40 glow-emerald space-y-8">
      {/* Top Header Badge */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800/80 pb-4">
        <div className="flex items-center gap-2">
          <span className="w-3 h-3 rounded-full bg-emerald-400 animate-ping" />
          <span className="text-xs sm:text-sm font-extrabold uppercase tracking-widest text-emerald-400">
            Top Recommended Tech Reel
          </span>
        </div>

        <div className="flex items-center gap-2">
          <span className="px-3 py-1 rounded-full bg-indigo-500/20 text-indigo-300 text-xs font-bold uppercase tracking-wider border border-indigo-500/40">
            {explanation.category}
          </span>
          <span className="px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 text-xs font-bold uppercase tracking-wider border border-emerald-500/40">
            {explanation.difficulty} Level
          </span>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="space-y-4">
        <div className="text-xs uppercase tracking-widest font-bold text-slate-400">
          Selected for You
        </div>

        <h2 className="text-2xl sm:text-4xl lg:text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-white via-slate-100 to-emerald-200 tracking-tight leading-tight">
          {recommendedReel.title}
        </h2>

        <div className="flex flex-wrap items-center gap-4 text-xs text-slate-400 font-medium pt-1">
          <span className="flex items-center gap-1.5 text-slate-300">
            <span className="w-2 h-2 rounded-full bg-indigo-400" />
            Created by <strong className="text-white">@{recommendedReel.creator}</strong>
          </span>
          <span>•</span>
          <span>Duration: <strong className="text-white">{recommendedReel.durationSeconds}s</strong></span>
          <span>•</span>
          <span>Domain: <strong className="text-indigo-300">{semanticProfile.primaryDomain}</strong></span>
        </div>

        <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-3xl pt-2">
          {recommendedReel.contentSummary}
        </p>
      </div>

      {/* Educational Rigor vs Hype Breakdown Metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 p-5 rounded-2xl bg-black/40 border border-white/5">
        <div className="space-y-1.5">
          <div className="flex justify-between text-xs">
            <span className="font-semibold text-emerald-400 flex items-center gap-1.5">
              <span>💎</span> Educational Substance Score
            </span>
            <span className="font-mono font-bold text-emerald-300">{substancePercent}%</span>
          </div>
          <div className="w-full h-2 bg-slate-800 rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-emerald-500 to-teal-400 rounded-full"
              style={{ width: `${substancePercent}%` }}
            />
          </div>
          <span className="text-[11px] text-slate-400">High practical engineering depth and trade-off analysis</span>
        </div>

        <div className="space-y-1.5">
          <div className="flex justify-between text-xs">
            <span className="font-semibold text-slate-300 flex items-center gap-1.5">
              <span>📉</span> Sensationalism / Hype Score
            </span>
            <span className="font-mono font-bold text-slate-400">{hypePercent}% (Very Low)</span>
          </div>
          <div className="w-full h-2 bg-slate-800 rounded-full overflow-hidden">
            <div
              className="h-full bg-slate-600 rounded-full"
              style={{ width: `${hypePercent}%` }}
            />
          </div>
          <span className="text-[11px] text-slate-400">Zero get-rich-quick buzzwords or misleading promises</span>
        </div>
      </div>
    </section>
  );
};
