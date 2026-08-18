"use client";

import React from "react";
import { CandidateScoreBreakdown } from "@/types/recommendation";
import { Reel } from "@/types/reel";

interface AntiHypeInspectorProps {
  candidates: CandidateScoreBreakdown[];
  catalog: Reel[];
}

export const AntiHypeInspector: React.FC<AntiHypeInspectorProps> = ({ candidates, catalog }) => {
  const reelMap = new Map<string, Reel>(catalog.map((r) => [r.id, r]));

  // Find disqualified candidate due to hype
  const hypeCandidateScore = candidates.find(
    (c) => c.isDisqualified && c.disqualificationReason && !c.disqualificationReason.includes("Already viewed")
  );

  if (!hypeCandidateScore) return null;
  const hypeReel = reelMap.get(hypeCandidateScore.reelId);
  if (!hypeReel) return null;

  return (
    <section className="p-6 sm:p-8 bg-[#fffbfa] border-2 border-[#d9381e] shadow-[3px_3px_0px_0px_#d9381e] space-y-6">
      {/* Header */}
      <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[#d9381e]/30 pb-3">
        <div className="flex items-center gap-3">
          <span className="font-mono text-xs font-bold text-[#d9381e]">07</span>
          <h2 className="text-xl sm:text-2xl font-black uppercase tracking-tight text-neutral-950">
            WHY WE REJECTED THIS (ANTI-HYPE INSPECTOR)
          </h2>
        </div>
        <span className="px-2.5 py-1 bg-[#d9381e] text-white text-[11px] font-mono font-bold uppercase tracking-wider">
          DISQUALIFIED BY QUALITY GUARD
        </span>
      </div>

      {/* Side-by-Side Comparative Contrast */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
        {/* Rejected Candidate Box */}
        <div className="md:col-span-6 p-5 bg-white border border-[#d9381e] space-y-3 font-mono text-xs">
          <div className="flex justify-between items-center text-neutral-500 border-b border-neutral-200 pb-1.5 font-bold uppercase text-[10px]">
            <span className="text-[#d9381e]">❌ DISQUALIFIED CONTENT</span>
            <span>CATEGORY: {hypeReel.category}</span>
          </div>

          <h3 className="text-base sm:text-lg font-black text-neutral-900 line-through decoration-[#d9381e] decoration-2">
            {hypeReel.title}
          </h3>

          <p className="text-[11px] text-neutral-600 font-serif italic">
            &ldquo;{hypeReel.contentSummary}&rdquo;
          </p>

          <div className="grid grid-cols-2 gap-2 pt-2 text-center">
            <div className="p-2 bg-rose-50 border border-rose-200">
              <div className="text-[10px] text-rose-700 font-bold uppercase">Hype Score</div>
              <div className="text-xl font-black text-[#d9381e]">
                {Math.round(hypeReel.semanticProfile.hypeScore * 100)}%
              </div>
              <div className="text-[9px] text-rose-600 font-bold uppercase">Excessive</div>
            </div>

            <div className="p-2 bg-neutral-100 border border-neutral-300">
              <div className="text-[10px] text-neutral-600 font-bold uppercase">Substance</div>
              <div className="text-xl font-black text-neutral-800">
                {Math.round(hypeReel.semanticProfile.substanceScore * 100)}%
              </div>
              <div className="text-[9px] text-neutral-500 font-bold uppercase">Shallow</div>
            </div>
          </div>

          <div className="p-2.5 bg-rose-50 border-l-2 border-[#d9381e] text-[11px] text-rose-900 leading-relaxed">
            <strong>Disqualification Rationale:</strong> {hypeCandidateScore.disqualificationReason}
          </div>
        </div>

        {/* Contrast Philosophy Box */}
        <div className="md:col-span-6 p-5 bg-neutral-900 text-white space-y-4 font-mono text-xs flex flex-col justify-between">
          <div className="space-y-2">
            <span className="text-[10px] font-bold text-[#d9381e] uppercase tracking-widest block">
              [THE SUBSTANCE PRINCIPLE]
            </span>
            <h4 className="text-lg font-black uppercase text-neutral-50 leading-snug">
              Sensationalism is penalized. Genuine engineering depth is rewarded.
            </h4>
            <p className="text-xs text-neutral-300 leading-relaxed font-sans pt-1">
              Social video algorithms frequently trap students in get-rich-quick listicles and shallow AI automation promises. Our quality guard actively depresses high-buzzword/low-substance media to ensure recommendations deliver authentic educational value.
            </p>
          </div>

          <div className="p-3 bg-neutral-950 border border-neutral-800 text-[11px] space-y-1 text-neutral-400">
            <div className="flex justify-between">
              <span>Hype Rejection Threshold:</span>
              <strong className="text-white">&gt; 70%</strong>
            </div>
            <div className="flex justify-between">
              <span>Substance Requirement:</span>
              <strong className="text-emerald-400">&gt; 35%</strong>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
