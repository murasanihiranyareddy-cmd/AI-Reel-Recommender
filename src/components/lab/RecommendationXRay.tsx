"use client";

import React, { useState } from "react";
import { RecommendationResult } from "@/types/recommendation";
import { Reel } from "@/types/reel";

interface RecommendationXRayProps {
  result: RecommendationResult;
  catalog: Reel[];
}

export const RecommendationXRay: React.FC<RecommendationXRayProps> = ({
  result,
  catalog,
}) => {
  const reelMap = new Map<string, Reel>(
    catalog.map((reel) => [reel.id, reel])
  );

  // Eligible non-disqualified candidates
  const eligibleCandidates = result.rankedCandidates.filter(
    (candidate) => !candidate.isDisqualified
  );

  // Selected candidate index
  const [selectedRankIdx, setSelectedRankIdx] = useState<number>(0);
  const [showInspection, setShowInspection] = useState<boolean>(false);

  const activeCandidateScore =
    eligibleCandidates[selectedRankIdx] || eligibleCandidates[0];

  const activeReel = activeCandidateScore
    ? reelMap.get(activeCandidateScore.reelId) || result.recommendedReel
    : result.recommendedReel;

  const isTopRank = selectedRankIdx === 0;

  if (!activeReel) {
    return (
      <section
        className="p-6 sm:p-8 bg-white border-2 border-neutral-900 shadow-[4px_4px_0px_0px_#121316]"
        aria-labelledby="recommendation-xray-title"
      >
        <h2
          id="recommendation-xray-title"
          className="text-xl sm:text-2xl font-black uppercase tracking-tight"
        >
          RECOMMENDATION X-RAY
        </h2>

        <p className="mt-4 text-sm font-mono text-neutral-600">
          No eligible recommendation candidate is currently available.
        </p>
      </section>
    );
  }

  return (
    <section
      className="p-6 sm:p-8 bg-white border-2 border-neutral-900 shadow-[4px_4px_0px_0px_#121316] space-y-6"
      aria-labelledby="recommendation-xray-title"
    >
      {/* Header */}
      <div className="flex flex-wrap items-baseline justify-between gap-3 border-b border-neutral-900 pb-3">
        <div className="flex items-center gap-3">
          <span
            className="font-mono text-xs font-bold text-[#d9381e]"
            aria-hidden="true"
          >
            06
          </span>

          <h2
            id="recommendation-xray-title"
            className="text-xl sm:text-2xl font-black uppercase tracking-tight text-neutral-950"
          >
            RECOMMENDATION X-RAY
          </h2>
        </div>

        {/* Rank Switcher */}
        {eligibleCandidates.length > 1 && (
          <div
            className="flex items-center gap-1 font-mono text-xs"
            aria-label="Recommendation ranking controls"
          >
            <button
              type="button"
              disabled={selectedRankIdx === 0}
              onClick={() =>
                setSelectedRankIdx((previous) =>
                  Math.max(0, previous - 1)
                )
              }
              aria-label="Show previous ranked recommendation"
              className="px-2 py-1 bg-neutral-100 hover:bg-neutral-200 border border-neutral-400 disabled:opacity-30 disabled:cursor-not-allowed cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0284c7] focus-visible:ring-offset-2"
            >
              ← Prev Rank
            </button>

            <span
              className="px-2 py-1 bg-neutral-900 text-white font-bold"
              aria-live="polite"
            >
              RANK #{selectedRankIdx + 1} OF {eligibleCandidates.length}
            </span>

            <button
              type="button"
              disabled={
                selectedRankIdx >= eligibleCandidates.length - 1
              }
              onClick={() =>
                setSelectedRankIdx((previous) =>
                  Math.min(
                    eligibleCandidates.length - 1,
                    previous + 1
                  )
                )
              }
              aria-label="Show next best ranked recommendation"
              className="px-2 py-1 bg-neutral-100 hover:bg-neutral-200 border border-neutral-400 disabled:opacity-30 disabled:cursor-not-allowed cursor-pointer font-bold text-[#d9381e] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0284c7] focus-visible:ring-offset-2"
            >
              Show Next Best →
            </button>
          </div>
        )}
      </div>

      {/* Main Recommendation */}
      <article
        aria-labelledby="active-recommendation-title"
        className="space-y-3"
      >
        <div className="flex flex-wrap items-center gap-2">
          <span
            className={`px-2.5 py-0.5 text-xs font-mono font-bold uppercase border ${isTopRank
                ? "bg-emerald-50 text-emerald-800 border-emerald-600 shadow-[2px_2px_0px_0px_#15803d]"
                : "bg-neutral-100 text-neutral-800 border-neutral-500"
              }`}
          >
            {isTopRank
              ? "★ OPTIMAL CANDIDATE (#1)"
              : `NEXT BEST OPTION (#${selectedRankIdx + 1})`}
          </span>

          <span className="px-2 py-0.5 bg-neutral-100 border border-neutral-400 font-mono text-xs font-bold text-neutral-800 uppercase">
            CATEGORY: {activeReel.category}
          </span>

          <span className="px-2 py-0.5 bg-neutral-100 border border-neutral-400 font-mono text-xs text-neutral-700 uppercase">
            DIFFICULTY: {activeReel.semanticProfile.difficulty}
          </span>
        </div>

        <h3
          id="active-recommendation-title"
          className="text-2xl sm:text-4xl font-black text-neutral-950 uppercase tracking-tight leading-tight"
        >
          {activeReel.title}
        </h3>

        <div className="text-xs font-mono text-neutral-600 flex flex-wrap gap-x-3 gap-y-1">
          <span>
            Creator: <strong>@{activeReel.creator}</strong>
          </span>

          <span aria-hidden="true">•</span>

          <span>
            Duration: <strong>{activeReel.durationSeconds}s</strong>
          </span>

          <span aria-hidden="true">•</span>

          <span>
            Domain:{" "}
            <strong>{activeReel.semanticProfile.primaryDomain}</strong>
          </span>
        </div>

        <p className="text-xs sm:text-sm font-serif italic text-neutral-700 leading-relaxed max-w-3xl pt-1">
          &ldquo;{activeReel.contentSummary}&rdquo;
        </p>
      </article>

      {/* Multi-Factor Score Breakdown */}
      {activeCandidateScore && (
        <section
          className="p-5 bg-[#fcfbf9] border-2 border-neutral-900 space-y-3 font-mono text-xs"
          aria-labelledby="score-vector-title"
        >
          <div className="flex flex-wrap justify-between items-center gap-2 border-b border-neutral-300 pb-2">
            <span
              id="score-vector-title"
              className="font-bold uppercase text-neutral-800"
            >
              [DETERMINISTIC MULTI-FACTOR SCORE VECTOR]
            </span>

            <span className="text-base font-black text-neutral-950">
              FINAL SCORE:{" "}
              <span className="text-[#d9381e]">
                {activeCandidateScore.finalScore.toFixed(3)}
              </span>
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 pt-1">
            {/* Semantic Match */}
            <div
              className="p-2.5 bg-white border border-neutral-300 space-y-1"
              aria-label={`Semantic match ${(
                activeCandidateScore.semanticScore * 100
              ).toFixed(0)} percent`}
            >
              <div className="text-[10px] text-neutral-500 font-bold uppercase">
                Semantic Match
              </div>

              <div className="text-sm font-bold text-neutral-900">
                {(activeCandidateScore.semanticScore * 100).toFixed(0)}%
              </div>

              <div
                className="w-full h-1.5 bg-neutral-200"
                role="progressbar"
                aria-valuenow={Math.round(
                  activeCandidateScore.semanticScore * 100
                )}
                aria-valuemin={0}
                aria-valuemax={100}
                aria-label="Semantic match score"
              >
                <div
                  className="h-full bg-neutral-900"
                  style={{
                    width: `${Math.round(
                      activeCandidateScore.semanticScore * 100
                    )}%`,
                  }}
                />
              </div>
            </div>

            {/* Difficulty Fit */}
            <div
              className="p-2.5 bg-white border border-neutral-300 space-y-1"
              aria-label={`Difficulty fit ${(
                activeCandidateScore.difficultyScore * 100
              ).toFixed(0)} percent`}
            >
              <div className="text-[10px] text-neutral-500 font-bold uppercase">
                Difficulty Fit
              </div>

              <div className="text-sm font-bold text-neutral-900">
                {(activeCandidateScore.difficultyScore * 100).toFixed(0)}%
              </div>

              <div
                className="w-full h-1.5 bg-neutral-200"
                role="progressbar"
                aria-valuenow={Math.round(
                  activeCandidateScore.difficultyScore * 100
                )}
                aria-valuemin={0}
                aria-valuemax={100}
                aria-label="Difficulty fit score"
              >
                <div
                  className="h-full bg-neutral-900"
                  style={{
                    width: `${Math.round(
                      activeCandidateScore.difficultyScore * 100
                    )}%`,
                  }}
                />
              </div>
            </div>

            {/* Educational Substance */}
            <div
              className="p-2.5 bg-white border border-neutral-300 space-y-1"
              aria-label={`Educational substance ${(
                activeCandidateScore.substanceScore * 100
              ).toFixed(0)} percent`}
            >
              <div className="text-[10px] text-neutral-500 font-bold uppercase">
                Substance Score
              </div>

              <div className="text-sm font-bold text-emerald-800">
                {(activeCandidateScore.substanceScore * 100).toFixed(0)}%
              </div>

              <div
                className="w-full h-1.5 bg-neutral-200"
                role="progressbar"
                aria-valuenow={Math.round(
                  activeCandidateScore.substanceScore * 100
                )}
                aria-valuemin={0}
                aria-valuemax={100}
                aria-label="Educational substance score"
              >
                <div
                  className="h-full bg-emerald-600"
                  style={{
                    width: `${Math.round(
                      activeCandidateScore.substanceScore * 100
                    )}%`,
                  }}
                />
              </div>
            </div>

            {/* Hype Penalty */}
            <div className="p-2.5 bg-white border border-neutral-300 space-y-1">
              <div className="text-[10px] text-neutral-500 font-bold uppercase">
                Hype Penalty
              </div>

              <div className="text-sm font-bold text-neutral-700">
                -{activeCandidateScore.hypePenalty.toFixed(2)}
              </div>

              <div className="text-[10px] text-neutral-400">
                Minimal Sensationalism
              </div>
            </div>

            {/* Redundancy Penalty */}
            <div className="p-2.5 bg-white border border-neutral-300 space-y-1">
              <div className="text-[10px] text-neutral-500 font-bold uppercase">
                Redundancy Penalty
              </div>

              <div className="text-sm font-bold text-neutral-700">
                -{activeCandidateScore.redundancyPenalty.toFixed(2)}
              </div>

              <div className="text-[10px] text-neutral-400">
                {activeCandidateScore.redundancyPenalty > 0
                  ? "Isolated Token Flagged"
                  : "Zero Narrow Loop"}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Expandable Candidate Comparison */}
      <div className="border-t border-neutral-300 pt-4">
        <button
          type="button"
          onClick={() => setShowInspection((previous) => !previous)}
          aria-expanded={showInspection}
          aria-controls="candidate-comparison"
          className="text-xs font-mono font-bold text-neutral-900 hover:text-[#d9381e] cursor-pointer flex items-center gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0284c7] focus-visible:ring-offset-2"
        >
          <span aria-hidden="true">
            {showInspection ? "▲" : "▼"}
          </span>

          <span>
            {showInspection
              ? "Hide Full Decision Leaderboard"
              : "Inspect Full Candidate Comparison Leaderboard"}
          </span>
        </button>

        {showInspection && (
          <div
            id="candidate-comparison"
            className="mt-4 overflow-x-auto border border-neutral-900"
          >
            <table className="w-full text-left font-mono text-xs border-collapse">
              <caption className="sr-only">
                Candidate recommendation comparison leaderboard showing
                ranking, semantic score, substance score, hype penalty,
                final score, and engine status.
              </caption>

              <thead>
                <tr className="bg-neutral-900 text-white">
                  <th scope="col" className="p-2.5 border-r border-neutral-700">
                    Rank
                  </th>

                  <th scope="col" className="p-2.5 border-r border-neutral-700">
                    Title
                  </th>

                  <th scope="col" className="p-2.5 border-r border-neutral-700">
                    Cat
                  </th>

                  <th scope="col" className="p-2.5 border-r border-neutral-700">
                    Semantic
                  </th>

                  <th scope="col" className="p-2.5 border-r border-neutral-700">
                    Substance
                  </th>

                  <th scope="col" className="p-2.5 border-r border-neutral-700">
                    HypePen
                  </th>

                  <th scope="col" className="p-2.5 border-r border-neutral-700">
                    Final
                  </th>

                  <th scope="col" className="p-2.5">
                    Engine Status
                  </th>
                </tr>
              </thead>

              <tbody>
                {result.rankedCandidates.map((candidate, idx) => {
                  const isActive = candidate.reelId === activeReel.id;

                  return (
                    <tr
                      key={candidate.reelId}
                      className={`border-t border-neutral-300 ${isActive
                          ? "bg-amber-50 font-bold"
                          : candidate.isDisqualified
                            ? "bg-rose-50 text-rose-900 opacity-60"
                            : "bg-white hover:bg-neutral-50"
                        }`}
                      aria-current={isActive ? "true" : undefined}
                    >
                      <td className="p-2.5 border-r border-neutral-200 font-bold">
                        #{idx + 1}
                      </td>

                      <td
                        className="p-2.5 border-r border-neutral-200 max-w-xs truncate"
                        title={candidate.title}
                      >
                        {candidate.title}
                      </td>

                      <td className="p-2.5 border-r border-neutral-200">
                        {candidate.category}
                      </td>

                      <td className="p-2.5 border-r border-neutral-200">
                        {candidate.semanticScore.toFixed(2)}
                      </td>

                      <td className="p-2.5 border-r border-neutral-200">
                        {candidate.substanceScore.toFixed(2)}
                      </td>

                      <td className="p-2.5 border-r border-neutral-200">
                        -{candidate.hypePenalty.toFixed(2)}
                      </td>

                      <td className="p-2.5 border-r border-neutral-200 font-bold text-[#d9381e]">
                        {candidate.finalScore.toFixed(2)}
                      </td>

                      <td className="p-2.5">
                        {candidate.isDisqualified ? (
                          <span className="text-[10px] text-rose-800 uppercase font-bold">
                            DISQUALIFIED (
                            {candidate.disqualificationReason
                              ?.split(".")[0] || "Quality Guard"}
                            )
                          </span>
                        ) : (
                          <span className="text-[10px] text-emerald-800 uppercase font-bold">
                            ELIGIBLE
                          </span>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </section>
  );
};