"use client";

import React from "react";
import { LatentInterestProfile } from "@/types/profile";
import { ConfidenceIndicator } from "./ConfidenceIndicator";

interface InterestProfileProps {
  profile: LatentInterestProfile;
}

export const InterestProfile: React.FC<InterestProfileProps> = ({ profile }) => {
  const topDomainConcentration = profile.domainAffinities[profile.topDomain] || 1.0;

  return (
    <section className="space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Interest Detected Box (Spans 2 columns) */}
        <div className="lg:col-span-2 p-6 sm:p-8 rounded-3xl glass-panel border border-indigo-500/30 glow-indigo flex flex-col justify-between space-y-6">
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <span className="px-3 py-1 rounded-full bg-indigo-500/20 text-indigo-300 text-xs font-extrabold uppercase tracking-widest border border-indigo-500/40">
                Cognitive Synthesis Result
              </span>
            </div>

            <div className="text-xs uppercase tracking-wider font-bold text-slate-400">
              Interest Detected
            </div>

            <h3 className="text-2xl sm:text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-white via-indigo-100 to-indigo-300 tracking-tight leading-tight">
              {profile.inferredStudentPersona}
            </h3>

            <p className="text-sm text-slate-300 leading-relaxed pt-1">
              Primary Knowledge Domain:{" "}
              <strong className="text-indigo-300 font-semibold">{profile.topDomain}</strong>
              {" • "}Demonstrated Cognitive Depth:{" "}
              <span className="px-2 py-0.5 rounded bg-slate-800 text-emerald-300 font-mono text-xs font-bold border border-slate-700">
                {profile.demonstratedDifficulty}
              </span>
            </p>
          </div>

          {/* Latent Intent Themes Tags */}
          <div className="space-y-2 pt-2 border-t border-slate-800/80">
            <div className="text-xs text-slate-400 font-semibold uppercase tracking-wider">
              Underlying Cognitive Intent Clusters:
            </div>
            <div className="flex flex-wrap gap-2">
              {profile.latentIntentVectors.map((theme) => (
                <span
                  key={theme}
                  className="px-3 py-1 rounded-lg bg-indigo-950/50 text-indigo-200 text-xs font-mono font-medium border border-indigo-800/50"
                >
                  #{theme.replace(/_/g, "-")}
                </span>
              ))}
            </div>
          </div>

          {/* Anti-Trap / Keyword Suppression Callout */}
          {profile.suppressedSurfaceKeywords.length > 0 && (
            <div className="p-4 rounded-2xl bg-amber-950/20 border border-amber-500/30 text-xs text-amber-200/90 space-y-1.5">
              <div className="flex items-center gap-1.5 font-bold text-amber-300">
                <span>🛡️</span>
                <span>Anti-Keyword-Trap Protection Active</span>
              </div>
              <p className="leading-relaxed">
                Suppressed isolated surface tokens (e.g.{" "}
                <code className="px-1.5 py-0.5 rounded bg-amber-900/40 text-amber-200 font-mono font-bold">
                  {profile.suppressedSurfaceKeywords.slice(0, 3).join(", ")}
                </code>
                ) from dominating recommendations because they occurred in isolation and do not represent the broader career mindset.
              </p>
            </div>
          )}

          {/* Verified Specialization Callout */}
          {profile.specializedTechFocus.length > 0 && (
            <div className="p-4 rounded-2xl bg-emerald-950/20 border border-emerald-500/30 text-xs text-emerald-200/90 space-y-1.5">
              <div className="flex items-center gap-1.5 font-bold text-emerald-300">
                <span>⭐</span>
                <span>Verified Persistent Technical Specialization</span>
              </div>
              <p className="leading-relaxed">
                Detected repeated, high-substance engineering focus in{" "}
                <strong className="text-emerald-300 font-semibold uppercase">
                  {profile.specializedTechFocus.join(", ")}
                </strong>
                . This technical area has been promoted to priority ranking.
              </p>
            </div>
          )}
        </div>

        {/* Confidence Meter Box (1 column) */}
        <div className="flex flex-col justify-between">
          <ConfidenceIndicator
            confidence={profile.confidence}
            cumulativeWeight={profile.cumulativeWeight}
            totalInteractions={profile.totalInteractions}
            topDomainConcentration={topDomainConcentration}
          />
        </div>
      </div>
    </section>
  );
};
