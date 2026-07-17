"use client";

import React, { useState } from "react";
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  Tooltip, 
  ResponsiveContainer,
  CartesianGrid 
} from "recharts";

// Mock data representing a financial market asset pricing path over 30 intervals
const MOCK_DATA = [
  { time: "09:30", price: 172.50 },
  { time: "10:00", price: 173.10 },
  { time: "10:30", price: 172.85 },
  { time: "11:00", price: 174.20 },
  { time: "11:30", price: 173.95 },
  { time: "12:00", price: 174.60 },
  { time: "12:30", price: 175.10 },
  { time: "13:00", price: 174.80 },
  { time: "13:30", price: 175.40 },
  { time: "14:00", price: 176.20 },
  { time: "14:30", price: 175.80 },
  { time: "15:00", price: 176.90 },
  { time: "15:30", price: 177.30 },
  { time: "16:00", price: 178.15 },
];

export default function MainMarketChart() {
  const [timeFrame, setTimeFrame] = useState("1D");

  const frames = ["1D", "1W", "1M", "3M", "1Y", "5Y"];

  return (
    <div className="bg-[#1A2332] border border-[#2A3441] p-5 rounded-[10px] shadow-[0_4px_20px_rgba(0,0,0,0.3)]">
      {/* Title & Controls */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6">
        <div>
          <h3 className="text-sm font-semibold text-white">Market Performance</h3>
          <span className="text-[10px] text-[#94A3B8]">Simulated asset pricing path tracking portfolio benchmark</span>
        </div>

        {/* Timeframe Controls */}
        <div className="flex gap-1 bg-[#111827] border border-[#2A3441] p-1 rounded-[4px]">
          {frames.map((f) => (
            <button
              key={f}
              onClick={() => setTimeFrame(f)}
              className={`px-2.5 py-1 rounded-[2px] text-[10px] font-semibold transition-all duration-200 ${
                timeFrame === f 
                  ? "bg-[#D4AF37] text-[#0B0F19]" 
                  : "text-[#94A3B8] hover:text-white"
              }`}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      {/* Recharts Area Chart container */}
      <div className="w-full h-[240px] z-0 relative">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart 
            data={MOCK_DATA} 
            margin={{ top: 5, right: 5, left: -20, bottom: 0 }}
          >
            <defs>
              <linearGradient id="colorPrice" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#D4AF37" stopOpacity={0.25}/>
                <stop offset="95%" stopColor="#D4AF37" stopOpacity={0}/>
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#2A3441" opacity={0.3} />
            <XAxis 
              dataKey="time" 
              stroke="#94A3B8" 
              fontSize={9} 
              tickLine={false} 
              axisLine={false} 
            />
            <YAxis 
              stroke="#94A3B8" 
              fontSize={9} 
              tickLine={false} 
              axisLine={false} 
              domain={["dataMin - 1", "dataMax + 1"]}
              tickFormatter={(v) => `$${v}`}
            />
            <Tooltip 
              contentStyle={{ 
                backgroundColor: "#111827", 
                borderColor: "#2A3441", 
                borderRadius: "6px",
                fontSize: "11px",
                color: "#FFFFFF" 
              }}
              labelClassName="font-mono text-[#D4AF37] font-semibold"
            />
            <Area 
              type="monotone" 
              dataKey="price" 
              stroke="#D4AF37" 
              strokeWidth={2}
              fillOpacity={1} 
              fill="url(#colorPrice)" 
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
