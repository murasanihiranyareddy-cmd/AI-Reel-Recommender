"use client";

import React from "react";
import { Reel } from "@/types/reel";
import { StudentInteraction } from "@/types/interaction";
import { LatentInterestProfile } from "@/types/profile";

interface EvidenceGraphProps {
  reels: Reel[];
  interactions: StudentInteraction[];
  profile: LatentInterestProfile;
}

export const EvidenceGraph: React.FC<EvidenceGraphProps> = ({
  reels,
  interactions,
  profile,
}) => {
  const reelMap = new Map<string, Reel>(reels.map((r) => [r.id, r]));

  return (
    <section className="p-6 sm:p-8 rounded-3xl glass-panel border border-indigo-500/20 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-800 pb-4">
        <div>
          <span className="text-xs font-extrabold uppercase tracking-widest text-indigo-400">
            Semantic Abstraction Map
          </span>
          <h3 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
            WHY WE THINK THIS
          </h3>
        </div>
        <p className="text-xs text-slate-400 max-w-md">
          How raw surface signals are elevated into higher-order conceptual nodes in our domain ontology.
        </p>
      </div>

      {/* Interactive Flow Diagram */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
        {/* Left Column: 4 Watched Signals */}
        <div className="lg:col-span-5 space-y-3">
          <div className="text-xs font-bold uppercase tracking-wider text-slate-400 pb-1">
            Watched Signals &amp; Surface Artifacts
          </div>

          {interactions.map((interaction, idx) => {
            const reel = reelMap.get(interaction.reelId);
            if (!reel) return null;

            const primaryTheme = reel.semanticProfile.latentThemes[0] || "concept";
            const themeLabel = primaryTheme
              .split("_")
              .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
              .join(" ");

            return (
              <div
                key={interaction.reelId}
                className="p-3 rounded-xl glass-card border border-slate-700/60 flex items-center justify-between gap-3 text-xs"
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <span className="flex-shrink-0 w-5 h-5 rounded-full bg-slate-800 text-slate-300 font-bold flex items-center justify-center text-[10px]">
                    {idx + 1}
                  </span>
                  <div className="truncate">
                    <span className="font-semibold text-slate-200 block truncate">
                      {reel.title}
                    </span>
                    <span className="text-[11px] text-slate-400">
                      Category: <span className="text-slate-300 font-medium">{reel.category}</span>
                    </span>
                  </div>
                </div>

                <div className="flex-shrink-0 text-right">
                  <span className="px-2 py-0.5 rounded bg-indigo-950 text-indigo-300 font-mono text-[10px] font-semibold border border-indigo-800/60 block">
                    → {themeLabel}
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Center Connecting Arrow (Desktop) */}
        <div className="hidden lg:flex lg:col-span-2 flex-col items-center justify-center space-y-2 text-indigo-400">
          <div className="w-12 h-0.5 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full" />
          <span className="text-xl animate-pulse">⚡</span>
          <span className="text-[10px] uppercase tracking-widest font-mono font-bold text-center text-indigo-300">
            Cross-Signal Fusion
          </span>
          <div className="w-12 h-0.5 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full" />
        </div>

        {/* Right Column: Inferred Common Pattern */}
        <div className="lg:col-span-5 p-6 rounded-2xl bg-gradient-to-br from-indigo-950/40 via-purple-950/30 to-slate-900/60 border border-indigo-500/40 glow-indigo space-y-4">
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 text-[10px] font-bold tracking-widest uppercase border border-emerald-500/30">
              Latent Convergence
            </span>
          </div>

          <div className="space-y-1">
            <span className="text-xs uppercase tracking-wider font-bold text-slate-400">
              Common Pattern Inferred:
            </span>
            <h4 className="text-xl sm:text-2xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-indigo-200 to-emerald-200">
              {profile.inferredStudentPersona}
            </h4>
          </div>

          <p className="text-xs text-slate-300 leading-relaxed">
            Rather than narrow keyword overlap, the semantic engine identified that these distinct reels share the common ancestor goal of professional software engineering readiness.
          </p>

          <div className="p-3 rounded-xl bg-black/40 border border-white/5 flex items-center justify-between text-xs text-slate-300 font-mono">
            <span>Keyword Overlap: <strong className="text-red-400">∅ (0%)</strong></span>
            <span>Semantic Affinity: <strong className="text-emerald-400">100%</strong></span>
          </div>
        </div>
      </div>
    </section>
  );
};
