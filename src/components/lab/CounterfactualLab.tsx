"use client";

import React, { useState } from "react";
import { Reel } from "@/types/reel";
import { StudentInteraction } from "@/types/interaction";
import { recommendNextReel } from "@/lib/engine/recommender";

interface CounterfactualLabProps {
  reels: Reel[];
  interactions: StudentInteraction[];
  catalog: Reel[];
}

export const CounterfactualLab: React.FC<CounterfactualLabProps> = ({
  reels,
  interactions,
  catalog,
}) => {
  const reelMap = new Map<string, Reel>(reels.map((r) => [r.id, r]));

  // Active toggles for each interaction (by reelId)
  const [activeSet, setActiveSet] = useState<Record<string, boolean>>(() => {
    const init: Record<string, boolean> = {};
    interactions.forEach((i) => {
      init[i.reelId] = true;
    });
    return init;
  });

  const toggleInteraction = (reelId: string) => {
    setActiveSet((prev) => {
      const next = { ...prev, [reelId]: !prev[reelId] };
      // Ensure at least 1 remains active
      const activeCount = Object.values(next).filter(Boolean).length;
      if (activeCount === 0) return prev;
      return next;
    });
  };

  // Run the real engine on baseline vs modified subset
  const baselineResult = recommendNextReel(interactions, { catalog });

  const activeInteractions = interactions.filter((i) => activeSet[i.reelId]);
  const counterfactualResult = recommendNextReel(activeInteractions, { catalog });

  const isFullSet = activeInteractions.length === interactions.length;
  const removedInteractions = interactions.filter((i) => !activeSet[i.reelId]);

  return (
    <section className="p-6 sm:p-8 bg-white border-2 border-neutral-900 shadow-[3px_3px_0px_0px_#121316] space-y-6">
      {/* Header */}
      <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-neutral-900 pb-3">
        <div className="flex items-center gap-3">
          <span className="font-mono text-xs font-bold text-[#d9381e]">03</span>
          <h2 className="text-xl sm:text-2xl font-black uppercase tracking-tight text-neutral-950">
            WHAT IF? COUNTERFACTUAL LAB
          </h2>
        </div>
        <span className="text-xs font-mono text-neutral-500">
          [LIVE DIFFERENTIAL RE-EXECUTION WITH REMOVED SIGNALS]
        </span>
      </div>

      <p className="text-xs sm:text-sm text-neutral-700 font-mono leading-relaxed">
        Test recommendation resilience by removing individual interactions. The engine instantly recalculates the latent profile and candidate ranking in real time.
      </p>

      {/* Signal Toggle Switches */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        {interactions.map((interaction, idx) => {
          const reel = reelMap.get(interaction.reelId);
          if (!reel) return null;
          const isActive = !!activeSet[interaction.reelId];

          return (
            <button
              key={interaction.reelId}
              type="button"
              onClick={() => toggleInteraction(interaction.reelId)}
              className={`p-3.5 text-left border transition-all duration-150 cursor-pointer flex items-center justify-between gap-2 ${
                isActive
                  ? "bg-white border-neutral-900 shadow-[2px_2px_0px_0px_#121316]"
                  : "bg-neutral-100 border-dashed border-neutral-400 text-neutral-400 opacity-60 line-through"
              }`}
            >
              <div className="min-w-0 font-mono text-xs">
                <div className="text-[10px] uppercase font-bold text-neutral-500">
                  SIGNAL 0{idx + 1} ({reel.category})
                </div>
                <div className="font-bold text-neutral-900 truncate">
                  {reel.title}
                </div>
              </div>
              <span
                className={`flex-shrink-0 w-6 h-6 border flex items-center justify-center font-mono font-bold text-xs ${
                  isActive ? "bg-neutral-900 text-white border-neutral-900" : "bg-white text-neutral-400 border-neutral-400"
                }`}
              >
                {isActive ? "✓" : "✗"}
              </span>
            </button>
          );
        })}
      </div>

      {/* Differential Output Comparison */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
        {/* Baseline Output Card */}
        <div className="p-4 bg-neutral-50 border border-neutral-300 space-y-2 font-mono text-xs">
          <div className="flex justify-between items-center text-neutral-500 border-b border-neutral-200 pb-1.5 font-bold uppercase text-[10px]">
            <span>[BASELINE INFERENCE (ALL SIGNALS)]</span>
            <span>CONFIDENCE: {baselineResult.inferredProfile.confidence}</span>
          </div>
          <div>
            <div className="text-[11px] text-neutral-500">Inferred Persona:</div>
            <div className="text-sm font-black text-neutral-900">
              {baselineResult.inferredProfile.inferredStudentPersona}
            </div>
          </div>
          <div>
            <div className="text-[11px] text-neutral-500">Recommended Tech Reel:</div>
            <div className="text-xs font-bold text-emerald-800">
              • {baselineResult.recommendedReel.title}
            </div>
          </div>
        </div>

        {/* Counterfactual Live Output Card */}
        <div
          className={`p-4 border-2 space-y-2 font-mono text-xs transition-all ${
            isFullSet
              ? "bg-neutral-50 border-neutral-300"
              : "bg-white border-[#d9381e] shadow-[3px_3px_0px_0px_#d9381e]"
          }`}
        >
          <div className="flex justify-between items-center text-neutral-500 border-b border-neutral-200 pb-1.5 font-bold uppercase text-[10px]">
            <span className="text-[#d9381e]">
              [COUNTERFACTUAL RESULT ({activeInteractions.length}/{interactions.length} SIGNALS)]
            </span>
            <span className="font-bold text-neutral-900">
              CONFIDENCE: {counterfactualResult.inferredProfile.confidence}
            </span>
          </div>
          <div>
            <div className="text-[11px] text-neutral-500">Modified Inferred Persona:</div>
            <div className="text-sm font-black text-neutral-900">
              {counterfactualResult.inferredProfile.inferredStudentPersona}
            </div>
          </div>
          <div>
            <div className="text-[11px] text-neutral-500">Top Candidate Selected:</div>
            <div className="text-xs font-bold text-emerald-800">
              • {counterfactualResult.recommendedReel.title}
            </div>
          </div>
        </div>
      </div>

      {/* Differential Conclusion Banner */}
      {!isFullSet && (
        <div className="p-4 bg-neutral-900 text-white font-mono text-xs space-y-1">
          <div className="text-[#d9381e] font-bold text-[10px] uppercase">
            [COUNTERFACTUAL EXPERIMENTAL FINDING]
          </div>
          <p className="leading-relaxed">
            {removedInteractions.some((r) => r.reelId.includes("java-meme")) &&
            counterfactualResult.inferredProfile.inferredStudentPersona.includes("Software Engineering")
              ? "The broader Software Engineering career signal survived even after removing the Java meme — proving the algorithm never relied on the single keyword 'Java' to understand the student's career preparation mindset."
              : `Active subset (${activeInteractions.length} signals) converges onto ${counterfactualResult.inferredProfile.topDomain} with ${counterfactualResult.inferredProfile.confidence} confidence.`}
          </p>
        </div>
      )}
    </section>
  );
};
