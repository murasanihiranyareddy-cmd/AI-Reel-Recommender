"use client";

import React from "react";

interface AnalyzeButtonProps {
  onClick: () => void;
  isAnalyzing: boolean;
  hasAnalyzed: boolean;
}

export const AnalyzeButton: React.FC<AnalyzeButtonProps> = ({
  onClick,
  isAnalyzing,
  hasAnalyzed,
}) => {
  return (
    <div className="flex flex-col items-center justify-center py-6 space-y-3">
      <button
        type="button"
        onClick={onClick}
        disabled={isAnalyzing}
        className={`relative group px-8 sm:px-12 py-4 sm:py-5 rounded-2xl font-bold text-base sm:text-lg text-white transition-all duration-300 transform active:scale-95 cursor-pointer shadow-2xl ${
          isAnalyzing
            ? "bg-slate-800 border border-slate-700 cursor-wait opacity-80"
            : "bg-gradient-to-r from-indigo-600 via-purple-600 to-indigo-600 hover:from-indigo-500 hover:via-purple-500 hover:to-indigo-500 border border-indigo-400/40 hover:shadow-indigo-500/40 glow-indigo hover:scale-105"
        }`}
      >
        {/* Shimmer effect overlay */}
        {!isAnalyzing && (
          <div className="absolute inset-0 rounded-2xl overflow-hidden pointer-events-none">
            <div className="w-full h-full animate-shimmer" />
          </div>
        )}

        <div className="relative flex items-center justify-center gap-3">
          {isAnalyzing ? (
            <>
              <svg
                className="animate-spin -ml-1 mr-2 h-5 w-5 text-white"
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
              >
                <circle
                  className="opacity-25"
                  cx="12"
                  cy="12"
                  r="10"
                  stroke="currentColor"
                  strokeWidth="4"
                />
                <path
                  className="opacity-75"
                  fill="currentColor"
                  d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                />
              </svg>
              <span>Synthesizing Multi-Reel Telemetry...</span>
            </>
          ) : (
            <>
              <span className="text-xl sm:text-2xl">⚡</span>
              <span>{hasAnalyzed ? "Re-Analyze Interaction Signals" : "Analyze My Interests"}</span>
              <span className="text-xl sm:text-2xl">🧠</span>
            </>
          )}
        </div>
      </button>

      <p className="text-xs text-slate-400 flex items-center gap-1.5">
        <span className="w-1.5 h-1.5 rounded-full bg-indigo-400" />
        Pure in-memory semantic ontology inference • 0-second external API latency
      </p>
    </div>
  );
};
