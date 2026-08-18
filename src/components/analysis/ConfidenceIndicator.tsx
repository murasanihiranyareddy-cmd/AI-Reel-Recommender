"use client";

import React from "react";

interface ConfidenceIndicatorProps {
  confidence: "High" | "Medium" | "Low";
  cumulativeWeight: number;
  totalInteractions: number;
  topDomainConcentration: number;
}

const CONFIDENCE_STYLES = {
  High: {
    bg: "bg-emerald-500/10",
    text: "text-emerald-300",
    border: "border-emerald-500/40",
    barColor: "bg-emerald-500",
    glow: "glow-emerald",
    percent: 94,
    description: "High convergence across multiple substantive signals.",
  },
  Medium: {
    bg: "bg-amber-500/10",
    text: "text-amber-300",
    border: "border-amber-500/40",
    barColor: "bg-amber-500",
    glow: "",
    percent: 65,
    description: "Moderate signal distribution across adjacent categories.",
  },
  Low: {
    bg: "bg-rose-500/10",
    text: "text-rose-300",
    border: "border-rose-500/40",
    barColor: "bg-rose-500",
    glow: "",
    percent: 30,
    description: "Sparse or conflicting interaction sample.",
  },
};

export const ConfidenceIndicator: React.FC<ConfidenceIndicatorProps> = ({
  confidence,
  cumulativeWeight,
  totalInteractions,
  topDomainConcentration,
}) => {
  const conf = CONFIDENCE_STYLES[confidence] || CONFIDENCE_STYLES.Low;

  return (
    <div className={`p-4 sm:p-5 rounded-2xl glass-card border ${conf.border} ${conf.glow} space-y-3`}>
      <div className="flex items-center justify-between">
        <span className="text-xs uppercase tracking-wider font-bold text-slate-400">
          Confidence Rating
        </span>
        <span
          className={`px-3 py-1 rounded-full text-xs font-extrabold uppercase tracking-wide border ${conf.bg} ${conf.text} ${conf.border}`}
        >
          {confidence} CONFIDENCE
        </span>
      </div>

      {/* Progress meter */}
      <div className="space-y-1.5">
        <div className="flex justify-between text-xs text-slate-300">
          <span>Algorithmic Certainty</span>
          <span className={`font-mono font-bold ${conf.text}`}>{conf.percent}%</span>
        </div>
        <div className="w-full h-2 bg-slate-800 rounded-full overflow-hidden">
          <div
            className={`h-full rounded-full transition-all duration-700 ${conf.barColor}`}
            style={{ width: `${conf.percent}%` }}
          />
        </div>
      </div>

      <p className="text-xs text-slate-400 leading-relaxed">{conf.description}</p>

      {/* Breakdown mini-tags */}
      <div className="grid grid-cols-3 gap-2 pt-1 text-[11px] text-center border-t border-slate-800/80">
        <div className="p-1.5 rounded-lg bg-slate-900/60">
          <div className="text-slate-400">Signals</div>
          <div className="font-bold text-white font-mono">{totalInteractions}</div>
        </div>
        <div className="p-1.5 rounded-lg bg-slate-900/60">
          <div className="text-slate-400">Signal Wt</div>
          <div className="font-bold text-indigo-300 font-mono">{cumulativeWeight}</div>
        </div>
        <div className="p-1.5 rounded-lg bg-slate-900/60">
          <div className="text-slate-400">Domain Focus</div>
          <div className="font-bold text-emerald-400 font-mono">
            {Math.round(topDomainConcentration * 100)}%
          </div>
        </div>
      </div>
    </div>
  );
};
