"use client";

import React from "react";

interface HeaderProps {
  activeScenarioKey: string;
  onSelectScenario: (key: string) => void;
  isAnalyzing: boolean;
}

export const PRESET_SCENARIOS = [
  {
    key: "trap",
    label: "Case A: The Meme Trap (Default)",
    description: "Java Meme + SWE Lifestyle + Interview Joke + Laptop -> Broad SWE Career",
  },
  {
    key: "ai",
    label: "Scenario 1: AI / Deep Learning",
    description: "AI Fundamentals + ML Beginner + Neural Nets + Research -> Transformers",
  },
  {
    key: "cloud",
    label: "Scenario 2: Cloud / DevOps",
    description: "AWS + Docker Meme + K8s + SRE Lifestyle -> Terraform & K8s",
  },
  {
    key: "security",
    label: "Scenario 3: Cybersecurity",
    description: "Ethical Hacking + SOC Career + TLS Handshake + CTF -> Memory Safety",
  },
  {
    key: "java_deep",
    label: "Scenario 4: Genuine Java Focus",
    description: "Collections + Streams + Concurrency + Memory -> Java Backend Architecture",
  },
];

export const Header: React.FC<HeaderProps> = ({
  activeScenarioKey,
  onSelectScenario,
  isAnalyzing,
}) => {
  return (
    <header className="relative w-full text-center space-y-6 pt-6 pb-4">
      {/* Background ambient light */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-48 bg-indigo-600/15 blur-3xl rounded-full pointer-events-none -z-10 animate-pulse-glow" />

      {/* Top Badge */}
      <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full glass-panel border border-indigo-500/30 text-indigo-300 text-xs font-semibold tracking-wider uppercase shadow-sm">
        <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
        Semantic Recommendation Agent
      </div>

      {/* Main Title */}
      <div className="space-y-3">
        <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-slate-100 via-indigo-200 to-indigo-400">
          THE ALGORITHM KNOWS YOU TOO WELL
        </h1>
        <p className="text-lg sm:text-xl font-medium text-slate-300 max-w-2xl mx-auto">
          &ldquo;Your scrolling already tells us what you care about.&rdquo;
        </p>
      </div>

      {/* Subtitle / Value proposition */}
      <p className="text-sm text-slate-400 max-w-2xl mx-auto leading-relaxed">
        Inferring students&apos; authentic technology and career interests from multi-reel interaction telemetry — bypassing shallow keyword traps and filtering sensationalist hype.
      </p>

      {/* Scenario Selector */}
      <div className="pt-2">
        <div className="text-xs uppercase tracking-wider font-semibold text-slate-400 mb-2.5">
          Select Behavioral Dataset Scenario:
        </div>
        <div className="flex flex-wrap justify-center gap-2 max-w-4xl mx-auto">
          {PRESET_SCENARIOS.map((sc) => {
            const isActive = activeScenarioKey === sc.key;
            return (
              <button
                key={sc.key}
                type="button"
                disabled={isAnalyzing}
                onClick={() => onSelectScenario(sc.key)}
                className={`px-3.5 py-2 rounded-xl text-xs font-medium transition-all duration-200 cursor-pointer ${
                  isActive
                    ? "bg-indigo-600/90 text-white font-semibold shadow-lg shadow-indigo-600/30 border border-indigo-400/50 scale-[1.02]"
                    : "glass-card text-slate-300 hover:text-white hover:bg-slate-800/80 border border-slate-700/50"
                } disabled:opacity-50 disabled:cursor-not-allowed`}
              >
                {sc.label}
              </button>
            );
          })}
        </div>
      </div>
    </header>
  );
};
