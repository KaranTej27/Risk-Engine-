"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { 
  ShieldAlert, 
  LayoutDashboard, 
  TrendingUp, 
  Briefcase, 
  Percent, 
  Activity, 
  AlertTriangle, 
  History, 
  Cpu, 
  Eye, 
  BookOpen, 
  Settings as SettingsIcon, 
  ChevronLeft, 
  ChevronRight,
  Menu,
  X
} from "lucide-react";
import { DesignSystem } from "@/styles/design-system";

interface SidebarProps {
  isMobileOpen: boolean;
  setIsMobileOpen: (open: boolean) => void;
}

export default function DashboardSidebar({ isMobileOpen, setIsMobileOpen }: SidebarProps) {
  const [isCollapsed, setIsCollapsed] = useState(false);

  const menuItems = [
    { name: "Overview", icon: <LayoutDashboard className="w-4 h-4" />, active: true },
    { name: "Stock Analysis", icon: <TrendingUp className="w-4 h-4" /> },
    { name: "Portfolio", icon: <Briefcase className="w-4 h-4" /> },
    { name: "Risk Metrics", icon: <Percent className="w-4 h-4" /> },
    { name: "Monte Carlo", icon: <Activity className="w-4 h-4" /> },
    { name: "Stress Testing", icon: <AlertTriangle className="w-4 h-4" /> },
    { name: "Backtesting", icon: <History className="w-4 h-4" /> },
    { name: "Machine Learning", icon: <Cpu className="w-4 h-4" /> },
    { name: "Explainability", icon: <Eye className="w-4 h-4" /> },
  ];

  const secondaryItems = [
    { name: "Research", icon: <BookOpen className="w-4 h-4" /> },
    { name: "Settings", icon: <SettingsIcon className="w-4 h-4" /> },
  ];

  const sidebarContent = (
    <div className="flex flex-col h-full bg-[#111827] border-r border-[#2A3441] text-white">
      {/* Brand logo & Collapsible button */}
      <div className="flex items-center justify-between p-4 border-b border-[#2A3441] h-[64px]">
        <Link href="/" className="flex items-center gap-3 group">
          <div className="flex items-center justify-center w-8 h-8 rounded bg-[#1A2332] border border-[#2A3441] group-hover:border-[#D4AF37] transition-colors duration-200">
            <ShieldAlert className="w-4.5 h-4.5 text-[#D4AF37]" />
          </div>
          {!isCollapsed && (
            <span 
              className="text-sm font-extrabold tracking-wider text-white uppercase select-none"
              style={{ letterSpacing: "0.15em" }}
            >
              RISK ENGINE
            </span>
          )}
        </Link>

        {/* Collapse toggle button for Desktop */}
        <button 
          onClick={() => setIsCollapsed(!isCollapsed)}
          className="hidden md:flex items-center justify-center p-1 rounded hover:bg-[#1A2332] border border-transparent hover:border-[#2A3441] text-[#94A3B8] hover:text-white transition-colors duration-200"
          aria-label={isCollapsed ? "Expand sidebar" : "Collapse sidebar"}
        >
          {isCollapsed ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
        </button>
      </div>

      {/* Main navigation list */}
      <nav aria-label="Dashboard Main Navigation" className="flex-1 py-6 px-3 flex flex-col gap-1 overflow-y-auto">
        {menuItems.map((item) => (
          <button
            key={item.name}
            disabled={!item.active}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-[6px] text-xs font-medium transition-all duration-200 ${
              item.active 
                ? "bg-[#1A2332] text-[#D4AF37] border-l-2 border-[#D4AF37] font-semibold" 
                : "text-[#94A3B8] hover:text-white hover:bg-[#1A2332]/40 cursor-not-allowed opacity-75"
            }`}
          >
            {item.icon}
            {!isCollapsed && <span>{item.name}</span>}
          </button>
        ))}

        {/* Divider */}
        <div className="my-4 border-t border-[#2A3441]/50" />

        {secondaryItems.map((item) => (
          <button
            key={item.name}
            disabled
            className="w-full flex items-center gap-3 px-3 py-2.5 rounded-[6px] text-xs font-medium text-[#94A3B8] hover:text-white hover:bg-[#1A2332]/40 cursor-not-allowed opacity-75 transition-all duration-200"
          >
            {item.icon}
            {!isCollapsed && <span>{item.name}</span>}
          </button>
        ))}
      </nav>
    </div>
  );

  return (
    <>
      {/* Desktop Sidebar Layout */}
      <aside 
        className={`hidden md:block h-screen fixed left-0 top-0 z-30 transition-all duration-300 ${
          isCollapsed ? "w-16" : "w-60"
        }`}
      >
        {sidebarContent}
      </aside>

      {/* Mobile Drawer Navigation layout */}
      <AnimatePresence>
        {isMobileOpen && (
          <>
            {/* Backdrop */}
            <div 
              onClick={() => setIsMobileOpen(false)}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40 md:hidden"
            />
            {/* Drawer */}
            <motion.div
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "tween", duration: 0.3 }}
              className="fixed left-0 top-0 bottom-0 w-64 z-50 md:hidden h-screen"
            >
              {/* Close Button on Top */}
              <div className="absolute top-4 right-4 z-50">
                <button
                  onClick={() => setIsMobileOpen(false)}
                  className="p-1 rounded bg-[#1A2332] text-white border border-[#2A3441]"
                  aria-label="Close menu"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              {sidebarContent}
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Spacer helper to push dashboard content past fixed desktop sidebar */}
      <div 
        className={`hidden md:block transition-all duration-300 flex-shrink-0 ${
          isCollapsed ? "w-16" : "w-60"
        }`}
      />
    </>
  );
}
