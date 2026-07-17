"use client";

import React from "react";
import { ShieldAlert } from "lucide-react";
import { DesignSystem } from "@/styles/design-system";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer aria-label="Footer Navigation" className="w-full bg-[#0B0F19] border-t border-[#2A3441] py-16">
      <div className={`${DesignSystem.classes.container} grid grid-cols-1 md:grid-cols-12 gap-12`}>
        
        {/* Left Side: Brand Logo and Desc */}
        <div className="md:col-span-5 flex flex-col gap-4 text-left">
          <div className="flex items-center gap-3">
            <div className="flex items-center justify-center w-8 h-8 rounded bg-[#1A2332] border border-[#2A3441]">
              <ShieldAlert className="w-4.5 h-4.5 text-[#D4AF37]" />
            </div>
            <span 
              className="text-base font-extrabold tracking-wider text-white uppercase"
              style={{ letterSpacing: "0.15em" }}
            >
              RISK ENGINE
            </span>
          </div>
          <p className="text-sm text-[#94A3B8] leading-relaxed max-w-sm mt-2">
            AI-Powered Financial Risk Intelligence. Built for quantitative financial risk analysis, asset allocation, and scenario path modeling.
          </p>
          <span className="text-xs text-[#94A3B8] italic mt-4 block">
            Built for quantitative financial risk analysis.
          </span>
        </div>

        {/* Right Side: Columns Links */}
        <div className="md:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-8 text-left">
          
          {/* Column 1: Platform */}
          <div className="flex flex-col gap-4">
            <span className="text-[10px] uppercase font-bold tracking-widest text-[#D4AF37]">Platform</span>
            <ul className="flex flex-col gap-2.5 text-xs text-[#94A3B8]">
              <li><a href="#preview" className="hover:text-white transition-colors duration-200">Stock Analysis</a></li>
              <li><a href="#preview" className="hover:text-white transition-colors duration-200">Portfolio</a></li>
              <li><a href="#preview" className="hover:text-white transition-colors duration-200">Risk Metrics</a></li>
              <li><a href="#preview" className="hover:text-white transition-colors duration-200">Monte Carlo</a></li>
            </ul>
          </div>

          {/* Column 2: Resources */}
          <div className="flex flex-col gap-4">
            <span className="text-[10px] uppercase font-bold tracking-widest text-[#D4AF37]">Resources</span>
            <ul className="flex flex-col gap-2.5 text-xs text-[#94A3B8]">
              <li><a href="#research" className="hover:text-white transition-colors duration-200">Research</a></li>
              <li><a href="#methodology" className="hover:text-white transition-colors duration-200">Documentation</a></li>
              <li><a href="#methodology" className="hover:text-white transition-colors duration-200">Methodology</a></li>
            </ul>
          </div>

          {/* Column 3: Project */}
          <div className="flex flex-col gap-4 col-span-2 sm:col-span-1">
            <span className="text-[10px] uppercase font-bold tracking-widest text-[#D4AF37]">Project</span>
            <ul className="flex flex-col gap-2.5 text-xs text-[#94A3B8]">
              <li><a href="#platform" className="hover:text-white transition-colors duration-200">About</a></li>
              <li>
                <a 
                  href="https://github.com/KaranTej27/Risk-Engine-.git" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="inline-flex items-center gap-1.5 hover:text-white transition-colors duration-200"
                >
                  <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                    <path d="M12 2C6.477 2 2 6.477 2 12c0 4.42 2.865 8.166 6.839 9.489.5.092.682-.217.682-.482 0-.237-.008-.866-.013-1.7-2.782.603-3.369-1.34-3.369-1.34-.454-1.156-1.11-1.464-1.11-1.464-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.087 2.91.831.092-.646.35-1.086.636-1.336-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.294 2.747-1.025 2.747-1.025.546 1.377.203 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.579.688.481C19.137 20.162 22 16.418 22 12c0-5.523-4.477-10-10-10z"/>
                  </svg>
                  GitHub Repository
                </a>
              </li>
            </ul>
          </div>

        </div>

      </div>

      {/* Copyright Bottom Bar */}
      <div className={`${DesignSystem.classes.container} border-t border-[#2A3441]/50 mt-12 pt-8 flex flex-col sm:flex-row items-center justify-between text-left gap-4 text-xs text-[#94A3B8]`}>
        <div>
          &copy; {currentYear} Risk Engine. All rights reserved.
        </div>
        <div className="flex gap-6">
          <a href="#" className="hover:text-white transition-colors duration-200">Privacy Policy</a>
          <a href="#" className="hover:text-white transition-colors duration-200">Terms of Service</a>
        </div>
      </div>
    </footer>
  );
}
