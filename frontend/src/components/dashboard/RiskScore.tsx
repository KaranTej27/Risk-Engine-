"use client";

import React from "react";

export default function RiskScore() {
  const score = 62;

  // Compute SVG circle properties for a partial gauge
  const radius = 50;
  const circumference = 2 * Math.PI * radius;
  // Make it a 3/4 semi-circle gauge
  const strokeDashoffset = circumference - (score / 100) * circumference;

  return (
    <div className="bg-[#1A2332] border border-[#2A3441] p-5 rounded-[10px] shadow-[0_4px_20px_rgba(0,0,0,0.3)] flex flex-col items-center justify-between h-full min-h-[300px]">
      <div className="w-full text-left">
        <h3 className="text-sm font-semibold text-white mb-2">Exposure Risk Score</h3>
        <span className="text-[10px] text-[#94A3B8] block mb-4">Real-time aggregate portfolio hazard index</span>
      </div>

      {/* Visual Radial Gauge */}
      <div className="relative flex items-center justify-center w-36 h-36">
        <svg className="w-full h-full transform -rotate-90">
          {/* Base Background Track Circle */}
          <circle
            cx="72"
            cy="72"
            r={radius}
            stroke="#2A3441"
            strokeWidth="8"
            fill="transparent"
            strokeDasharray={circumference}
            className="opacity-40"
          />
          {/* Active Highlight Value Circle */}
          <circle
            cx="72"
            cy="72"
            r={radius}
            stroke="#D4AF37"
            strokeWidth="8"
            fill="transparent"
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            strokeLinecap="round"
            style={{
              transition: "stroke-dashoffset 1s ease-in-out",
            }}
          />
        </svg>

        {/* Center Text displaying Score */}
        <div className="absolute flex flex-col items-center justify-center">
          <span className="text-3xl font-extrabold text-white font-mono leading-none">
            {score}
          </span>
          <span className="text-[9px] text-[#94A3B8] uppercase font-bold tracking-widest mt-1">
            of 100
          </span>
        </div>
      </div>

      {/* Level indicators */}
      <div className="w-full mt-2 text-center">
        <div className="text-sm font-bold text-[#F59E0B] tracking-wide uppercase">
          MODERATE RISK
        </div>
        <div className="grid grid-cols-5 gap-0.5 mt-4 text-[7px] text-center font-mono text-[#94A3B8]">
          <div className="p-1 rounded bg-[#111827]">0-25<br />Low</div>
          <div className="p-1 rounded bg-[#111827]">26-50<br />Mod-Low</div>
          <div className="p-1 rounded bg-[#1A2332] border border-[#F59E0B]/30 text-[#F59E0B]">51-70<br />Mod</div>
          <div className="p-1 rounded bg-[#111827]">71-85<br />High</div>
          <div className="p-1 rounded bg-[#111827]">86+<br />Crit</div>
        </div>
      </div>
    </div>
  );
}
