"use client";

import React from "react";

export const SignatureFooter: React.FC = () => {
  return (
    <footer className="border-t-2 border-neutral-900 pt-12 pb-16 space-y-8 text-center sm:text-left">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-8 space-y-4">
          <h2 className="text-3xl sm:text-5xl lg:text-6xl font-black uppercase tracking-tighter text-neutral-950 leading-[0.95]">
            WE DON&apos;T OPTIMIZE<br />
            FOR MORE SCROLLING.<br />
            <span className="text-[#d9381e]">WE OPTIMIZE</span><br />
            FOR BETTER SCROLLING.
          </h2>
          <p className="text-base sm:text-xl font-serif italic text-neutral-700 max-w-2xl">
            &ldquo;Your feed already knows what keeps you watching. We help it discover what is worth watching.&rdquo;
          </p>
        </div>

        <div className="lg:col-span-4 lg:text-right space-y-3 font-mono text-xs text-neutral-600">
          <div className="inline-block p-3 bg-white border-2 border-neutral-900 shadow-[3px_3px_0px_0px_#121316] text-left space-y-1">
            <div className="font-bold text-neutral-950 uppercase text-[11px]">
              [FEED INTELLIGENCE LAB SPEC]
            </div>
            <div>STATUS: DETERMINISTIC PROTOTYPE</div>
            <div>ALGORITHM: CROSS-SIGNAL ONTOLOGY</div>
            <div>HACKATHON BUILD: 2026.08</div>
          </div>
        </div>
      </div>

      <div className="border-t border-neutral-300 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs font-mono text-neutral-500">
        <div>THE ALGORITHM KNOWS YOU TOO WELL • PROTOTYPE OBSERVATORY</div>
        <div>NO EXTERNAL LLM APIS • 100% CLIENT-SIDE IN-MEMORY ENGINE</div>
      </div>
    </footer>
  );
};
