"use client";

import React from "react";
import { motion } from "framer-motion";
import { Search, Shield, Info, ArrowUpRight, ArrowDownRight, Globe } from "lucide-react";
import { DesignSystem } from "@/styles/design-system";

export default function PlatformPreview() {
  const containerVariants = DesignSystem.animations.staggerContainer;
  const slideUpVariants = DesignSystem.animations.slideUp;

  // Static mock correlation heatmap data values
  const heatmap = [
    [1.00, 0.45, 0.12, 0.35],
    [0.45, 1.00, -0.05, 0.22],
    [0.12, -0.05, 1.00, -0.15],
    [0.35, 0.22, -0.15, 1.00]
  ];
  const tickers = ["AAPL", "MSFT", "GOOGL", "AMZN"];

  return (
    <section id="platform" className={DesignSystem.classes.sectionContainer}>
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        variants={containerVariants}
        className={DesignSystem.classes.container}
      >
        {/* Header */}
        <div className="max-w-3xl mb-12">
          <p className={DesignSystem.classes.caption}>Terminal Interface</p>
          <h2 className={`${DesignSystem.classes.sectionTitle} mt-2 mb-6`}>
            Quantitative Terminal Preview
          </h2>
          <p className="text-lg text-[#94A3B8]">
            Experience a premium analytical layout. The interface organizes pricing models, scenario Stress Testing, and portfolio Value at Risk predictions in one integrated platform view.
          </p>
        </div>

        {/* Dashboard Mockup Card with macOS Style Borders */}
        <motion.div
          variants={slideUpVariants}
          className="relative w-full border border-[#2A3441] rounded-[12px] bg-[#0B0F19] overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.6)]"
          style={{
            perspective: "1000px"
          }}
        >
          {/* macOS Top Bar controls */}
          <div className="flex items-center justify-between px-4 py-3 bg-[#111827] border-b border-[#2A3441]">
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-[#EF4444]/60" />
              <span className="w-3 h-3 rounded-full bg-[#F59E0B]/60" />
              <span className="w-3 h-3 rounded-full bg-[#22C55E]/60" />
            </div>
            <div className="flex items-center gap-2 text-xs text-[#94A3B8] font-mono">
              <Globe className="w-3.5 h-3.5 text-[#D4AF37]" />
              terminal.riskengine.internal
            </div>
            <div className="w-16" />
          </div>

          {/* Main Dashboard Layout */}
          <div className="grid grid-cols-1 lg:grid-cols-12 h-auto lg:h-[620px] bg-[#0B0F19]">
            
            {/* Sidebar Controls (3 Cols) */}
            <div className="lg:col-span-3 border-r border-[#2A3441] p-4 bg-[#111827]/40 flex flex-col gap-4">
              {/* Search Mockup */}
              <div className="relative flex items-center">
                <Search className="absolute left-3 w-4 h-4 text-[#94A3B8]" />
                <input 
                  type="text" 
                  disabled 
                  placeholder="Search assets (e.g. SPY, AAPL)" 
                  className="w-full pl-9 pr-3 py-2 bg-[#0B0F19] border border-[#2A3441] rounded-[6px] text-xs text-white focus:outline-none"
                />
              </div>

              {/* Portfolio Select List */}
              <div className="flex flex-col gap-1.5">
                <span className="text-[10px] uppercase font-bold tracking-widest text-[#94A3B8]">My Portfolios</span>
                <div className="px-3 py-2 rounded bg-[#1A2332] border border-[#D4AF37]/30 text-xs text-[#D4AF37] font-semibold flex items-center justify-between">
                  Core Equities Alpha
                  <span className="w-2 h-2 rounded-full bg-[#22C55E]" />
                </div>
                <div className="px-3 py-2 rounded hover:bg-[#1A2332]/50 text-xs text-[#94A3B8] cursor-not-allowed">
                  Macro Hedge Overlay
                </div>
                <div className="px-3 py-2 rounded hover:bg-[#1A2332]/50 text-xs text-[#94A3B8] cursor-not-allowed">
                  Fixed Income Safe Haven
                </div>
              </div>

              {/* Scenario stress triggers mock */}
              <div className="flex flex-col gap-2 mt-auto">
                <span className="text-[10px] uppercase font-bold tracking-widest text-[#94A3B8]">Simulation Models</span>
                <label className="flex items-center gap-2 text-xs text-white cursor-pointer select-none">
                  <input type="checkbox" defaultChecked disabled className="accent-[#D4AF37]" />
                  Geometric Brownian Motion
                </label>
                <label className="flex items-center gap-2 text-xs text-white cursor-pointer select-none">
                  <input type="checkbox" defaultChecked disabled className="accent-[#D4AF37]" />
                  Historical Returns Bootstrap
                </label>
                <label className="flex items-center gap-2 text-xs text-white cursor-pointer select-none">
                  <input type="checkbox" disabled className="accent-[#D4AF37]" />
                  Jump Diffusion (Merton)
                </label>
              </div>
            </div>

            {/* Dashboard Workspace View (9 Cols) */}
            <div className="lg:col-span-9 p-6 flex flex-col gap-6 overflow-y-auto">
              
              {/* Top Row Indicators */}
              <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
                
                {/* Risk Score */}
                <div className="bg-[#1A2332] border border-[#2A3441] p-3.5 rounded-[8px]">
                  <div className="flex items-center justify-between text-[10px] uppercase font-bold tracking-wider text-[#94A3B8] mb-1">
                    Risk Score
                    <Shield className="w-3.5 h-3.5 text-[#F59E0B]" />
                  </div>
                  <div className="text-xl font-bold text-white">42 / 100</div>
                  <div className="text-[9px] text-[#22C55E] flex items-center gap-0.5">
                    <ArrowDownRight className="w-3 h-3" /> -1.2% this week
                  </div>
                </div>

                {/* Volatility */}
                <div className="bg-[#1A2332] border border-[#2A3441] p-3.5 rounded-[8px]">
                  <span className="text-[10px] uppercase font-bold tracking-wider text-[#94A3B8] block mb-1">Volatility (1Y)</span>
                  <div className="text-xl font-bold text-white">14.62%</div>
                  <span className="text-[9px] text-[#94A3B8]">Annualized std dev</span>
                </div>

                {/* VaR 95% */}
                <div className="bg-[#1A2332] border border-[#2A3441] p-3.5 rounded-[8px]">
                  <span className="text-[10px] uppercase font-bold tracking-wider text-[#94A3B8] block mb-1">VaR (95% 1D)</span>
                  <div className="text-xl font-bold text-[#EF4444]">-2.14%</div>
                  <span className="text-[9px] text-[#94A3B8]">$21,400 max loss</span>
                </div>

                {/* CVaR 95% */}
                <div className="bg-[#1A2332] border border-[#2A3441] p-3.5 rounded-[8px]">
                  <span className="text-[10px] uppercase font-bold tracking-wider text-[#94A3B8] block mb-1">CVaR (95%)</span>
                  <div className="text-xl font-bold text-[#EF4444]">-3.08%</div>
                  <span className="text-[9px] text-[#94A3B8]">Expected shortfall</span>
                </div>

                {/* Sharpe Ratio */}
                <div className="bg-[#1A2332] border border-[#2A3441] p-3.5 rounded-[8px] col-span-2 md:col-span-1">
                  <span className="text-[10px] uppercase font-bold tracking-wider text-[#94A3B8] block mb-1">Sharpe Ratio</span>
                  <div className="text-xl font-bold text-[#22C55E]">2.41</div>
                  <span className="text-[9px] text-[#22C55E] flex items-center gap-0.5">
                    <ArrowUpRight className="w-3 h-3" /> Risk-adjusted return
                  </span>
                </div>

              </div>

              {/* Graphic Indicators: Main Chart Placeholder + Right Panel */}
              <div className="grid grid-cols-1 md:grid-cols-12 gap-6 flex-1 min-h-[300px]">
                
                {/* Simulated Path Chart Mock (7 Cols) */}
                <div className="md:col-span-8 bg-[#1A2332]/50 border border-[#2A3441] p-4 rounded-[8px] flex flex-col justify-between">
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-xs font-semibold text-white">Historical Returns & Value at Risk Cutoff</span>
                    <span className="text-[9px] bg-[#EF4444]/10 text-[#EF4444] border border-[#EF4444]/20 px-2 py-0.5 rounded">Tail Risk Target</span>
                  </div>
                  
                  {/* SVG Chart Drawing */}
                  <div className="flex-1 relative w-full h-[180px] bg-[#111827]/40 rounded border border-[#2A3441]/40 overflow-hidden flex items-end">
                    {/* Simulated returns bar chart distribution mockup */}
                    <div className="absolute inset-0 flex items-end gap-1 px-4 pb-2 z-0">
                      {[15, 30, 48, 62, 85, 120, 160, 220, 280, 240, 180, 130, 95, 70, 45, 25, 12, 5].map((val, idx) => (
                        <div 
                          key={idx} 
                          className={`flex-1 rounded-t-sm transition-all duration-300 ${idx < 5 ? "bg-[#EF4444]/40" : "bg-[#D4AF37]/30"}`}
                          style={{ height: `${(val / 300) * 100}%` }}
                        />
                      ))}
                    </div>
                    {/* VaR Line Indicator */}
                    <div 
                      className="absolute top-0 bottom-0 border-l border-dashed border-[#EF4444] z-10"
                      style={{ left: "28%" }}
                    >
                      <span className="absolute top-2 left-2 text-[8px] text-[#EF4444] bg-[#0B0F19] border border-[#EF4444]/30 px-1 py-0.5 rounded">
                        VaR Threshold (-2.14%)
                      </span>
                    </div>
                  </div>
                </div>

                {/* Right Analytics Sidebar (5 Cols) */}
                <div className="md:col-span-4 flex flex-col gap-6">
                  
                  {/* Correlation Heatmap */}
                  <div className="bg-[#1A2332]/50 border border-[#2A3441] p-4 rounded-[8px] flex-1 flex flex-col justify-between">
                    <span className="text-xs font-semibold text-white mb-3 block">Correlation Matrix</span>
                    
                    <div className="grid grid-cols-4 gap-1 font-mono text-[9px] text-center">
                      {heatmap.map((row, rIdx) => 
                        row.map((val, cIdx) => {
                          // Scale color based on correlation strength
                          let color = "bg-[#111827]";
                          if (val === 1.0) color = "bg-[#D4AF37]/45 text-white font-bold";
                          else if (val > 0.4) color = "bg-[#D4AF37]/20 text-[#D4AF37]";
                          else if (val < 0) color = "bg-[#EF4444]/15 text-[#EF4444]";
                          
                          return (
                            <div 
                              key={`${rIdx}-${cIdx}`} 
                              className={`p-2 rounded-[2px] ${color}`}
                            >
                              {val.toFixed(2)}
                            </div>
                          );
                        })
                      )}
                    </div>
                    <div className="flex justify-between mt-2 text-[8px] text-[#94A3B8] font-mono px-1">
                      {tickers.map((t) => <span key={t}>{t}</span>)}
                    </div>
                  </div>

                  {/* Portfolio allocation mock */}
                  <div className="bg-[#1A2332]/50 border border-[#2A3441] p-4 rounded-[8px]">
                    <span className="text-xs font-semibold text-white mb-3 block">Sector Allocation</span>
                    <div className="flex flex-col gap-2">
                      <div className="flex justify-between items-center text-[10px]">
                        <span className="text-[#94A3B8]">Technology</span>
                        <span className="text-white font-mono">45.0%</span>
                      </div>
                      <div className="w-full bg-[#111827] h-1.5 rounded-full overflow-hidden">
                        <div className="bg-[#D4AF37] h-full rounded-full" style={{ width: "45%" }} />
                      </div>
                      
                      <div className="flex justify-between items-center text-[10px]">
                        <span className="text-[#94A3B8]">Financials</span>
                        <span className="text-white font-mono">30.0%</span>
                      </div>
                      <div className="w-full bg-[#111827] h-1.5 rounded-full overflow-hidden">
                        <div className="bg-[#22C55E] h-full rounded-full" style={{ width: "30%" }} />
                      </div>

                      <div className="flex justify-between items-center text-[10px]">
                        <span className="text-[#94A3B8]">Consumer Cyclical</span>
                        <span className="text-white font-mono">25.0%</span>
                      </div>
                      <div className="w-full bg-[#111827] h-1.5 rounded-full overflow-hidden">
                        <div className="bg-[#EF4444] h-full rounded-full" style={{ width: "25%" }} />
                      </div>
                    </div>
                  </div>

                </div>

              </div>

            </div>

          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}
