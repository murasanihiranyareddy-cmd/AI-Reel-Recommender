"use client";

import React, { useState } from "react";
import { RecommendationResult } from "@/types/recommendation";

interface ExplanationViewerProps {
  result: RecommendationResult;
}

export const ExplanationViewer: React.FC<ExplanationViewerProps> = ({ result }) => {
  const [mode, setMode] = useState<"simple" | "technical">("simple");
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(result.explanation.formattedText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section className="p-6 sm:p-8 bg-white border-2 border-neutral-900 shadow-[3px_3px_0px_0px_#121316] space-y-6">
      {/* Header with Mode Toggle */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-neutral-900 pb-3">
        <div className="flex items-center gap-3">
          <span className="font-mono text-xs font-bold text-[#d9381e]">09</span>
          <h2 className="text-xl sm:text-2xl font-black uppercase tracking-tight text-neutral-950">
            EXPLANATION ENGINE
          </h2>
        </div>

        {/* Simple vs Technical Switcher */}
        <div className="flex items-center gap-1 border border-neutral-900 p-0.5 bg-neutral-100 font-mono text-xs">
          <button
            type="button"
            onClick={() => setMode("simple")}
            className={`px-3 py-1 font-bold transition-all cursor-pointer ${
              mode === "simple"
                ? "bg-neutral-900 text-white shadow-sm"
                : "text-neutral-700 hover:text-neutral-950"
            }`}
          >
            SIMPLE
          </button>
          <button
            type="button"
            onClick={() => setMode("technical")}
            className={`px-3 py-1 font-bold transition-all cursor-pointer ${
              mode === "technical"
                ? "bg-neutral-900 text-white shadow-sm"
                : "text-neutral-700 hover:text-neutral-950"
            }`}
          >
            TECHNICAL
          </button>
        </div>
      </div>

      {mode === "simple" ? (
        /* SIMPLE MODE */
        <div className="space-y-4 font-mono text-xs">
          <div className="p-5 bg-[#fcfbf9] border border-neutral-300 space-y-3">
            <div className="text-[10px] text-neutral-500 font-bold uppercase">
              [NATURAL LANGUAGE EXPLANATION]
            </div>
            <p className="text-sm font-serif italic text-neutral-800 leading-relaxed">
              &ldquo;Your interactions across coding memes, lifestyle clips, and setup comparisons point toward a broader intent in Software Engineering and technical interview preparation rather than narrow keyword fascination.&rdquo;
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-4 bg-neutral-50 border border-neutral-200 space-y-1.5">
              <span className="font-bold text-neutral-900 block">Why this was understood:</span>
              <p className="text-neutral-700 leading-relaxed">{result.explanation.why}</p>
            </div>
            <div className="p-4 bg-emerald-50/60 border border-emerald-300 space-y-1.5">
              <span className="font-bold text-emerald-900 block">Why this next reel fits:</span>
              <p className="text-emerald-950 leading-relaxed">{result.explanation.whyThisRecommendation}</p>
            </div>
          </div>
        </div>
      ) : (
        /* TECHNICAL MODE */
        <div className="space-y-4 font-mono text-xs">
          <div className="flex justify-between items-center text-[11px] text-neutral-600">
            <span>OFFICIAL AGENT OUTPUT PROTOCOL</span>
            <button
              type="button"
              onClick={handleCopy}
              className="px-2.5 py-1 bg-neutral-100 hover:bg-neutral-200 border border-neutral-400 font-bold cursor-pointer"
            >
              {copied ? "✓ COPIED" : "📋 COPY SCHEMA"}
            </button>
          </div>

          <pre className="p-5 bg-neutral-950 text-neutral-100 border border-neutral-900 overflow-x-auto whitespace-pre-wrap font-mono text-xs leading-relaxed">
            {result.explanation.formattedText}
          </pre>
        </div>
      )}
    </section>
  );
};
