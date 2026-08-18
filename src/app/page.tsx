"use client";

import React, { useState } from "react";
import { LabHeader } from "@/components/lab/LabHeader";
import { BehaviorTimeline } from "@/components/lab/BehaviorTimeline";
import { SurfaceSignalLab } from "@/components/lab/SurfaceSignalLab";
import { CounterfactualLab } from "@/components/lab/CounterfactualLab";
import { InterestDna } from "@/components/lab/InterestDna";
import { ConfidenceEvolution } from "@/components/lab/ConfidenceEvolution";
import { RecommendationXRay } from "@/components/lab/RecommendationXRay";
import { AntiHypeInspector } from "@/components/lab/AntiHypeInspector";
import { DecisionTrail } from "@/components/lab/DecisionTrail";
import { ExplanationViewer } from "@/components/lab/ExplanationViewer";
import { SignatureFooter } from "@/components/lab/SignatureFooter";
import { SCENARIO_PRESETS } from "@/data/presetScenarios";
import { recommendNextReel } from "@/lib/engine/recommender";

export default function Home() {
  const [activeScenarioKey, setActiveScenarioKey] = useState("trap");

  const activeScenario =
    SCENARIO_PRESETS[activeScenarioKey] || SCENARIO_PRESETS.trap;

  // Run the recommendation engine dynamically on the active scenario
  const result = recommendNextReel(activeScenario.interactions, {
    catalog: activeScenario.catalog,
    currentReelId: activeScenario.currentReelId,
  });

  return (
    <main
      className="min-h-screen bg-[#f7f6f0] text-neutral-950 selection:bg-[#d9381e] selection:text-white lab-grid-pattern"
      aria-label="AI Reel Recommender analysis laboratory"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-12 sm:space-y-16">
        {/* BRAND & SCENARIO LAB HEADER */}
        <LabHeader
          activeScenarioKey={activeScenarioKey}
          onSelectScenario={(key) => setActiveScenarioKey(key)}
          totalSignals={activeScenario.interactions.length}
        />

        {/* FEATURE 1: BEHAVIOR / SESSION TRACE */}
        <BehaviorTimeline
          reels={activeScenario.catalog}
          interactions={activeScenario.interactions}
        />

        {/* FEATURE 2: SURFACE / SIGNAL LAB */}
        <SurfaceSignalLab
          reels={activeScenario.catalog.filter((r) =>
            activeScenario.interactions.some((i) => i.reelId === r.id)
          )}
          profile={result.inferredProfile}
        />

        {/* FEATURE 3: WHAT IF? COUNTERFACTUAL LAB */}
        <CounterfactualLab
          reels={activeScenario.catalog}
          interactions={activeScenario.interactions}
          catalog={activeScenario.catalog}
        />

        {/* FEATURE 4: YOUR INTEREST DNA */}
        <InterestDna profile={result.inferredProfile} />

        {/* FEATURE 5: HOW CERTAIN ARE WE? (CONFIDENCE EVOLUTION) */}
        <ConfidenceEvolution
          interactions={activeScenario.interactions}
          catalog={activeScenario.catalog}
        />

        {/* FEATURE 6 & 7: RECOMMENDATION X-RAY & NEXT BEST OPTION */}
        <RecommendationXRay
          result={result}
          catalog={activeScenario.catalog}
        />

        {/* FEATURE 8: ANTI-HYPE INSPECTOR */}
        <AntiHypeInspector
          candidates={result.rankedCandidates}
          catalog={activeScenario.catalog}
        />

        {/* FEATURE 11: DECISION TRAIL */}
        <DecisionTrail result={result} />

        {/* FEATURE 9: EXPLANATION ENGINE */}
        <ExplanationViewer result={result} />

        {/* FEATURE 12: SIGNATURE EDITORIAL CLOSING */}
        <SignatureFooter />
      </div>
    </main>
  );
}