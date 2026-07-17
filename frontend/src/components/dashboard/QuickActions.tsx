"use client";

import React from "react";
import { 
  TrendingUp, 
  Plus, 
  Activity, 
  AlertTriangle, 
  FileText 
} from "lucide-react";
import { DesignSystem } from "@/styles/design-system";

export default function QuickActions() {
  const actions = [
    { name: "Analyze Stock", icon: <TrendingUp className="w-4 h-4 text-[#D4AF37]" /> },
    { name: "Build Portfolio", icon: <Plus className="w-4 h-4 text-[#D4AF37]" /> },
    { name: "Run Monte Carlo", icon: <Activity className="w-4 h-4 text-[#D4AF37]" /> },
    { name: "Run Stress Test", icon: <AlertTriangle className="w-4 h-4 text-[#D4AF37]" /> },
    { name: "View Risk Report", icon: <FileText className="w-4 h-4 text-[#D4AF37]" /> },
  ];

  return (
    <div className="bg-[#1A2332] border border-[#2A3441] p-5 rounded-[10px] shadow-[0_4px_20px_rgba(0,0,0,0.3)]">
      <h3 className="text-sm font-semibold text-white mb-2">Quick Actions</h3>
      <span className="text-[10px] text-[#94A3B8] block mb-4">Launch standard calculations and model reports</span>

      <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
        {actions.map((act) => (
          <button
            key={act.name}
            disabled
            className="flex flex-col items-center justify-center p-4 bg-[#111827] border border-[#2A3441] hover:border-[#D4AF37]/50 rounded-[6px] text-xs font-semibold text-[#94A3B8] hover:text-white cursor-not-allowed opacity-75 transition-all duration-200 gap-3"
          >
            <div className="p-2 rounded bg-[#1A2332] border border-[#2A3441]">
              {act.icon}
            </div>
            <span className="text-center text-[10px]">{act.name}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
