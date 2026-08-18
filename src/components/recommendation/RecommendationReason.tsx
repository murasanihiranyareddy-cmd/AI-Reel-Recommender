"use client";

import React, { useState } from "react";
import { RecommendationResult } from "@/types/recommendation";

interface RecommendationReasonProps {
  result: RecommendationResult;
}

export const RecommendationReason: React.FC<RecommendationReasonProps> = ({ result }) => {
  const { explanation } = result;
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(explanation.formattedText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section className="p-6 sm:p-8 rounded-3xl glass-panel border border-indigo-500/20 space-y-6">
      <div className="space-y-2 border-b border-slate-800 pb-4">
        <span className="text-xs font-extrabold uppercase tracking-widest text-indigo-400">
          Transparent Reasoning
        </span>
        <h3 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
          WHY THIS RECOMMENDATION
        </h3>
      </div>

      {/* Structured Reason Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Card 1: Multi-Reel Pattern Evidence */}
        <div className="p-5 rounded-2xl glass-card border border-slate-700/60 space-y-2.5">
          <div className="flex items-center gap-2 text-xs font-bold text-indigo-300 uppercase tracking-wider">
            <span>🔍</span>
            <span>Evidence from Your Watching History</span>
          </div>
          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
            {explanation.why}
          </p>
        </div>

        {/* Card 2: Pedagogical Connection to Goal */}
        <div className="p-5 rounded-2xl glass-card border border-emerald-500/30 space-y-2.5 bg-emerald-950/10">
          <div className="flex items-center gap-2 text-xs font-bold text-emerald-300 uppercase tracking-wider">
            <span>🎯</span>
            <span>Connection to Inferred Student Goal</span>
          </div>
          <p className="text-xs sm:text-sm text-emerald-100 leading-relaxed">
            {explanation.whyThisRecommendation}
          </p>
        </div>
      </div>

      {/* Required Recommendation Output Code Block */}
      <div className="space-y-3 pt-2">
        <div className="flex items-center justify-between">
          <span className="text-xs uppercase tracking-wider font-semibold text-slate-400">
            Official Structured Agent Output:
          </span>
          <button
            type="button"
            onClick={handleCopy}
            className="px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-mono transition-colors border border-slate-700 cursor-pointer"
          >
            {copied ? "✓ Copied to Clipboard" : "📋 Copy Formatted Text"}
          </button>
        </div>

        <pre className="p-4 rounded-2xl bg-black/60 border border-slate-800 font-mono text-xs text-slate-300 overflow-x-auto whitespace-pre-wrap leading-relaxed">
          {explanation.formattedText}
        </pre>
      </div>
    </section>
  );
};
