"use client";

import React from "react";

interface LabHeaderProps {
  activeScenarioKey: string;
  onSelectScenario: (key: string) => void;
  totalSignals: number;
}

export const SCENARIO_LAB_TABS = [
  { key: "trap", label: "01 / MEME TRAP (DEFAULT)", tag: "Case A" },
  { key: "ai", label: "02 / AI & DEEP LEARNING", tag: "AI/ML" },
  { key: "cloud", label: "03 / CLOUD & DEVOPS", tag: "Infra" },
  { key: "security", label: "04 / CYBERSECURITY", tag: "Security" },
  { key: "java_deep", label: "05 / JAVA DEEP DIVE", tag: "Case B" },
];

export const LabHeader: React.FC<LabHeaderProps> = ({
  activeScenarioKey,
  onSelectScenario,
  totalSignals,
}) => {
  return (
    <header
      className="border-b-2 border-neutral-900 pb-8 space-y-6"
      aria-labelledby="lab-title"
    >
      {/* Top Laboratory Metadata Bar */}
      <div
        className="flex flex-wrap items-center justify-between gap-3 text-[11px] font-mono uppercase tracking-widest text-neutral-600 border-b border-neutral-300 pb-3"
        aria-label="Laboratory session information"
      >
        <div className="flex items-center gap-3">
          <span
            className="inline-block w-2.5 h-2.5 bg-[#d9381e] animate-pulse"
            aria-hidden="true"
          />
          <span className="font-bold text-neutral-900">
            FEED INTELLIGENCE LAB / SESSION 01
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-4 text-neutral-500">
          <span>COORDINATES: [LAT-REC-2026]</span>
          <span aria-label={`Signals ingested: ${totalSignals}`}>
            SIGNALS INGESTED: {totalSignals}
          </span>
          <span className="font-bold text-neutral-900">
            ENGINE: DETERMINISTIC TS
          </span>
        </div>
      </div>

      {/* Main Editorial Hero Typography */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end pt-2">
        <div className="lg:col-span-8 space-y-3">
          <h1
            id="lab-title"
            className="text-4xl sm:text-6xl lg:text-7xl font-black tracking-tighter text-neutral-950 uppercase leading-[0.95]"
          >
            THE ALGORITHM
            <br />
            <span className="text-[#d9381e]">KNOWS YOU</span> TOO WELL
          </h1>

          <p className="pt-2 text-lg sm:text-2xl font-serif italic text-neutral-700">
            &ldquo;You didn&apos;t watch four unrelated Reels. You left a
            pattern.&rdquo;
          </p>
        </div>

        <div className="lg:col-span-4 lg:text-right space-y-2">
          <div
            className="inline-block px-3 py-1 bg-neutral-900 text-neutral-50 text-xs font-mono font-bold tracking-wider uppercase lab-shadow-accent"
            aria-label="Observatory protocol"
          >
            OBSERVATORY PROTOCOL
          </div>

          <p className="text-xs text-neutral-600 font-mono leading-relaxed">
            Deconstructing student feed telemetry into latent domain
            ontologies. Bypassing keyword traps, hype listicles, and
            sensationalism.
          </p>
        </div>
      </div>

      {/* SCENARIO LAB SWITCHER */}
      <section
        className="pt-4"
        aria-labelledby="scenario-lab-title"
      >
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-2">
          <span
            id="scenario-lab-title"
            className="text-xs font-mono font-bold uppercase tracking-wider text-neutral-500"
          >
            [SCENARIO LAB: SELECT BEHAVIORAL DATASET]
          </span>

          <span className="text-[11px] font-mono text-neutral-400">
            Recalculates all engine layers dynamically
          </span>
        </div>

        <div
          className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2"
          role="group"
          aria-labelledby="scenario-lab-title"
        >
          {SCENARIO_LAB_TABS.map((tab) => {
            const isActive = activeScenarioKey === tab.key;

            return (
              <button
                key={tab.key}
                type="button"
                onClick={() => onSelectScenario(tab.key)}
                aria-label={`Select ${tab.label} scenario`}
                aria-pressed={isActive}
                title={`Select ${tab.label}`}
                className={`min-h-[64px] px-3 py-2.5 text-left text-xs font-mono transition-all duration-150 cursor-pointer border focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0284c7] focus-visible:ring-offset-2 ${isActive
                    ? "bg-neutral-900 text-white border-neutral-900 font-bold shadow-[2px_2px_0px_0px_#d9381e]"
                    : "bg-white text-neutral-700 border-neutral-300 hover:border-neutral-900 hover:bg-neutral-50"
                  }`}
              >
                <div className="flex justify-between items-center text-[10px] text-neutral-400 pb-0.5">
                  <span>{tab.tag}</span>

                  {isActive && (
                    <span
                      className="text-[#d9381e]"
                      aria-hidden="true"
                    >
                      ●
                    </span>
                  )}
                </div>

                <div className="truncate font-semibold">
                  {tab.label}
                </div>
              </button>
            );
          })}
        </div>
      </section>
    </header>
  );
};