"use client";

import React from "react";
import { CandidateScoreBreakdown } from "@/types/recommendation";
import { Reel } from "@/types/reel";

interface RejectedContentProps {
  candidates: CandidateScoreBreakdown[];
  catalog: Reel[];
}

export const RejectedContent: React.FC<RejectedContentProps> = ({ candidates, catalog }) => {
  const reelMap = new Map<string, Reel>(catalog.map((r) => [r.id, r]));

  // Find disqualified candidate due to hype or low quality
  const hypeDisqualified = candidates.filter(
    (c) => c.isDisqualified && c.disqualificationReason && !c.disqualificationReason.includes("Already viewed")
  );

  if (hypeDisqualified.length === 0) return null;

  return (
    <section className="p-6 sm:p-8 rounded-3xl glass-panel border border-rose-500/30 glow-rose space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-800 pb-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-rose-500" />
            <span className="text-xs font-extrabold uppercase tracking-widest text-rose-400">
              Quality &amp; Anti-Clickbait Guardrail
            </span>
          </div>
          <h3 className="text-xl sm:text-2xl font-bold text-white tracking-tight mt-0.5">
            WHAT WE DIDN&apos;T RECOMMEND
          </h3>
        </div>
        <span className="px-3 py-1 rounded-full bg-rose-950/60 text-rose-300 text-xs font-bold border border-rose-500/40 w-fit">
          Sensationalist Traps Disqualified
        </span>
      </div>

      <div className="grid grid-cols-1 gap-4">
        {hypeDisqualified.map((item) => {
          const reel = reelMap.get(item.reelId);
          const hypePct = reel ? Math.round(reel.semanticProfile.hypeScore * 100) : 95;
          const substancePct = reel ? Math.round(reel.semanticProfile.substanceScore * 100) : 12;

          return (
            <div
              key={item.reelId}
              className="p-5 rounded-2xl bg-rose-950/20 border border-rose-500/30 flex flex-col sm:flex-row sm:items-center justify-between gap-5"
            >
              {/* Left Column: Title & Reason */}
              <div className="space-y-2 max-w-2xl">
                <div className="flex items-center gap-2">
                  <span className="px-2.5 py-0.5 rounded-md bg-rose-900/60 text-rose-200 text-[11px] font-bold uppercase tracking-wider border border-rose-500/40">
                    STATUS: REJECTED
                  </span>
                  <span className="text-xs text-slate-400 font-mono">Category: {item.category}</span>
                </div>

                <h4 className="text-base sm:text-lg font-bold text-slate-100 line-through decoration-rose-500/60 decoration-2">
                  {item.title}
                </h4>

                <p className="text-xs text-rose-200/80 leading-relaxed">
                  <strong>Reason:</strong> {item.disqualificationReason || "Too sensational relative to its educational value."}
                </p>
              </div>

              {/* Right Column: Comparative Metrics */}
              <div className="flex-shrink-0 grid grid-cols-2 gap-3 sm:w-64 text-center">
                <div className="p-3 rounded-xl bg-black/40 border border-rose-500/20">
                  <div className="text-[10px] text-slate-400 uppercase font-semibold">Hype Level</div>
                  <div className="text-lg font-mono font-extrabold text-rose-400">{hypePct}%</div>
                  <div className="text-[10px] text-rose-300 font-bold">Excessive</div>
                </div>

                <div className="p-3 rounded-xl bg-black/40 border border-slate-700/40">
                  <div className="text-[10px] text-slate-400 uppercase font-semibold">Substance</div>
                  <div className="text-lg font-mono font-extrabold text-slate-400">{substancePct}%</div>
                  <div className="text-[10px] text-slate-400">Shallow</div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};
