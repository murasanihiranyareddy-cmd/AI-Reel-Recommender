"use client";

import React, { useState } from "react";
import { LatentInterestProfile } from "@/types/profile";
import { TECH_DOMAINS } from "@/data/ontology";

interface InterestDnaProps {
  profile: LatentInterestProfile;
}

export const InterestDna: React.FC<InterestDnaProps> = ({ profile }) => {
  const [activeDomainKey, setActiveDomainKey] = useState<string>(
    Object.keys(profile.domainAffinities)[0] || "Software Engineering & Developer Career"
  );

  const domainList = Object.values(TECH_DOMAINS);

  return (
    <section className="p-6 sm:p-8 bg-white border-2 border-neutral-900 shadow-[3px_3px_0px_0px_#121316] space-y-6">
      {/* Header */}
      <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-neutral-900 pb-3">
        <div className="flex items-center gap-3">
          <span className="font-mono text-xs font-bold text-[#d9381e]">04</span>
          <h2 className="text-xl sm:text-2xl font-black uppercase tracking-tight text-neutral-950">
            YOUR INTEREST DNA
          </h2>
        </div>
        <span className="text-xs font-mono text-neutral-500">
          [MULTI-DIMENSIONAL ONTOLOGY SPECTRUM]
        </span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
        {/* Left 7 Cols: Custom Branching DNA Spectrum Bar Matrix */}
        <div className="lg:col-span-7 space-y-3">
          <div className="text-xs font-mono font-bold uppercase text-neutral-500 pb-1">
            [KNOWLEDGE DOMAIN DISTRIBUTION]
          </div>

          {domainList.map((dom) => {
            const rawAffinity = profile.domainAffinities[dom.domainName] || 0;
            const percentage = Math.round(rawAffinity * 100);
            const isTop = profile.topDomain === dom.domainName;
            const isSelected = activeDomainKey === dom.domainName;

            return (
              <button
                key={dom.domainName}
                type="button"
                onClick={() => setActiveDomainKey(dom.domainName)}
                className={`w-full p-3 text-left border transition-all duration-150 cursor-pointer ${
                  isSelected
                    ? "bg-neutral-900 text-white border-neutral-900 shadow-[3px_3px_0px_0px_#d9381e]"
                    : "bg-[#fcfbf9] border-neutral-300 hover:border-neutral-800 text-neutral-800"
                }`}
              >
                <div className="flex justify-between items-center text-xs font-mono mb-1.5">
                  <div className="flex items-center gap-2">
                    {isTop && (
                      <span className="px-1.5 py-0.2 bg-[#d9381e] text-white text-[9px] font-bold">
                        TOP AFFINITY
                      </span>
                    )}
                    <span className="font-bold truncate">{dom.domainName}</span>
                  </div>
                  <span className="font-mono font-bold">{percentage}%</span>
                </div>

                {/* Bar Spectrum */}
                <div className="w-full h-2 bg-neutral-200 overflow-hidden">
                  <div
                    className={`h-full transition-all duration-500 ${
                      isTop
                        ? "bg-[#d9381e]"
                        : percentage > 0
                        ? "bg-neutral-700"
                        : "bg-neutral-300"
                    }`}
                    style={{ width: `${Math.max(4, percentage)}%` }}
                  />
                </div>
              </button>
            );
          })}
        </div>

        {/* Right 5 Cols: Selected Domain DNA Node Deep Dive */}
        <div className="lg:col-span-5 p-5 bg-[#f5f4ed] border-2 border-neutral-900 shadow-[2px_2px_0px_0px_#121316] space-y-4 font-mono text-xs">
          <div className="border-b border-neutral-300 pb-2">
            <span className="text-[10px] uppercase font-bold text-neutral-500 block">
              [INSPECTED DOMAIN BRANCH]
            </span>
            <h4 className="text-base font-black text-neutral-950 uppercase pt-0.5">
              {activeDomainKey}
            </h4>
          </div>

          <div className="space-y-2">
            <div className="flex justify-between border-b border-neutral-200 pb-1">
              <span className="text-neutral-500">Calculated Affinity:</span>
              <span className="font-bold text-neutral-950">
                {Math.round((profile.domainAffinities[activeDomainKey] || 0) * 100)}%
              </span>
            </div>

            <div className="flex justify-between border-b border-neutral-200 pb-1">
              <span className="text-neutral-500">Active Subdomains:</span>
              <span className="font-bold text-neutral-950">
                {domainList.find((d) => d.domainName === activeDomainKey)?.subdomains.length || 0} tracks
              </span>
            </div>
          </div>

          {/* Subdomains & Themes Preview */}
          <div className="space-y-1.5 pt-1">
            <span className="text-neutral-500 font-bold uppercase text-[10px]">
              Subdiscipline Ontology Nodes:
            </span>
            <div className="flex flex-wrap gap-1">
              {domainList
                .find((d) => d.domainName === activeDomainKey)
                ?.subdomains.map((sub) => (
                  <span key={sub} className="px-2 py-0.5 bg-white border border-neutral-300 text-[10px] text-neutral-800">
                    {sub}
                  </span>
                ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
