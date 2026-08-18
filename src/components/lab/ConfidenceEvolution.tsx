"use client";

import React, { useState } from "react";
import { Reel } from "@/types/reel";
import { StudentInteraction } from "@/types/interaction";
import { recommendNextReel } from "@/lib/engine/recommender";

interface ConfidenceEvolutionProps {
  interactions: StudentInteraction[];
  catalog: Reel[];
}

export const ConfidenceEvolution: React.FC<ConfidenceEvolutionProps> = ({
  interactions,
  catalog,
}) => {
  const [selectedStep, setSelectedStep] = useState<number>(
    interactions.length
  );

  // Compute progressive state for each prefix [1..N]
  const stages = interactions.map((_, idx) => {
    const subset = interactions.slice(0, idx + 1);

    const referenceTimestamp =
      subset.length > 0
        ? Math.max(
          ...subset.map((interaction) => interaction.timestamp)
        )
        : undefined;

    const res = recommendNextReel(subset, {
      catalog,
      referenceTimestamp,
    });

    return {
      stepNumber: idx + 1,
      subsetCount: subset.length,
      confidence: res.inferredProfile.confidence,
      inferredPersona: res.inferredProfile.inferredStudentPersona,
      topDomain: res.inferredProfile.topDomain,
      weight: res.inferredProfile.cumulativeWeight,
    };
  });

  const activeStage =
    stages[selectedStep - 1] || stages[stages.length - 1];

  return (
    <section
      className="p-6 sm:p-8 bg-white border-2 border-neutral-900 shadow-[3px_3px_0px_0px_#121316] space-y-6"
      aria-labelledby="confidence-evolution-title"
    >
      {/* Header */}
      <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-neutral-900 pb-3">
        <div className="flex items-center gap-3">
          <span
            className="font-mono text-xs font-bold text-[#d9381e]"
            aria-hidden="true"
          >
            05
          </span>

          <h2
            id="confidence-evolution-title"
            className="text-xl sm:text-2xl font-black uppercase tracking-tight text-neutral-950"
          >
            HOW CERTAIN ARE WE? (CONFIDENCE EVOLUTION)
          </h2>
        </div>

        <span className="text-xs font-mono text-neutral-500">
          [PROGRESSIVE CERTAINTY LADDER OVER TIME]
        </span>
      </div>

      <p className="text-xs sm:text-sm text-neutral-700 font-mono leading-relaxed">
        Select any stage along the session trace to observe how statistical
        confidence evolves from exploratory hypothesis to high-certainty
        convergence.
      </p>

      {/* Interactive Step Sequence */}
      <div
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3"
        role="list"
        aria-label="Confidence evolution stages"
      >
        {stages.map((st) => {
          const isSelected = selectedStep === st.stepNumber;

          const confColor =
            st.confidence === "High"
              ? "text-emerald-700 border-emerald-600 bg-emerald-50"
              : st.confidence === "Medium"
                ? "text-amber-700 border-amber-500 bg-amber-50"
                : "text-rose-700 border-rose-400 bg-rose-50";

          return (
            <button
              key={st.stepNumber}
              type="button"
              role="listitem"
              onClick={() => setSelectedStep(st.stepNumber)}
              aria-pressed={isSelected}
              aria-label={`Stage ${st.stepNumber}, ${st.subsetCount} signal${st.subsetCount === 1 ? "" : "s"
                }, ${st.confidence} confidence, top domain ${st.topDomain}${isSelected ? ". Currently selected." : ". Select to inspect."
                }`}
              title={`Inspect confidence stage ${st.stepNumber}`}
              className={`min-h-[150px] p-4 text-left border transition-all duration-150 cursor-pointer flex flex-col justify-between font-mono focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0284c7] focus-visible:ring-offset-2 ${isSelected
                  ? "bg-neutral-900 text-white border-neutral-900 shadow-[3px_3px_0px_0px_#d9381e]"
                  : "bg-[#fcfbf9] border-neutral-300 hover:border-neutral-700 hover:bg-white text-neutral-900"
                }`}
            >
              <div className="flex justify-between items-center text-xs pb-2 border-b border-neutral-200/50 mb-2">
                <span className="font-bold">
                  STAGE {st.stepNumber}
                </span>

                <span className="text-[10px] opacity-75">
                  {st.subsetCount} Signal
                  {st.subsetCount === 1 ? "" : "s"}
                </span>
              </div>

              <div className="space-y-1 my-1">
                <div
                  className={`inline-block px-2 py-0.5 text-[10px] font-black border uppercase ${confColor}`}
                >
                  {st.confidence} CONFIDENCE
                </div>

                <div
                  className="text-xs font-bold truncate pt-1"
                  title={st.topDomain}
                >
                  {st.topDomain}
                </div>
              </div>

              <div className="text-[10px] opacity-60 pt-2 mt-2 border-t border-dashed border-neutral-200">
                Cumulative Wt: {st.weight}
              </div>
            </button>
          );
        })}
      </div>

      {/* Selected Step Replay Banner */}
      {activeStage && (
        <section
          className="p-4 bg-[#f5f4ed] border border-neutral-400 font-mono text-xs space-y-1.5"
          aria-labelledby="stage-replay-title"
          aria-live="polite"
        >
          <div className="flex flex-wrap justify-between items-center gap-2 text-neutral-600 text-[10px] font-bold uppercase">
            <span id="stage-replay-title">
              [STAGE {activeStage.stepNumber} TELEMETRY REPLAY]
            </span>

            <span className="font-bold text-neutral-900">
              {activeStage.confidence} CONFIDENCE STATE
            </span>
          </div>

          <p className="text-neutral-800 leading-relaxed">
            At{" "}
            <strong>
              {activeStage.subsetCount} ingested interaction
              {activeStage.subsetCount === 1 ? "" : "s"}
            </strong>
            , the engine computed cumulative signal weight of{" "}
            <strong>{activeStage.weight}</strong>. Inferred hypothesis:{" "}
            &ldquo;{activeStage.inferredPersona}&rdquo;.
          </p>
        </section>
      )}
    </section>
  );
};