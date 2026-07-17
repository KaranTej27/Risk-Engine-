"use client";

import React from "react";

export default function PortfolioSnapshot() {
  const holdings = [
    { ticker: "AAPL", name: "Apple Inc.", weight: "30.0%", return: "+0.42%", risk: "28.5%", pos: true },
    { ticker: "MSFT", name: "Microsoft Corp.", weight: "25.0%", return: "+1.10%", risk: "22.0%", pos: true },
    { ticker: "NVDA", name: "NVIDIA Corp.", weight: "20.0%", return: "+2.85%", risk: "32.5%", pos: true },
    { ticker: "GOOGL", name: "Alphabet Inc.", weight: "15.0%", return: "-0.35%", risk: "10.2%", pos: false },
    { ticker: "RELIANCE.NS", name: "Reliance Industries", weight: "10.0%", return: "-0.90%", risk: "6.8%", pos: false },
  ];

  return (
    <div className="bg-[#1A2332] border border-[#2A3441] p-5 rounded-[10px] shadow-[0_4px_20px_rgba(0,0,0,0.3)]">
      <h3 className="text-sm font-semibold text-white mb-2">Portfolio Snapshot</h3>
      <span className="text-[10px] text-[#94A3B8] block mb-4">Core asset allocation weights, performance and risk bounds</span>

      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse text-xs">
          <thead>
            <tr className="border-b border-[#2A3441] text-[#94A3B8] font-bold">
              <th className="py-2.5">Ticker</th>
              <th className="py-2.5">Company Name</th>
              <th className="py-2.5">Weight</th>
              <th className="py-2.5">Daily Return</th>
              <th className="py-2.5">Risk Contribution</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#2A3441]/40 font-medium">
            {holdings.map((h) => (
              <tr key={h.ticker} className="hover:bg-[#111827]/30 transition-colors duration-150 text-white">
                <td className="py-3 font-mono font-bold text-[#D4AF37]">{h.ticker}</td>
                <td className="py-3 text-[#94A3B8]">{h.name}</td>
                <td className="py-3 font-mono">{h.weight}</td>
                <td className={`py-3 font-mono ${h.pos ? "text-[#22C55E]" : "text-[#EF4444]"}`}>
                  {h.return}
                </td>
                <td className="py-3 font-mono">{h.risk}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
