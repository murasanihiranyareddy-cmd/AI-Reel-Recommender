"use client";

import React, { useState } from "react";
import { Reel } from "@/types/reel";
import { LatentInterestProfile } from "@/types/profile";

interface SurfaceSignalLabProps {
  reels: Reel[];
  profile: LatentInterestProfile;
}

export const SurfaceSignalLab: React.FC<SurfaceSignalLabProps> = ({ reels, profile }) => {
  // Collect all unique surface keywords across the interacted reels
  const allKeywords = Array.from(
    new Set(reels.flatMap((r) => r.semanticProfile.surfaceKeywords.map((k) => k.toLowerCase())))
  ).slice(0, 10);

  const [selectedKeyword, setSelectedKeyword] = useState<string>(
    profile.suppressedSurfaceKeywords[0] || allKeywords[0] || "java"
  );

  // Find occurrences of selected keyword
  const sourceReels = reels.filter((r) =>
    r.semanticProfile.surfaceKeywords.some((k) => k.toLowerCase() === selectedKeyword.toLowerCase())
  );

  const isSuppressed = profile.suppressedSurfaceKeywords.some(
    (k) => k.toLowerCase() === selectedKeyword.toLowerCase()
  );

  const isSpecialized = profile.specializedTechFocus.some(
    (k) => k.toLowerCase() === selectedKeyword.toLowerCase()
  );

  return (
    <section className="space-y-6">
      {/* Section Header */}
      <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-neutral-900 pb-2">
        <div className="flex items-center gap-3">
          <span className="font-mono text-xs font-bold text-[#d9381e]">02</span>
          <h2 className="text-xl sm:text-2xl font-black uppercase tracking-tight text-neutral-950">
            SURFACE / SIGNAL LAB
          </h2>
        </div>
        <span className="text-xs font-mono text-neutral-500">
          [LEXICAL ARTIFACTS VS LATENT INTENT ABSTRACTION]
        </span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left 8 Cols: Three-Tier Abstraction Stream */}
        <div className="lg:col-span-8 p-6 bg-white border-2 border-neutral-900 shadow-[3px_3px_0px_0px_#121316] space-y-6">
          {/* Level 1: Surface Keywords */}
          <div className="space-y-2">
            <div className="flex justify-between items-center text-xs font-mono">
              <span className="font-bold text-neutral-900 uppercase tracking-wider">
                1. SURFACE LAYER (RAW WORDS IN VIDEO)
              </span>
              <span className="text-neutral-500">Click to inspect filtering status</span>
            </div>

            <div className="flex flex-wrap gap-2">
              {allKeywords.map((kw) => {
                const isSelected = selectedKeyword.toLowerCase() === kw.toLowerCase();
                const suppressed = profile.suppressedSurfaceKeywords.some(
                  (k) => k.toLowerCase() === kw.toLowerCase()
                );
                const specialized = profile.specializedTechFocus.some(
                  (k) => k.toLowerCase() === kw.toLowerCase()
                );

                return (
                  <button
                    key={kw}
                    type="button"
                    onClick={() => setSelectedKeyword(kw)}
                    className={`px-3 py-1.5 text-xs font-mono uppercase font-bold transition-all duration-150 cursor-pointer border ${
                      isSelected
                        ? "bg-neutral-900 text-white border-neutral-900 shadow-[2px_2px_0px_0px_#d9381e]"
                        : specialized
                        ? "bg-emerald-50 text-emerald-800 border-emerald-400 hover:bg-emerald-100"
                        : suppressed
                        ? "bg-amber-50 text-amber-900 border-amber-300 hover:bg-amber-100"
                        : "bg-[#fcfbf9] text-neutral-700 border-neutral-300 hover:border-neutral-800 hover:bg-white"
                    }`}
                  >
                    &ldquo;{kw}&rdquo; {suppressed ? "⚠️" : specialized ? "⭐" : ""}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Transition Divider */}
          <div className="flex items-center gap-3 text-xs font-mono text-neutral-400">
            <div className="h-px bg-neutral-300 flex-1" />
            <span>↓ ONTOLOGICAL CONVERGENCE FILTER</span>
            <div className="h-px bg-neutral-300 flex-1" />
          </div>

          {/* Level 2: Latent Signal Themes */}
          <div className="space-y-2">
            <span className="font-mono text-xs font-bold text-neutral-900 uppercase tracking-wider block">
              2. SIGNAL LAYER (EXTRACTED LATENT THEMES)
            </span>
            <div className="flex flex-wrap gap-2">
              {profile.latentIntentVectors.map((theme) => (
                <span
                  key={theme}
                  className="px-3 py-1 bg-neutral-100 border border-neutral-800 text-neutral-900 text-xs font-mono font-bold"
                >
                  #{theme.toUpperCase()}
                </span>
              ))}
            </div>
          </div>

          {/* Transition Divider */}
          <div className="flex items-center gap-3 text-xs font-mono text-neutral-400">
            <div className="h-px bg-neutral-300 flex-1" />
            <span>↓ DOMAIN SYNTHESIS RESULT</span>
            <div className="h-px bg-neutral-300 flex-1" />
          </div>

          {/* Level 3: Latent Interest Outcome */}
          <div className="p-4 bg-neutral-950 text-white border border-neutral-900 space-y-1">
            <div className="text-[10px] font-mono text-[#d9381e] font-bold uppercase tracking-widest">
              3. INFERRED LATENT INTEREST PROFILE
            </div>
            <div className="text-xl sm:text-2xl font-black uppercase tracking-tight text-neutral-50">
              {profile.inferredStudentPersona}
            </div>
            <div className="text-xs font-mono text-neutral-400 pt-1">
              Top Domain Affinity: <strong className="text-emerald-400">{profile.topDomain}</strong> (
              {Math.round((profile.domainAffinities[profile.topDomain] || 1.0) * 100)}% Concentration)
            </div>
          </div>
        </div>

        {/* Right 4 Cols: Keyword Inspection Detail Card */}
        <div className="lg:col-span-4 p-5 bg-[#fcfbf9] border-2 border-neutral-900 shadow-[3px_3px_0px_0px_#121316] space-y-4 flex flex-col justify-between">
          <div className="space-y-3">
            <div className="flex justify-between items-center border-b border-neutral-200 pb-2">
              <span className="text-[10px] font-mono font-bold uppercase text-neutral-500">
                [KEYWORD ARTIFACT INSPECTOR]
              </span>
              <span
                className={`text-[10px] font-mono font-extrabold px-2 py-0.5 border uppercase ${
                  isSpecialized
                    ? "bg-emerald-100 text-emerald-800 border-emerald-600"
                    : isSuppressed
                    ? "bg-amber-100 text-amber-800 border-amber-500"
                    : "bg-neutral-200 text-neutral-800 border-neutral-400"
                }`}
              >
                {isSpecialized
                  ? "STATUS: ELEVATED SPECIALIZATION"
                  : isSuppressed
                  ? "STATUS: SUPPRESSED BY ENGINE"
                  : "STATUS: ACTIVE MAPPING"}
              </span>
            </div>

            <div className="space-y-1">
              <h4 className="text-2xl font-black uppercase tracking-tight text-neutral-900">
                &ldquo;{selectedKeyword}&rdquo;
              </h4>
              <p className="text-xs font-mono text-neutral-600">
                Appears in:{" "}
                <strong className="text-neutral-950">
                  {sourceReels.length} / {reels.length} interactions
                </strong>
              </p>
            </div>

            {/* Algorithmic Reason */}
            <div className="p-3 bg-white border border-neutral-300 text-xs font-mono space-y-1.5 leading-relaxed">
              <span className="font-bold text-neutral-900 block">Algorithmic Assessment:</span>
              <p className="text-neutral-700">
                {isSpecialized
                  ? `Appeared in multiple high-substance interactions (${sourceReels.length}/${reels.length}). Recognized as genuine technical depth and granted ranking priority.`
                  : isSuppressed
                  ? `Isolated single-instance token (${sourceReels.length}/${reels.length} reels). Suppressed to prevent recommending another single-language reel instead of broader career preparation.`
                  : `Integrated as a secondary descriptor within the broader ${profile.topDomain} knowledge graph.`}
              </p>
            </div>

            {/* Origin Reels */}
            <div className="space-y-1 text-xs font-mono text-neutral-600">
              <span className="font-bold text-neutral-900">Source Interaction(s):</span>
              {sourceReels.map((r) => (
                <div key={r.id} className="p-1.5 bg-white border border-neutral-200 text-[11px] truncate">
                  • {r.title} ({r.category})
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
