"use client";

import React from "react";

export default function RiskDistribution() {
  return (
    <div className="bg-[#1A2332] border border-[#2A3441] p-5 rounded-[10px] shadow-[0_4px_20px_rgba(0,0,0,0.3)]">
      <h3 className="text-sm font-semibold text-white mb-2">Returns Risk Distribution</h3>
      <span className="text-[10px] text-[#94A3B8] block mb-6">Probability density function of returns showing tail-risk cutoffs</span>

      {/* Styled SVG normal distribution curve */}
      <div className="relative w-full h-[180px] bg-[#111827]/40 rounded border border-[#2A3441]/40 overflow-hidden flex items-end">
        <svg viewBox="0 0 400 160" className="w-full h-[140px] absolute bottom-0 left-0 right-0 z-0">
          {/* Normal distribution bell curve path */}
          {/* Left tail ES region */}
          <path 
            d="M 0 160 L 0 156 Q 30 156 60 145 Q 85 130 100 110 L 100 160 Z" 
            fill="rgba(239, 68, 68, 0.25)" 
          />
          {/* Left tail VaR to threshold */}
          <path 
            d="M 100 110 Q 115 90 130 70 L 130 160 L 100 160 Z" 
            fill="rgba(245, 158, 11, 0.15)" 
          />
          {/* Normal range */}
          <path 
            d="M 130 70 Q 155 35 200 10 Q 245 35 270 70 Q 315 130 400 156 L 400 160 L 130 160 Z" 
            fill="rgba(212, 175, 55, 0.1)" 
          />

          {/* Bell curve line outline */}
          <path 
            d="M 0 156 Q 30 156 60 145 Q 85 130 100 110 Q 115 90 130 70 Q 155 35 200 10 Q 245 35 270 70 Q 315 130 400 156" 
            fill="none" 
            stroke="#D4AF37" 
            strokeWidth="2" 
          />

          {/* VaR Line cutoff */}
          <line x1="120" y1="0" x2="120" y2="160" stroke="#EF4444" strokeWidth="1.5" strokeDasharray="3,3" />
        </svg>

        {/* Floating HTML labels placed absolute */}
        <div className="absolute top-2 left-4 flex flex-col gap-1 z-10 text-left">
          <span className="text-[9px] text-[#EF4444] bg-[#0B0F19] border border-[#EF4444]/30 px-1.5 py-0.5 rounded font-mono font-bold">
            Expected Shortfall Region (&alpha; &le; 0.01)
          </span>
          <span className="text-[9px] text-[#F59E0B] bg-[#0B0F19] border border-[#F59E0B]/30 px-1.5 py-0.5 rounded font-mono font-bold">
            Value at Risk Cutoff (VaR 95%: -2.8%)
          </span>
        </div>

        <div className="absolute right-4 top-2 text-right z-10">
          <span className="text-[9px] text-[#22C55E] bg-[#0B0F19] border border-[#22C55E]/30 px-1.5 py-0.5 rounded font-mono font-bold">
            Normal Variance Range
          </span>
        </div>
      </div>
    </div>
  );
}
