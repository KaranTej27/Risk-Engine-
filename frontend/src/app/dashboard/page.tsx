"use client";

import React, { useState } from "react";
import { ShieldCheck } from "lucide-react";
import DashboardSidebar from "@/components/dashboard/DashboardSidebar";
import DashboardTopbar from "@/components/dashboard/DashboardTopbar";
import MarketOverview from "@/components/dashboard/MarketOverview";
import RiskSummary from "@/components/dashboard/RiskSummary";
import MainMarketChart from "@/components/dashboard/MainMarketChart";
import RiskDistribution from "@/components/dashboard/RiskDistribution";
import PortfolioSnapshot from "@/components/dashboard/PortfolioSnapshot";
import RiskScore from "@/components/dashboard/RiskScore";
import CorrelationMatrix from "@/components/dashboard/CorrelationMatrix";
import QuickActions from "@/components/dashboard/QuickActions";
import RecentAnalysis from "@/components/dashboard/RecentAnalysis";
import { DesignSystem } from "@/styles/design-system";

export default function DashboardPage() {
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);

  return (
    <div className="min-h-screen w-full flex bg-[#0B0F19] text-white">
      {/* 1. Left Sidebar Navigation */}
      <DashboardSidebar 
        isMobileOpen={isMobileSidebarOpen} 
        setIsMobileOpen={setIsMobileSidebarOpen} 
      />

      {/* 2. Main Content Space */}
      <div className="flex-1 flex flex-col min-w-0">
        
        {/* 3. Top Application Bar */}
        <DashboardTopbar onMenuClick={() => setIsMobileSidebarOpen(true)} />

        {/* Dashboard workspace content */}
        <main className="flex-1 p-6 flex flex-col gap-6 overflow-y-auto max-w-[1600px] w-full mx-auto">
          
          {/* Welcome Area header */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#2A3441]/50 pb-4">
            <div className="text-left">
              <h2 className="text-xl font-bold text-white tracking-wide">
                Market Risk Overview
              </h2>
              <p className="text-xs text-[#94A3B8] mt-1">
                Monitor market exposure, volatility and quantitative risk intelligence.
              </p>
            </div>
            
            {/* Operational status indicator */}
            <div className="flex items-center gap-1.5 px-2.5 py-1 rounded bg-[#22C55E]/10 border border-[#22C55E]/20 text-[10px] font-bold text-[#22C55E] sm:self-center self-start select-none">
              <ShieldCheck className="w-3.5 h-3.5" />
              System Operational
            </div>
          </div>

          {/* Primary Action Area: Analyze Market Risk */}
          <div className="bg-[#1A2332] border border-[#2A3441] p-6 rounded-[10px] text-left flex flex-col gap-4">
            <h3 className="text-sm font-semibold text-white">
              Analyze Market Risk
            </h3>
            
            <div className="flex flex-col sm:flex-row items-center gap-3">
              <div className="relative flex-1 w-full">
                <input
                  type="text"
                  placeholder="Enter symbol — e.g. NVDA, AAPL, RELIANCE.NS"
                  className="w-full pl-4 pr-4 py-2.5 bg-[#111827] border border-[#2A3441] rounded-[6px] text-xs text-white focus:outline-none focus:border-[#D4AF37] focus:shadow-[0_0_10px_rgba(212,175,55,0.1)] transition-all duration-200"
                />
              </div>
              
              <button 
                disabled 
                className={`${DesignSystem.classes.btnPrimary} w-full sm:w-auto px-6 py-2.5 text-xs font-semibold cursor-not-allowed`}
              >
                Analyze
              </button>
              
              <span className="text-xs text-[#94A3B8] font-mono px-1">Or</span>
              
              <button 
                disabled 
                className={`${DesignSystem.classes.btnSecondary} w-full sm:w-auto px-6 py-2.5 text-xs font-semibold cursor-not-allowed`}
              >
                Analyze Portfolio
              </button>
            </div>
          </div>

          {/* Market Overview Row */}
          <MarketOverview />

          {/* Risk Summary Metrics Cards Row */}
          <RiskSummary />

          {/* First Grid Row: Chart + Risk Score */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            <div className="lg:col-span-8">
              <MainMarketChart />
            </div>
            <div className="lg:col-span-4">
              <RiskScore />
            </div>
          </div>

          {/* Second Grid Row: Risk Distribution + Correlation matrix */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            <div className="lg:col-span-6">
              <RiskDistribution />
            </div>
            <div className="lg:col-span-6">
              <CorrelationMatrix />
            </div>
          </div>

          {/* Third Grid Row: Portfolio Snapshot + Recent analysis */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            <div className="lg:col-span-6">
              <PortfolioSnapshot />
            </div>
            <div className="lg:col-span-6">
              <RecentAnalysis />
            </div>
          </div>

          {/* Bottom Row: Quick Actions */}
          <QuickActions />

        </main>
      </div>
    </div>
  );
}
