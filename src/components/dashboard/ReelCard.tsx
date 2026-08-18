"use client";

import React from "react";
import { Reel, TechCategory } from "@/types/reel";
import { StudentInteraction } from "@/types/interaction";

interface ReelCardProps {
  reel: Reel;
  interaction: StudentInteraction;
  index: number;
}

const CATEGORY_COLORS: Record<TechCategory, { bg: string; text: string; border: string }> = {
  Java: { bg: "bg-amber-500/10", text: "text-amber-400", border: "border-amber-500/30" },
  Career: { bg: "bg-emerald-500/10", text: "text-emerald-400", border: "border-emerald-500/30" },
  DSA: { bg: "bg-indigo-500/10", text: "text-indigo-400", border: "border-indigo-500/30" },
  Hardware: { bg: "bg-cyan-500/10", text: "text-cyan-400", border: "border-cyan-500/30" },
  AI: { bg: "bg-purple-500/10", text: "text-purple-400", border: "border-purple-500/30" },
  Cloud: { bg: "bg-sky-500/10", text: "text-sky-400", border: "border-sky-500/30" },
  Cybersecurity: { bg: "bg-rose-500/10", text: "text-rose-400", border: "border-rose-500/30" },
  HLD: { bg: "bg-blue-500/10", text: "text-blue-400", border: "border-blue-500/30" },
  Other: { bg: "bg-slate-500/10", text: "text-slate-400", border: "border-slate-500/30" },
};

const ACTION_BADGES: Record<string, { label: string; bg: string; text: string; icon: string }> = {
  like: { label: "LIKED", bg: "bg-rose-500/20", text: "text-rose-300", icon: "❤️" },
  save: { label: "SAVED", bg: "bg-amber-500/20", text: "text-amber-300", icon: "🔖" },
  share: { label: "SHARED", bg: "bg-sky-500/20", text: "text-sky-300", icon: "↗️" },
  replay: { label: "REPLAYED", bg: "bg-purple-500/20", text: "text-purple-300", icon: "🔁" },
  complete: { label: "COMPLETED", bg: "bg-emerald-500/20", text: "text-emerald-300", icon: "✅" },
  watch: { label: "WATCHED", bg: "bg-slate-500/20", text: "text-slate-300", icon: "👁️" },
  skip: { label: "SKIPPED", bg: "bg-red-500/20", text: "text-red-300", icon: "⏭️" },
};

export const ReelCard: React.FC<ReelCardProps> = ({ reel, interaction, index }) => {
  const catStyle = CATEGORY_COLORS[reel.category] || CATEGORY_COLORS.Other;
  const actionInfo = ACTION_BADGES[interaction.action] || ACTION_BADGES.watch;
  const completionPercent = Math.min(100, Math.round(interaction.completionRate * 100));
  const isReplayed = interaction.completionRate > 1.0;

  return (
    <div className="relative group rounded-2xl glass-card p-4 sm:p-5 flex flex-col justify-between border border-slate-800/80 hover:border-indigo-500/40 transition-all duration-300 hover:shadow-xl hover:shadow-indigo-950/20">
      {/* Top Bar: Index number, Category & Action Badge */}
      <div className="flex items-center justify-between gap-2 mb-3">
        <div className="flex items-center gap-2">
          <span className="flex items-center justify-center w-6 h-6 rounded-full bg-slate-800 text-slate-300 text-xs font-bold border border-slate-700">
            {index + 1}
          </span>
          <span
            className={`px-2.5 py-0.5 rounded-md text-[11px] font-semibold tracking-wide uppercase border ${catStyle.bg} ${catStyle.text} ${catStyle.border}`}
          >
            {reel.category}
          </span>
        </div>

        <span
          className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-bold ${actionInfo.bg} ${actionInfo.text} border border-white/5`}
        >
          <span>{actionInfo.icon}</span>
          <span>{actionInfo.label}</span>
        </span>
      </div>

      {/* Reel Info */}
      <div className="space-y-2 mb-4">
        <h3 className="font-semibold text-slate-100 text-sm sm:text-base line-clamp-2 leading-snug group-hover:text-indigo-200 transition-colors">
          {reel.title}
        </h3>
        <p className="text-xs text-slate-400 line-clamp-2 leading-relaxed">
          {reel.contentSummary}
        </p>
      </div>

      {/* Latent Semantic Tags */}
      <div className="flex flex-wrap gap-1.5 mb-4">
        {reel.semanticProfile.latentThemes.slice(0, 3).map((theme) => (
          <span
            key={theme}
            className="px-2 py-0.5 rounded-md bg-slate-900/80 text-slate-400 text-[10px] font-mono border border-slate-800"
          >
            #{theme.replace(/_/g, "-")}
          </span>
        ))}
      </div>

      {/* Bottom Telemetry Bar */}
      <div className="pt-3 border-t border-slate-800/80 space-y-1.5">
        <div className="flex items-center justify-between text-[11px] text-slate-400">
          <span className="font-medium text-slate-300">
            {interaction.watchDurationSeconds}s / {reel.durationSeconds}s
          </span>
          <span className={`font-semibold ${isReplayed ? "text-purple-400" : "text-emerald-400"}`}>
            {isReplayed ? `Replayed (${Math.round(interaction.completionRate * 100)}%)` : `${completionPercent}% Completed`}
          </span>
        </div>

        {/* Completion Progress Bar */}
        <div className="w-full h-1.5 bg-slate-800 rounded-full overflow-hidden">
          <div
            className={`h-full rounded-full transition-all duration-500 ${
              isReplayed
                ? "bg-gradient-to-r from-indigo-500 to-purple-500"
                : "bg-gradient-to-r from-indigo-500 to-emerald-400"
            }`}
            style={{ width: `${Math.min(100, completionPercent)}%` }}
          />
        </div>
      </div>
    </div>
  );
};
