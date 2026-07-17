"use client";

import React from "react";
import { ArrowUpRight, ArrowDownRight } from "lucide-react";

export default function MarketOverview() {
  const indices = [
    { name: "S&P 500", value: "5,450.30", change: "+0.45%", positive: true },
    { name: "NASDAQ", value: "17,820.50", change: "+0.82%", positive: true },
    { name: "NIFTY 50", value: "24,310.20", change: "-0.15%", positive: false },
    { name: "SENSEX", value: "79,920.10", change: "-0.10%", positive: false },
    { name: "VIX (Volatility)", value: "12.45", change: "-4.80%", positive: true }, // positive denotes positive/safe state or just green
  ];

  return (
    <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
      {indices.map((idx) => (
        <div 
          key={idx.name}
          className="p-4 bg-[#1A2332] border border-[#2A3441] rounded-[8px] flex flex-col justify-between"
        >
          <span className="text-[10px] uppercase font-bold tracking-wider text-[#94A3B8] block mb-1">
            {idx.name}
          </span>
          <div className="flex items-baseline justify-between mt-1">
            <span className="text-sm font-bold text-white font-mono">
              {idx.value}
            </span>
            <span 
              className={`inline-flex items-center gap-0.5 text-[10px] font-bold font-mono ${
                idx.positive ? "text-[#22C55E]" : "text-[#EF4444]"
              }`}
            >
              {idx.positive ? (
                <ArrowUpRight className="w-3 h-3" />
              ) : (
                <ArrowDownRight className="w-3 h-3" />
              )}
              {idx.change}
            </span>
          </div>
        </div>
      ))}
    </div>
  );
}
