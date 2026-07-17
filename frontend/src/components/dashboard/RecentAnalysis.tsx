"use client";

import React from "react";

export default function RecentAnalysis() {
  const entries = [
    { target: "NVDA", type: "Stock Analysis", risk: "High Risk", time: "Today", riskClass: "danger" },
    { target: "AAPL", type: "Stock Analysis", risk: "Moderate Risk", time: "Yesterday", riskClass: "warning" },
    { target: "Tech Portfolio", type: "Portfolio Analysis", risk: "Moderate Risk", time: "2 days ago", riskClass: "warning" },
  ];

  return (
    <div className="bg-[#1A2332] border border-[#2A3441] p-5 rounded-[10px] shadow-[0_4px_20px_rgba(0,0,0,0.3)]">
      <h3 className="text-sm font-semibold text-white mb-2">Recent Analysis Log</h3>
      <span className="text-[10px] text-[#94A3B8] block mb-4">Historical record of triggered risk simulations</span>

      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse text-xs">
          <thead>
            <tr className="border-b border-[#2A3441] text-[#94A3B8] font-bold">
              <th className="py-2.5">Target</th>
              <th className="py-2.5">Analysis Type</th>
              <th className="py-2.5">Risk Level</th>
              <th className="py-2.5">Timestamp</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#2A3441]/40 font-medium">
            {entries.map((ent, idx) => (
              <tr key={idx} className="hover:bg-[#111827]/30 transition-colors duration-150 text-white">
                <td className="py-3 font-mono font-bold text-white">{ent.target}</td>
                <td className="py-3 text-[#94A3B8]">{ent.type}</td>
                <td className="py-3">
                  <span className={`inline-block px-2 py-0.5 rounded text-[10px] font-semibold border ${
                    ent.riskClass === "danger" 
                      ? "bg-[#EF4444]/10 text-[#EF4444] border-[#EF4444]/20" 
                      : "bg-[#F59E0B]/10 text-[#F59E0B] border-[#F59E0B]/20"
                  }`}>
                    {ent.risk}
                  </span>
                </td>
                <td className="py-3 text-[#94A3B8] font-mono">{ent.time}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
