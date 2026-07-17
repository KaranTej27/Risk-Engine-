"use client";

import React from "react";
import { Search, Bell, Settings, User, Menu, Circle } from "lucide-react";

interface TopbarProps {
  onMenuClick: () => void;
}

export default function DashboardTopbar({ onMenuClick }: TopbarProps) {
  // Constant mock status
  const isMarketOpen = true;

  return (
    <header 
      aria-label="Dashboard Header"
      className="bg-[#111827]/60 backdrop-blur-md border-b border-[#2A3441] h-[64px] px-6 flex items-center justify-between sticky top-0 z-20 text-white"
    >
      {/* Left side: Mobile Toggle & Title */}
      <div className="flex items-center gap-4">
        <button
          onClick={onMenuClick}
          className="p-1 rounded hover:bg-[#1A2332] text-[#94A3B8] hover:text-white md:hidden focus:outline-none focus:ring-1 focus:ring-[#D4AF37]"
          aria-label="Open navigation menu"
        >
          <Menu className="w-5 h-5" />
        </button>
        
        <h1 className="text-sm font-bold tracking-wider text-white uppercase select-none">
          Overview
        </h1>
      </div>

      {/* Center: Global Search Input */}
      <div className="hidden md:flex items-center max-w-md w-full mx-6 relative">
        <Search className="absolute left-3 w-4 h-4 text-[#94A3B8] pointer-events-none" />
        <input
          type="text"
          placeholder="Search stocks, ETFs or symbols... (e.g. AAPL, NVDA, RELIANCE.NS)"
          className="w-full pl-9 pr-4 py-1.5 bg-[#0B0F19] border border-[#2A3441] rounded-[6px] text-xs text-white focus:outline-none focus:border-[#D4AF37] focus:shadow-[0_0_10px_rgba(212,175,55,0.1)] transition-all duration-200"
        />
      </div>

      {/* Right side: Market Status + Profile items */}
      <div className="flex items-center gap-4">
        {/* Market Status indicator */}
        <div className="flex items-center gap-2 px-3 py-1 rounded-[4px] bg-[#1A2332] border border-[#2A3441] text-[10px] font-semibold select-none">
          <Circle className="w-2 h-2 text-[#22C55E] fill-current" />
          <span className="hidden sm:inline text-[#94A3B8]">NYSE Status:</span>
          <span className="text-[#22C55E]">Market Open</span>
        </div>

        {/* Notifications */}
        <button 
          className="p-1.5 rounded hover:bg-[#1A2332] text-[#94A3B8] hover:text-white transition-colors duration-200 focus:outline-none"
          aria-label="View notifications"
        >
          <Bell className="w-4 h-4" />
        </button>

        {/* Settings */}
        <button 
          className="p-1.5 rounded hover:bg-[#1A2332] text-[#94A3B8] hover:text-white transition-colors duration-200 focus:outline-none"
          aria-label="Settings"
        >
          <Settings className="w-4 h-4" />
        </button>

        {/* Divider */}
        <div className="h-4 border-r border-[#2A3441]" />

        {/* User profile */}
        <div className="flex items-center gap-2 cursor-pointer select-none">
          <div className="w-7 h-7 rounded-full bg-[#1A2332] border border-[#2A3441] flex items-center justify-center text-[#D4AF37]">
            <User className="w-4 h-4" />
          </div>
          <span className="hidden lg:inline text-xs font-semibold text-[#94A3B8] hover:text-white transition-colors duration-200">
            Quant.User
          </span>
        </div>
      </div>
    </header>
  );
}
