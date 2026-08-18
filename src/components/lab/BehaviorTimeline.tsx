"use client";

import React, { useState } from "react";
import { Reel } from "@/types/reel";
import { StudentInteraction } from "@/types/interaction";
import { calculateEngagementWeight } from "@/lib/engine/telemetry";

interface BehaviorTimelineProps {
  reels: Reel[];
  interactions: StudentInteraction[];
}

export const BehaviorTimeline: React.FC<BehaviorTimelineProps> = ({ reels, interactions }) => {
  const [selectedIdx, setSelectedIdx] = useState<number>(0);
  const reelMap = new Map<string, Reel>(reels.map((r) => [r.id, r]));

  const selectedInteraction = interactions[selectedIdx] || interactions[0];
  const selectedReel = selectedInteraction ? reelMap.get(selectedInteraction.reelId) : undefined;

  return (
    <section className="space-y-6">
      {/* Section Header */}
      <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-neutral-900 pb-2">
        <div className="flex items-center gap-3">
          <span className="font-mono text-xs font-bold text-[#d9381e]">01</span>
          <h2 className="text-xl sm:text-2xl font-black uppercase tracking-tight text-neutral-950">
            BEHAVIOR / SESSION TRACE
          </h2>
        </div>
        <span className="text-xs font-mono text-neutral-500">
          [INTERACTIVE CHRONOLOGICAL EVENT STREAM]
        </span>
      </div>

      {/* Timeline Stream */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 relative">
        {interactions.map((interaction, idx) => {
          const reel = reelMap.get(interaction.reelId);
          if (!reel) return null;
          const isSelected = selectedIdx === idx;
          const engWeight = calculateEngagementWeight(interaction, reel.durationSeconds);

          return (
            <button
              key={interaction.reelId}
              type="button"
              onClick={() => setSelectedIdx(idx)}
              className={`p-4 text-left flex flex-col justify-between transition-all duration-150 cursor-pointer border ${
                isSelected
                  ? "bg-white border-neutral-900 shadow-[4px_4px_0px_0px_#121316] ring-2 ring-[#d9381e]"
                  : "bg-[#fcfbf9] border-neutral-300 hover:border-neutral-700 hover:bg-white"
              }`}
            >
              {/* Event Step Header */}
              <div className="flex items-center justify-between border-b border-neutral-200 pb-2 mb-2 font-mono text-xs">
                <span className="font-bold text-neutral-900">
                  EVENT {String(idx + 1).padStart(2, "0")}
                </span>
                <span className="text-[10px] font-bold px-1.5 py-0.5 bg-neutral-100 text-neutral-800 border border-neutral-300 uppercase">
                  {interaction.action}
                </span>
              </div>

              {/* Reel Title & Category */}
              <div className="space-y-1 my-2">
                <div className="text-[10px] font-mono uppercase text-[#d9381e] font-bold">
                  {reel.category}
                </div>
                <h3 className="font-bold text-xs sm:text-sm text-neutral-900 line-clamp-2 leading-snug">
                  {reel.title}
                </h3>
              </div>

              {/* Telemetry Metrics */}
              <div className="pt-2 mt-2 border-t border-dashed border-neutral-200 font-mono text-[11px] text-neutral-600 flex justify-between">
                <span>{interaction.watchDurationSeconds}s dwell</span>
                <span className="font-bold text-neutral-900">
                  {Math.round(interaction.completionRate * 100)}%
                </span>
                <span className="text-[#d9381e] font-bold">W: {engWeight.toFixed(1)}x</span>
              </div>
            </button>
          );
        })}
      </div>

      {/* Selected Event Deep-Dive Inspector Panel */}
      {selectedReel && selectedInteraction && (
        <div className="p-5 bg-white border-2 border-neutral-900 shadow-[3px_3px_0px_0px_#121316] space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-neutral-200 pb-3">
            <div className="flex items-center gap-2 font-mono text-xs">
              <span className="bg-neutral-900 text-white px-2 py-0.5 font-bold">
                TRACE INSPECTOR: EVENT {String(selectedIdx + 1).padStart(2, "0")}
              </span>
              <span className="text-neutral-500 font-semibold">{selectedReel.title}</span>
            </div>
            <span className="text-xs font-mono text-neutral-500">
              Creator: @{selectedReel.creator} • Substance Score: {(selectedReel.semanticProfile.substanceScore * 100).toFixed(0)}%
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs font-mono">
            {/* Box 1: Surface Tokens Detected */}
            <div className="p-3 bg-neutral-50 border border-neutral-200 space-y-1.5">
              <div className="text-neutral-500 font-bold uppercase text-[10px]">
                [SURFACE LEXICAL TOKENS]
              </div>
              <div className="flex flex-wrap gap-1">
                {selectedReel.semanticProfile.surfaceKeywords.map((kw) => (
                  <span key={kw} className="px-1.5 py-0.5 bg-white border border-neutral-300 text-neutral-800">
                    &ldquo;{kw}&rdquo;
                  </span>
                ))}
              </div>
              <p className="text-[10px] text-neutral-500 pt-1">
                Extracted literal keywords mentioned in caption &amp; audio.
              </p>
            </div>

            {/* Box 2: Latent Themes Extracted */}
            <div className="p-3 bg-neutral-50 border border-neutral-200 space-y-1.5">
              <div className="text-neutral-500 font-bold uppercase text-[10px]">
                [LATENT CONCEPTUAL THEMES]
              </div>
              <div className="flex flex-wrap gap-1">
                {selectedReel.semanticProfile.latentThemes.map((theme) => (
                  <span key={theme} className="px-1.5 py-0.5 bg-neutral-900 text-white font-bold">
                    #{theme}
                  </span>
                ))}
              </div>
              <p className="text-[10px] text-neutral-500 pt-1">
                Ontological nodes representing intent &amp; cognitive domain.
              </p>
            </div>

            {/* Box 3: Behavioral Signal Impact */}
            <div className="p-3 bg-neutral-50 border border-neutral-200 space-y-1.5">
              <div className="text-neutral-500 font-bold uppercase text-[10px]">
                [SIGNAL WEIGHT MULTIPLIER]
              </div>
              <div className="text-base font-bold text-neutral-900">
                {calculateEngagementWeight(selectedInteraction, selectedReel.durationSeconds).toFixed(2)}x Intensity
              </div>
              <p className="text-[10px] text-neutral-600">
                Action: <strong className="uppercase">{selectedInteraction.action}</strong> • Completion:{" "}
                <strong>{Math.round(selectedInteraction.completionRate * 100)}%</strong>
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
