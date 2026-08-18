"use client";

import React, { useState } from "react";
import { RecommendationResult } from "@/types/recommendation";

interface DecisionTrailProps {
  result: RecommendationResult;
}

export const DecisionTrail: React.FC<DecisionTrailProps> = ({ result }) => {
  const [activeStep, setActiveStep] = useState<number>(3); // default to Inferred step

  const steps = [
    {
      id: 0,
      label: "OBSERVED",
      summary: `${result.inferredProfile.totalInteractions} raw interaction signals`,
      detail: `Captured telemetry: ${result.inferredProfile.totalInteractions} interactions with cumulative intensity weight of ${result.inferredProfile.cumulativeWeight}.`,
    },
    {
      id: 1,
      label: "ABSTRACTED",
      summary: "Extracted latent themes",
      detail: `Mapped lexical entities into ontological themes: ${result.inferredProfile.latentIntentVectors.join(", ")}.`,
    },
    {
      id: 2,
      label: "SUPPRESSED",
      summary: `${result.inferredProfile.suppressedSurfaceKeywords.length} isolated tokens`,
      detail: result.inferredProfile.suppressedSurfaceKeywords.length > 0
        ? `Suppressed isolated surface tokens (${result.inferredProfile.suppressedSurfaceKeywords.slice(0, 4).join(", ")}) to prevent keyword tunnel vision.`
        : "Zero isolated tokens needed suppression.",
    },
    {
      id: 3,
      label: "INFERRED",
      summary: result.inferredProfile.topDomain,
      detail: `Synthesized persona: "${result.inferredProfile.inferredStudentPersona}" with ${result.inferredProfile.confidence} confidence.`,
    },
    {
      id: 4,
      label: "RANKED",
      summary: `${result.rankedCandidates.length} catalog candidates`,
      detail: `Computed multi-factor scores combining semantic affinity, difficulty fit, and substance reward.`,
    },
    {
      id: 5,
      label: "FILTERED",
      summary: "Anti-clickbait guardrail",
      detail: `Disqualified low-substance sensationalist content exceeding maximum hype limits.`,
    },
    {
      id: 6,
      label: "SELECTED",
      summary: result.recommendedReel.title,
      detail: `Selected optimal candidate: "${result.recommendedReel.title}" (${result.recommendedReel.category}).`,
    },
  ];

  return (
    <section className="p-6 sm:p-8 bg-white border-2 border-neutral-900 shadow-[3px_3px_0px_0px_#121316] space-y-6">
      {/* Header */}
      <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-neutral-900 pb-3">
        <div className="flex items-center gap-3">
          <span className="font-mono text-xs font-bold text-[#d9381e]">08</span>
          <h2 className="text-xl sm:text-2xl font-black uppercase tracking-tight text-neutral-950">
            DECISION TRAIL (PIPELINE ARCHITECTURE)
          </h2>
        </div>
        <span className="text-xs font-mono text-neutral-500">
          [7-STAGE DETERMINISTIC REASONING CHAIN]
        </span>
      </div>

      {/* Sequential Breadcrumb Bar */}
      <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2">
        {steps.map((s) => {
          const isSelected = activeStep === s.id;
          return (
            <button
              key={s.id}
              type="button"
              onClick={() => setActiveStep(s.id)}
              className={`p-2.5 text-left border font-mono transition-all duration-150 cursor-pointer ${
                isSelected
                  ? "bg-neutral-900 text-white border-neutral-900 shadow-[2px_2px_0px_0px_#d9381e]"
                  : "bg-[#fcfbf9] border-neutral-300 hover:border-neutral-700 text-neutral-800"
              }`}
            >
              <div className="text-[9px] font-bold opacity-60">STAGE 0{s.id + 1}</div>
              <div className="text-xs font-black uppercase truncate">{s.label}</div>
            </button>
          );
        })}
      </div>

      {/* Active Stage Deep-Dive Card */}
      {steps[activeStep] && (
        <div className="p-4 bg-[#f5f4ed] border border-neutral-400 font-mono text-xs space-y-2">
          <div className="flex justify-between items-center text-neutral-500 text-[10px] font-bold uppercase border-b border-neutral-300 pb-1">
            <span>[STAGE 0{activeStep + 1}: {steps[activeStep].label}]</span>
            <span className="text-neutral-900 font-bold">{steps[activeStep].summary}</span>
          </div>
          <p className="text-neutral-900 leading-relaxed">
            {steps[activeStep].detail}
          </p>
        </div>
      )}
    </section>
  );
};
