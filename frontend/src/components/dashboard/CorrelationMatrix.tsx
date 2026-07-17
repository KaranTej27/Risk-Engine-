"use client";

import React from "react";

export default function CorrelationMatrix() {
  const assets = ["AAPL", "MSFT", "NVDA", "GOOGL", "RELIANCE.NS"];
  
  // Matrix data
  const matrix = [
    [1.00, 0.45, 0.35, 0.28, 0.12],
    [0.45, 1.00, 0.42, 0.38, 0.15],
    [0.35, 0.42, 1.00, 0.25, -0.05],
    [0.28, 0.38, 0.25, 1.00, 0.08],
    [0.12, 0.15, -0.05, 0.08, 1.00]
  ];

  return (
    <div className="bg-[#1A2332] border border-[#2A3441] p-5 rounded-[10px] shadow-[0_4px_20px_rgba(0,0,0,0.3)] flex flex-col justify-between h-full min-h-[300px]">
      <div className="w-full text-left">
        <h3 className="text-sm font-semibold text-white mb-2">Correlation Heatmap</h3>
        <span className="text-[10px] text-[#94A3B8] block mb-4">Historical correlation matrix of selected assets</span>
      </div>

      <div className="w-full overflow-x-auto flex-1 flex flex-col justify-center">
        {/* Heatmap Grid */}
        <div className="min-w-[240px]">
          <div className="grid grid-cols-6 gap-1 font-mono text-[9px] text-center font-semibold mb-1">
            <div /> {/* Top-left empty cell */}
            {assets.map((asset) => (
              <div key={asset} className="text-[#94A3B8] text-[8px] truncate" title={asset}>
                {asset.split(".")[0]}
              </div>
            ))}
          </div>

          <div className="flex flex-col gap-1">
            {matrix.map((row, rIdx) => (
              <div key={rIdx} className="grid grid-cols-6 gap-1 font-mono text-[9px] text-center items-center">
                {/* Row Header */}
                <div className="text-[#94A3B8] text-[8px] text-left truncate font-semibold" title={assets[rIdx]}>
                  {assets[rIdx].split(".")[0]}
                </div>

                {/* Heatmap cells */}
                {row.map((val, cIdx) => {
                  let colorClass = "bg-[#111827] text-[#94A3B8]";
                  if (val === 1.0) {
                    colorClass = "bg-[#D4AF37] text-[#0B0F19] font-bold";
                  } else if (val > 0.4) {
                    colorClass = "bg-[#D4AF37]/35 text-[#D4AF37]";
                  } else if (val > 0.2) {
                    colorClass = "bg-[#D4AF37]/15 text-[#D4AF37]";
                  } else if (val < 0) {
                    colorClass = "bg-[#EF4444]/15 text-[#EF4444]";
                  }
                  
                  return (
                    <div 
                      key={cIdx} 
                      className={`p-2 rounded-[2px] transition-colors duration-200 ${colorClass}`}
                      title={`${assets[rIdx]} - ${assets[cIdx]}: ${val}`}
                    >
                      {val.toFixed(2)}
                    </div>
                  );
                })}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
