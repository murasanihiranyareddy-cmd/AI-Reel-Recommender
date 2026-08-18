"use client";

import React, { useState } from "react";
import { Reel } from "@/types/reel";
import { StudentInteraction } from "@/types/interaction";
import { calculateEngagementWeight } from "@/lib/engine/telemetry";

interface BehaviorTimelineProps {
  reels: Reel[];
  interactions: StudentInteraction[];
}

export const BehaviorTimeline: React.FC<BehaviorTimelineProps> = ({
  reels,
  interactions,
}) => {
  const [selectedIdx, setSelectedIdx] = useState<number>(0);

  const reelMap = new Map<string, Reel>(reels.map((r) => [r.id, r]));

  const selectedInteraction =
    interactions[selectedIdx] || interactions[0];

  const selectedReel = selectedInteraction
    ? reelMap.get(selectedInteraction.reelId)
    : undefined;

  const selectedCompletionPercentage = selectedInteraction
    ? Math.round(selectedInteraction.completionRate * 100)
    : 0;

  const selectedEngagementWeight =
    selectedInteraction && selectedReel
      ? calculateEngagementWeight(
        selectedInteraction,
        selectedReel.durationSeconds
      )
      : 0;

  return (
    <section
      className="space-y-6"
      aria-labelledby="behavior-session-title"
    >
      {/* Section Header */}
      <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-neutral-900 pb-2">
        <div className="flex items-center gap-3">
          <span
            className="font-mono text-xs font-bold text-[#d9381e]"
            aria-hidden="true"
          >
            01
          </span>

          <h2
            id="behavior-session-title"
            className="text-xl sm:text-2xl font-black uppercase tracking-tight text-neutral-950"
          >
            BEHAVIOR / SESSION TRACE
          </h2>
        </div>

        <span className="text-xs font-mono text-neutral-500">
          [INTERACTIVE CHRONOLOGICAL EVENT STREAM]
        </span>
      </div>

      {/* Timeline Stream */}
      <div
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 relative"
        role="list"
        aria-label="Student behavioral interaction events"
      >
        {interactions.map((interaction, idx) => {
          const reel = reelMap.get(interaction.reelId);

          if (!reel) return null;

          const isSelected = selectedIdx === idx;

          const engWeight = calculateEngagementWeight(
            interaction,
            reel.durationSeconds
          );

          const completionPercentage = Math.round(
            interaction.completionRate * 100
          );

          return (
            <button
              key={`${interaction.reelId}-${idx}`}
              type="button"
              onClick={() => setSelectedIdx(idx)}
              aria-pressed={isSelected}
              aria-label={`Event ${idx + 1}: ${reel.title}. Action ${interaction.action
                }. ${completionPercentage}% completion. ${isSelected
                  ? "Currently selected."
                  : "Select to inspect."
                }`}
              title={`Inspect event ${idx + 1}: ${reel.title}`}
              className={`min-h-[180px] p-4 text-left flex flex-col justify-between transition-all duration-150 cursor-pointer border focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0284c7] focus-visible:ring-offset-2 ${isSelected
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
              <div className="pt-2 mt-2 border-t border-dashed border-neutral-200 font-mono text-[11px] text-neutral-600 flex justify-between gap-2">
                <span>
                  {interaction.watchDurationSeconds}s dwell
                </span>

                <span
                  className="font-bold text-neutral-900"
                  aria-label={`Completion rate ${completionPercentage}%`}
                >
                  {completionPercentage}%
                </span>

                <span
                  className="text-[#d9381e] font-bold"
                  aria-label={`Engagement weight ${engWeight.toFixed(
                    1
                  )} times`}
                >
                  W: {engWeight.toFixed(1)}x
                </span>
              </div>
            </button>
          );
        })}
      </div>

      {/* Selected Event Deep-Dive Inspector Panel */}
      {selectedReel && selectedInteraction && (
        <section
          className="p-5 bg-white border-2 border-neutral-900 shadow-[3px_3px_0px_0px_#121316] space-y-4"
          aria-labelledby="trace-inspector-title"
          aria-live="polite"
        >
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-neutral-200 pb-3">
            <div className="flex items-center gap-2 font-mono text-xs">
              <span
                id="trace-inspector-title"
                className="bg-neutral-900 text-white px-2 py-0.5 font-bold"
              >
                TRACE INSPECTOR: EVENT{" "}
                {String(selectedIdx + 1).padStart(2, "0")}
              </span>

              <span className="text-neutral-500 font-semibold">
                {selectedReel.title}
              </span>
            </div>

            <span className="text-xs font-mono text-neutral-500">
              Creator: @{selectedReel.creator} • Substance Score:{" "}
              {(
                selectedReel.semanticProfile.substanceScore * 100
              ).toFixed(0)}
              %
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs font-mono">
            {/* Box 1: Surface Tokens Detected */}
            <article
              className="p-3 bg-neutral-50 border border-neutral-200 space-y-1.5"
              aria-labelledby="surface-tokens-title"
            >
              <div
                id="surface-tokens-title"
                className="text-neutral-500 font-bold uppercase text-[10px]"
              >
                [SURFACE LEXICAL TOKENS]
              </div>

              <div
                className="flex flex-wrap gap-1"
                aria-label="Surface keywords"
              >
                {selectedReel.semanticProfile.surfaceKeywords.map(
                  (kw) => (
                    <span
                      key={kw}
                      className="px-1.5 py-0.5 bg-white border border-neutral-300 text-neutral-800"
                    >
                      &ldquo;{kw}&rdquo;
                    </span>
                  )
                )}
              </div>

              <p className="text-[10px] text-neutral-500 pt-1">
                Extracted literal keywords mentioned in caption &amp;
                audio.
              </p>
            </article>

            {/* Box 2: Latent Themes Extracted */}
            <article
              className="p-3 bg-neutral-50 border border-neutral-200 space-y-1.5"
              aria-labelledby="latent-themes-title"
            >
              <div
                id="latent-themes-title"
                className="text-neutral-500 font-bold uppercase text-[10px]"
              >
                [LATENT CONCEPTUAL THEMES]
              </div>

              <div
                className="flex flex-wrap gap-1"
                aria-label="Latent conceptual themes"
              >
                {selectedReel.semanticProfile.latentThemes.map(
                  (theme) => (
                    <span
                      key={theme}
                      className="px-1.5 py-0.5 bg-neutral-900 text-white font-bold"
                    >
                      #{theme}
                    </span>
                  )
                )}
              </div>

              <p className="text-[10px] text-neutral-500 pt-1">
                Ontological nodes representing intent &amp; cognitive
                domain.
              </p>
            </article>

            {/* Box 3: Behavioral Signal Impact */}
            <article
              className="p-3 bg-neutral-50 border border-neutral-200 space-y-1.5"
              aria-labelledby="signal-weight-title"
            >
              <div
                id="signal-weight-title"
                className="text-neutral-500 font-bold uppercase text-[10px]"
              >
                [SIGNAL WEIGHT MULTIPLIER]
              </div>

              <div
                className="text-base font-bold text-neutral-900"
                aria-label={`Signal intensity ${selectedEngagementWeight.toFixed(
                  2
                )} times`}
              >
                {selectedEngagementWeight.toFixed(2)}x Intensity
              </div>

              <p className="text-[10px] text-neutral-600">
                Action:{" "}
                <strong className="uppercase">
                  {selectedInteraction.action}
                </strong>{" "}
                • Completion:{" "}
                <strong>
                  {selectedCompletionPercentage}%
                </strong>
              </p>
            </article>
          </div>
        </section>
      )}
    </section>
  );
};