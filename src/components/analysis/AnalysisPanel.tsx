"use client";

import React, { useEffect, useState } from "react";

interface AnalysisPanelProps {
  isAnalyzing: boolean;
  onComplete: () => void;
}

const ANALYSIS_STEPS = [
  { id: 1, text: "Reading interaction patterns (4 signals, 180s dwell time)", icon: "📊" },
  { id: 2, text: "Understanding content context & technological taxonomy", icon: "🧠" },
  { id: 3, text: "Finding common latent themes & suppressing isolated keywords", icon: "🔍" },
  { id: 4, text: "Filtering shallow buzzwords & clickbait hype content", icon: "🛡️" },
];

export const AnalysisPanel: React.FC<AnalysisPanelProps> = ({ isAnalyzing, onComplete }) => {
  const [currentStep, setCurrentStep] = useState(0);

  useEffect(() => {
    if (!isAnalyzing) {
      return;
    }

    const timer1 = setTimeout(() => setCurrentStep(1), 300);
    const timer2 = setTimeout(() => setCurrentStep(2), 700);
    const timer3 = setTimeout(() => setCurrentStep(3), 1100);
    const timer4 = setTimeout(() => setCurrentStep(4), 1500);
    const timer5 = setTimeout(() => {
      onComplete();
    }, 1800);

    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
      clearTimeout(timer3);
      clearTimeout(timer4);
      clearTimeout(timer5);
    };
  }, [isAnalyzing, onComplete]);

  if (!isAnalyzing) return null;

  return (
    <div className="w-full max-w-3xl mx-auto my-6 p-6 rounded-2xl glass-panel border border-indigo-500/30 glow-indigo space-y-5 animate-in fade-in zoom-in-95 duration-300">
      <div className="flex items-center justify-between border-b border-slate-800 pb-3">
        <div className="flex items-center gap-2.5">
          <div className="w-3 h-3 rounded-full bg-indigo-500 animate-ping" />
          <span className="text-sm font-bold tracking-wider uppercase text-indigo-300">
            Semantic Intelligence Engine Active
          </span>
        </div>
        <span className="text-xs text-slate-400 font-mono">
          Step {Math.min(4, Math.max(1, currentStep))}/4
        </span>
      </div>

      <div className="space-y-3">
        {ANALYSIS_STEPS.map((step, idx) => {
          const isDone = currentStep > idx;
          const isCurrent = currentStep === idx + 1;

          return (
            <div
              key={step.id}
              className={`flex items-center justify-between p-3 rounded-xl transition-all duration-300 ${
                isDone
                  ? "bg-slate-900/80 text-emerald-300 border border-emerald-500/30"
                  : isCurrent
                  ? "bg-indigo-950/40 text-indigo-200 border border-indigo-500/50 scale-[1.01]"
                  : "bg-slate-950/40 text-slate-400 border border-slate-800/40 opacity-40"
              }`}
            >
              <div className="flex items-center gap-3">
                <span className="text-base">{step.icon}</span>
                <span className="text-xs sm:text-sm font-medium">{step.text}</span>
              </div>

              <div>
                {isDone ? (
                  <span className="text-xs font-bold px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 border border-emerald-500/40">
                    DONE ✓
                  </span>
                ) : isCurrent ? (
                  <span className="text-xs font-bold px-2 py-0.5 rounded bg-indigo-500/20 text-indigo-300 border border-indigo-500/40 animate-pulse">
                    PROCESSING...
                  </span>
                ) : (
                  <span className="text-xs text-slate-400 font-mono">QUEUED</span>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
