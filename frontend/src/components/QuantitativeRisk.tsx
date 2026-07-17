"use client";

import React from "react";
import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";
import { DesignSystem } from "@/styles/design-system";

export default function QuantitativeRisk() {
  const containerVariants = DesignSystem.animations.staggerContainer;
  const slideUpVariants = DesignSystem.animations.slideUp;

  const coreMetrics = [
    "Value at Risk (VaR)",
    "Expected Shortfall (CVaR)",
    "Volatility Analysis",
    "Maximum Drawdown",
    "Portfolio Correlation",
    "Covariance Analysis",
    "Risk-Adjusted Returns",
    "Monte Carlo Simulation",
    "Stress Testing"
  ];

  return (
    <section className={DesignSystem.classes.sectionContainer}>
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        variants={containerVariants}
        className={`${DesignSystem.classes.container} grid grid-cols-1 lg:grid-cols-12 gap-12 items-center`}
      >
        {/* Left Side: Content */}
        <div className="lg:col-span-7 flex flex-col gap-6 text-left">
          <p className={DesignSystem.classes.caption}>Financial Foundation</p>
          
          <h2 className={DesignSystem.classes.sectionTitle}>
            Risk Measured.<br />Not Guessed.
          </h2>
          
          <p className="text-base text-[#94A3B8] leading-relaxed">
            Risk Engine combines established quantitative risk methodologies with modern computational techniques. By integrating parametric modeling with historical validation, the platform provides rigorous measures of exposure without assumptions.
          </p>

          {/* List of high value features */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
            {coreMetrics.map((metric, i) => (
              <div key={i} className="flex items-center gap-3">
                <CheckCircle2 className="w-4 h-4 text-[#D4AF37] flex-shrink-0" />
                <span className="text-sm font-medium text-white">{metric}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Right Side: Math Formulas Card Graphic */}
        <motion.div
          variants={slideUpVariants}
          className="lg:col-span-5 p-6 bg-[#1A2332] border border-[#2A3441] rounded-[10px] shadow-[0_4px_30px_rgba(0,0,0,0.5)] font-mono text-xs text-[#94A3B8] flex flex-col gap-6"
        >
          {/* Header styling */}
          <div className="flex items-center justify-between border-b border-[#2A3441] pb-3 text-[10px] uppercase font-bold tracking-wider">
            <span>Methodology Equations</span>
            <span className="text-[#D4AF37]">LaTeX Math Module</span>
          </div>

          {/* Formula 1 */}
          <div className="flex flex-col gap-2">
            <span className="text-[10px] text-white font-semibold">Value at Risk (Parametric Model)</span>
            <div className="p-3 bg-[#111827] border border-[#2A3441]/50 rounded text-center text-white text-sm select-none">
              VaR_α = − ( μ + z_α * σ )
            </div>
            <span className="text-[9px]">Where z_α represents cumulative normal distribution cutoff.</span>
          </div>

          {/* Formula 2 */}
          <div className="flex flex-col gap-2">
            <span className="text-[10px] text-white font-semibold">Conditional Value at Risk (CVaR)</span>
            <div className="p-3 bg-[#111827] border border-[#2A3441]/50 rounded text-center text-white text-sm select-none">
              CVaR_α = E[ L | L &ge; VaR_α ]
            </div>
            <span className="text-[9px]">Expected loss given portfolio exposure exceeds VaR cutoff.</span>
          </div>

          {/* Formula 3 */}
          <div className="flex flex-col gap-2">
            <span className="text-[10px] text-white font-semibold">Geometric Brownian Motion (Path Generation)</span>
            <div className="p-3 bg-[#111827] border border-[#2A3441]/50 rounded text-center text-white text-sm select-none">
              dS_t = &mu; S_t dt + &sigma; S_t dW_t
            </div>
            <span className="text-[9px]">Stochastic differential path for asset pricing simulation.</span>
          </div>

        </motion.div>
      </motion.div>
    </section>
  );
}
